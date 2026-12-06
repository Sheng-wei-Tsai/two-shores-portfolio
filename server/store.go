package main

import (
	"bytes"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"net/http"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

const (
	keep      = 200 // laps kept per board; only the top few are ever shown
	perMinute = 5   // laps one client may post a minute
)

type storeError struct{ msg string }

func (e *storeError) Error() string { return e.msg }

// Members are "<country>:<random id>", so the country travels with the time.
func member(country string) string {
	b := make([]byte, 6)
	_, _ = rand.Read(b)
	return country + ":" + hex.EncodeToString(b)
}

func entry(game, m string, v float64) Entry {
	cc, _, _ := strings.Cut(m, ":")
	return entryOf(game, v, cc)
}

// Redis keys per game. The race keeps the keys it has always had.
func keys(game, country string) (all, local string) {
	if game == gameRace {
		return "race:times", "race:cc:" + country
	}
	return game + ":scores", game + ":cc:" + country
}

// ---- Upstash Redis over its REST API (no client library needed) ----

type redisStore struct {
	url, token string
	http       *http.Client
}

func newRedisStore(url, token string) *redisStore {
	return &redisStore{url: strings.TrimRight(url, "/"), token: token, http: &http.Client{Timeout: 5 * time.Second}}
}

func (s *redisStore) Name() string { return "upstash redis" }

func (s *redisStore) pipeline(cmds ...[]any) ([]any, error) {
	body, _ := json.Marshal(cmds)
	req, _ := http.NewRequest(http.MethodPost, s.url+"/pipeline", bytes.NewReader(body))
	req.Header.Set("Authorization", "Bearer "+s.token)
	res, err := s.http.Do(req)
	if err != nil {
		return nil, &storeError{err.Error()}
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		return nil, &storeError{fmt.Sprintf("redis: HTTP %d", res.StatusCode)}
	}
	var out []struct {
		Result any    `json:"result"`
		Error  string `json:"error"`
	}
	if err := json.NewDecoder(res.Body).Decode(&out); err != nil {
		return nil, &storeError{err.Error()}
	}
	results := make([]any, len(out))
	for i, o := range out {
		if o.Error != "" {
			return nil, &storeError{"redis: " + o.Error}
		}
		results[i] = o.Result
	}
	return results, nil
}

func (s *redisStore) Allow(client string) (bool, error) {
	key := "race:rl:" + client
	r, err := s.pipeline([]any{"INCR", key}, []any{"EXPIRE", key, 60, "NX"})
	if err != nil {
		return false, err
	}
	n, _ := r[0].(float64)
	return n <= perMinute, nil
}

func (s *redisStore) Submit(game, country string, v int64) (int, int, error) {
	m := member(country)
	all, local := keys(game, country)
	r, err := s.pipeline(
		[]any{"ZADD", all, v, m},
		[]any{"ZADD", local, v, m},
		[]any{"ZRANK", all, m},
		[]any{"ZRANK", local, m},
		[]any{"ZREMRANGEBYRANK", all, keep, -1},
		[]any{"ZREMRANGEBYRANK", local, keep, -1},
	)
	if err != nil {
		return 0, 0, err
	}
	world, _ := r[2].(float64)
	inCountry, _ := r[3].(float64)
	return int(world) + 1, int(inCountry) + 1, nil
}

func (s *redisStore) Board(game, country string) (Board, error) {
	all, local := keys(game, country)
	r, err := s.pipeline(
		[]any{"ZRANGE", all, 0, 4, "WITHSCORES"},
		[]any{"ZRANGE", local, 0, 0, "WITHSCORES"},
	)
	if err != nil {
		return Board{}, err
	}
	b := Board{Top: pairs(game, r[0]), Country: country}
	if best := pairs(game, r[1]); len(best) > 0 {
		b.Best = &best[0]
	}
	return b, nil
}

// pairs turns ZRANGE ... WITHSCORES ([member, score, member, score, ...]) into entries.
func pairs(game string, v any) []Entry {
	list, _ := v.([]any)
	out := []Entry{}
	for i := 0; i+1 < len(list); i += 2 {
		m, _ := list[i].(string)
		score, _ := list[i+1].(string)
		f, err := strconv.ParseFloat(score, 64)
		if err == nil {
			out = append(out, entry(game, m, f))
		}
	}
	return out
}

// ---- in memory, for local runs and tests ----

type memEntry struct {
	v  int64
	cc string
}

type memStore struct {
	mu     sync.Mutex
	boards map[string][]memEntry // per game, sorted lowest value first
	posts  map[string][]time.Time
	now    func() time.Time
}

func newMemStore() *memStore {
	return &memStore{boards: map[string][]memEntry{}, posts: map[string][]time.Time{}, now: time.Now}
}

func (s *memStore) Name() string { return "in memory" }

func (s *memStore) Allow(client string) (bool, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	now, recent := s.now(), []time.Time{}
	for _, t := range s.posts[client] {
		if now.Sub(t) < time.Minute {
			recent = append(recent, t)
		}
	}
	s.posts[client] = append(recent, now)
	return len(recent) < perMinute, nil
}

func (s *memStore) Submit(game, country string, v int64) (int, int, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	list := s.boards[game]
	// Ties go after earlier entries, as in Redis's sorted sets (good enough here).
	i := sort.Search(len(list), func(i int) bool { return list[i].v > v })
	list = append(list[:i], append([]memEntry{{v, country}}, list[i:]...)...)
	s.boards[game] = list
	local := 1
	for _, l := range list[:i] {
		if l.cc == country {
			local++
		}
	}
	return i + 1, local, nil
}

func (s *memStore) Board(game, country string) (Board, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	list := s.boards[game]
	b := Board{Top: []Entry{}, Country: country}
	for _, l := range list[:min(5, len(list))] {
		b.Top = append(b.Top, entryOf(game, float64(l.v), l.cc))
	}
	for _, l := range list {
		if l.cc == country {
			best := entryOf(game, float64(l.v), l.cc)
			b.Best = &best
			break
		}
	}
	return b, nil
}
