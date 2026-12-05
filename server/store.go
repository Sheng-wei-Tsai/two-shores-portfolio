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

func entry(m string, ms float64) Entry {
	cc, _, _ := strings.Cut(m, ":")
	return Entry{T: ms / 1000, Country: cc}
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

func (s *redisStore) Submit(country string, ms int64) (int, int, error) {
	m, local := member(country), "race:cc:"+country
	r, err := s.pipeline(
		[]any{"ZADD", "race:times", ms, m},
		[]any{"ZADD", local, ms, m},
		[]any{"ZRANK", "race:times", m},
		[]any{"ZRANK", local, m},
		[]any{"ZREMRANGEBYRANK", "race:times", keep, -1},
		[]any{"ZREMRANGEBYRANK", local, keep, -1},
	)
	if err != nil {
		return 0, 0, err
	}
	world, _ := r[2].(float64)
	inCountry, _ := r[3].(float64)
	return int(world) + 1, int(inCountry) + 1, nil
}

func (s *redisStore) Board(country string) (Board, error) {
	r, err := s.pipeline(
		[]any{"ZRANGE", "race:times", 0, 4, "WITHSCORES"},
		[]any{"ZRANGE", "race:cc:" + country, 0, 0, "WITHSCORES"},
	)
	if err != nil {
		return Board{}, err
	}
	b := Board{Top: pairs(r[0]), Country: country}
	if best := pairs(r[1]); len(best) > 0 {
		b.Best = &best[0]
	}
	return b, nil
}

// pairs turns ZRANGE ... WITHSCORES ([member, score, member, score, ...]) into entries.
func pairs(v any) []Entry {
	list, _ := v.([]any)
	out := []Entry{}
	for i := 0; i+1 < len(list); i += 2 {
		m, _ := list[i].(string)
		score, _ := list[i+1].(string)
		ms, err := strconv.ParseFloat(score, 64)
		if err == nil {
			out = append(out, entry(m, ms))
		}
	}
	return out
}

// ---- in memory, for local runs and tests ----

type memStore struct {
	mu    sync.Mutex
	laps  []Entry // sorted, fastest first
	posts map[string][]time.Time
	now   func() time.Time
}

func newMemStore() *memStore {
	return &memStore{posts: map[string][]time.Time{}, now: time.Now}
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

func (s *memStore) Submit(country string, ms int64) (int, int, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	e := Entry{T: float64(ms) / 1000, Country: country}
	// Ties go after earlier laps, as in Redis's sorted sets (good enough here).
	i := sort.Search(len(s.laps), func(i int) bool { return s.laps[i].T > e.T })
	s.laps = append(s.laps[:i], append([]Entry{e}, s.laps[i:]...)...)
	local := 1
	for _, l := range s.laps[:i] {
		if l.Country == country {
			local++
		}
	}
	return i + 1, local, nil
}

func (s *memStore) Board(country string) (Board, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	b := Board{Top: append([]Entry{}, s.laps[:min(5, len(s.laps))]...), Country: country}
	for _, l := range s.laps {
		if l.Country == country {
			best := l
			b.Best = &best
			break
		}
	}
	return b, nil
}
