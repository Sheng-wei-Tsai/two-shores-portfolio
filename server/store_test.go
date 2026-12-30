package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

// A fake Upstash, in process: records each pipeline and answers with canned results.
type roundTrip func(*http.Request) (*http.Response, error)

func (f roundTrip) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func fakeUpstash(t *testing.T, answers ...string) (*redisStore, *[][][]any) {
	t.Helper()
	var seen [][][]any
	s := newRedisStore("https://upstash.test/", "tok")
	s.http.Transport = roundTrip(func(r *http.Request) (*http.Response, error) {
		if r.URL.String() != "https://upstash.test/pipeline" || r.Header.Get("Authorization") != "Bearer tok" {
			t.Errorf("request %s auth %q", r.URL, r.Header.Get("Authorization"))
		}
		var cmds [][]any
		_ = json.NewDecoder(r.Body).Decode(&cmds)
		seen = append(seen, cmds)
		rec := httptest.NewRecorder()
		_, _ = rec.WriteString(answers[len(seen)-1])
		return rec.Result(), nil
	})
	return s, &seen
}

func TestRedisSubmitAndBoard(t *testing.T) {
	s, seen := fakeUpstash(t,
		`[{"result":1},{"result":1},{"result":2},{"result":0},{"result":0},{"result":0}]`,
		`[{"result":["AU:1","49900","TW:2","52310"]},{"result":["TW:2","52310"]}]`,
	)
	world, local, err := s.Submit(gameRace, "TW", 52310)
	if err != nil || world != 3 || local != 1 {
		t.Fatalf("submit = %d %d %v", world, local, err)
	}
	cmds := (*seen)[0]
	if cmds[0][0] != "ZADD" || cmds[0][1] != "race:times" || cmds[0][2] != float64(52310) || !strings.HasPrefix(cmds[0][3].(string), "TW:") {
		t.Fatalf("zadd = %v", cmds[0])
	}
	if cmds[1][1] != "race:cc:TW" {
		t.Fatalf("country key = %v", cmds[1])
	}
	b, err := s.Board(gameRace, "TW")
	if err != nil || len(b.Top) != 2 || b.Top[0] != (Entry{T: 49.9, Country: "AU"}) || b.Best == nil || b.Best.T != 52.31 {
		t.Fatalf("board = %+v %v", b, err)
	}
}

func TestRedisErrorsSurface(t *testing.T) {
	s, _ := fakeUpstash(t, `[{"error":"WRONGTYPE"},{"result":1}]`)
	if _, err := s.Allow("1.2.3.4"); err == nil {
		t.Fatal("redis error swallowed")
	}
}

func TestRedisRateLimit(t *testing.T) {
	s, _ := fakeUpstash(t, `[{"result":5},{"result":0}]`, `[{"result":6},{"result":0}]`)
	if ok, _ := s.Allow("ip"); !ok {
		t.Fatal("fifth post refused")
	}
	if ok, _ := s.Allow("ip"); ok {
		t.Fatal("sixth post allowed")
	}
}

func TestRedisDeliveryKeys(t *testing.T) {
	s, seen := fakeUpstash(t,
		`[{"result":1},{"result":1},{"result":0},{"result":0},{"result":0},{"result":0}]`,
		`[{"result":["TW:1","-1840","AU:2","-1210"]},{"result":["AU:2","-1210"]}]`,
	)
	if _, _, err := s.Submit(gameDelivery, "AU", -1210); err != nil {
		t.Fatal(err)
	}
	cmds := (*seen)[0]
	if cmds[0][1] != "delivery:scores" || cmds[1][1] != "delivery:cc:AU" || cmds[0][2] != float64(-1210) {
		t.Fatalf("keys = %v %v", cmds[0], cmds[1])
	}
	b, err := s.Board(gameDelivery, "AU")
	if err != nil || b.Top[0] != (Entry{Score: 1840, Country: "TW"}) || b.Best == nil || b.Best.Score != 1210 {
		t.Fatalf("board = %+v %v", b, err)
	}
	if (*seen)[1][0][1] != "delivery:scores" {
		t.Fatalf("board key = %v", (*seen)[1][0])
	}
}
