package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func post(t *testing.T, h http.Handler, body, country, ip string) *httptest.ResponseRecorder {
	t.Helper()
	r := httptest.NewRequest(http.MethodPost, "/api/times", strings.NewReader(body))
	r.Header.Set("X-Vercel-IP-Country", country)
	r.Header.Set("X-Forwarded-For", ip)
	w := httptest.NewRecorder()
	h.ServeHTTP(w, r)
	return w
}

func TestTopFiveWithCountries(t *testing.T) {
	h := newAPI(newMemStore())
	laps := []struct {
		t  string
		cc string
	}{{"61.5", "AU"}, {"52.31", "TW"}, {"70", "JP"}, {"55", "TW"}, {"58", "US"}, {"49.9", "AU"}}
	for i, l := range laps {
		if w := post(t, h, `{"t":`+l.t+`}`, l.cc, "10.0.0."+string(rune('1'+i))); w.Code != 200 {
			t.Fatalf("lap %v: %d %s", l, w.Code, w.Body)
		}
	}
	r := httptest.NewRequest(http.MethodGet, "/api/leaderboard", nil)
	r.Header.Set("X-Vercel-IP-Country", "tw")
	w := httptest.NewRecorder()
	h.ServeHTTP(w, r)
	var b Board
	if err := json.Unmarshal(w.Body.Bytes(), &b); err != nil {
		t.Fatal(err)
	}
	got := []string{}
	for _, e := range b.Top {
		got = append(got, e.Country)
	}
	if strings.Join(got, ",") != "AU,TW,TW,US,AU" || b.Top[0].T != 49.9 {
		t.Fatalf("top five = %v", b.Top)
	}
	if b.Country != "TW" || b.Best == nil || b.Best.T != 52.31 {
		t.Fatalf("country best = %+v %+v", b.Country, b.Best)
	}
}

func TestRanks(t *testing.T) {
	h := newAPI(newMemStore())
	post(t, h, `{"t":50}`, "TW", "1.1.1.1")
	post(t, h, `{"t":60}`, "AU", "1.1.1.2")
	w := post(t, h, `{"t":55}`, "AU", "1.1.1.3")
	var res Result
	_ = json.Unmarshal(w.Body.Bytes(), &res)
	if res.Rank != 2 || res.CountryRank != 1 {
		t.Fatalf("rank %d, country rank %d", res.Rank, res.CountryRank)
	}
}

func TestRejectsImpossibleTimes(t *testing.T) {
	h := newAPI(newMemStore())
	for _, body := range []string{`{"t":15.97}`, `{"t":-1}`, `{"t":99999}`, `{"t":"fast"}`, `nope`} {
		if w := post(t, h, body, "TW", "2.2.2.2"); w.Code == 200 {
			t.Errorf("%s accepted", body)
		}
	}
}

func TestUnknownCountry(t *testing.T) {
	h := newAPI(newMemStore())
	for _, cc := range []string{"", "Taiwan", "1!"} {
		w := post(t, h, `{"t":50}`, cc, "3.3.3."+cc)
		var res Result
		_ = json.Unmarshal(w.Body.Bytes(), &res)
		if res.Country != "XX" {
			t.Errorf("%q became %q", cc, res.Country)
		}
	}
}

func TestRateLimit(t *testing.T) {
	s := newMemStore()
	clock := time.Unix(0, 0)
	s.now = func() time.Time { return clock }
	h := newAPI(s)
	for i := 0; i < perMinute; i++ {
		if w := post(t, h, `{"t":50}`, "TW", "4.4.4.4"); w.Code != 200 {
			t.Fatalf("post %d: %d", i, w.Code)
		}
	}
	if w := post(t, h, `{"t":50}`, "TW", "4.4.4.4"); w.Code != http.StatusTooManyRequests {
		t.Fatalf("sixth post: %d", w.Code)
	}
	clock = clock.Add(61 * time.Second)
	if w := post(t, h, `{"t":50}`, "TW", "4.4.4.4"); w.Code != 200 {
		t.Fatalf("after a minute: %d", w.Code)
	}
}

func TestCORS(t *testing.T) {
	h := newAPI(newMemStore())
	r := httptest.NewRequest(http.MethodOptions, "/api/times", nil)
	r.Header.Set("Origin", "https://byhenrytsai.com")
	w := httptest.NewRecorder()
	h.ServeHTTP(w, r)
	if w.Code != http.StatusNoContent || w.Header().Get("Access-Control-Allow-Origin") != "https://byhenrytsai.com" {
		t.Fatalf("preflight: %d %v", w.Code, w.Header())
	}
	r = httptest.NewRequest(http.MethodGet, "/api/leaderboard", nil)
	r.Header.Set("Origin", "https://evil.example")
	w = httptest.NewRecorder()
	h.ServeHTTP(w, r)
	if w.Header().Get("Access-Control-Allow-Origin") != "" {
		t.Fatal("foreign origin allowed")
	}
}

func TestPairs(t *testing.T) {
	got := pairs(gameRace, []any{"TW:ab", "52310", "AU:cd", "60000"})
	if len(got) != 2 || got[0] != (Entry{T: 52.31, Country: "TW"}) || got[1] != (Entry{T: 60, Country: "AU"}) {
		t.Fatalf("pairs = %v", got)
	}
}

func postScore(t *testing.T, h http.Handler, body, country, ip string) *httptest.ResponseRecorder {
	t.Helper()
	r := httptest.NewRequest(http.MethodPost, "/api/scores", strings.NewReader(body))
	r.Header.Set("X-Vercel-IP-Country", country)
	r.Header.Set("X-Forwarded-For", ip)
	w := httptest.NewRecorder()
	h.ServeHTTP(w, r)
	return w
}

func board(t *testing.T, h http.Handler, query, country string) Board {
	t.Helper()
	r := httptest.NewRequest(http.MethodGet, "/api/leaderboard"+query, nil)
	r.Header.Set("X-Vercel-IP-Country", country)
	w := httptest.NewRecorder()
	h.ServeHTTP(w, r)
	var b Board
	if err := json.Unmarshal(w.Body.Bytes(), &b); err != nil {
		t.Fatalf("%s: %d %s", query, w.Code, w.Body)
	}
	return b
}

func TestDeliveryHighestFirstAndApartFromTheRace(t *testing.T) {
	h := newAPI(newMemStore())
	for i, s := range []struct {
		score string
		cc    string
	}{{"820", "TW"}, {"1640", "AU"}, {"1210", "TW"}, {"95", "JP"}} {
		if w := postScore(t, h, `{"game":"delivery","score":`+s.score+`}`, s.cc, "5.5.5."+string(rune('1'+i))); w.Code != 200 {
			t.Fatalf("%v: %d %s", s, w.Code, w.Body)
		}
	}
	post(t, h, `{"t":50}`, "TW", "5.5.6.1")
	b := board(t, h, "?game=delivery", "TW")
	got := []int{}
	for _, e := range b.Top {
		got = append(got, e.Score)
	}
	if len(got) != 4 || got[0] != 1640 || got[1] != 1210 || got[3] != 95 || b.Top[0].T != 0 {
		t.Fatalf("delivery top = %+v", b.Top)
	}
	if b.Best == nil || b.Best.Score != 1210 {
		t.Fatalf("TW best = %+v", b.Best)
	}
	race := board(t, h, "", "TW")
	if len(race.Top) != 1 || race.Top[0].T != 50 || race.Top[0].Score != 0 {
		t.Fatalf("race top = %+v", race.Top)
	}
	w := postScore(t, h, `{"game":"delivery","score":1500}`, "AU", "5.5.7.1")
	var res Result
	_ = json.Unmarshal(w.Body.Bytes(), &res)
	if res.Rank != 2 || res.CountryRank != 2 {
		t.Fatalf("rank %d, country rank %d", res.Rank, res.CountryRank)
	}
}

func TestDeliveryRejectsImpossibleScores(t *testing.T) {
	h := newAPI(newMemStore())
	for _, body := range []string{`{"game":"delivery","score":0}`, `{"game":"delivery","score":-5}`, `{"game":"delivery","score":3001}`,
		`{"game":"delivery","score":12.5}`, `{"game":"race","score":100}`, `{"game":"darts","score":100}`, `{"score":100}`, `nope`} {
		if w := postScore(t, h, body, "TW", "6.6.6.6"); w.Code == 200 {
			t.Errorf("%s accepted", body)
		}
	}
	if w := postScore(t, h, `{"game":"delivery","score":3000}`, "TW", "6.6.6.7"); w.Code != 200 {
		t.Errorf("the ceiling itself refused: %d", w.Code)
	}
	r := httptest.NewRequest(http.MethodGet, "/api/leaderboard?game=darts", nil)
	w := httptest.NewRecorder()
	h.ServeHTTP(w, r)
	if w.Code != http.StatusBadRequest {
		t.Errorf("unknown game board: %d", w.Code)
	}
}

func TestDeliveryShareTheRateLimit(t *testing.T) {
	h := newAPI(newMemStore())
	for i := 0; i < perMinute; i++ {
		post(t, h, `{"t":50}`, "TW", "7.7.7.7")
	}
	if w := postScore(t, h, `{"game":"delivery","score":100}`, "TW", "7.7.7.7"); w.Code != http.StatusTooManyRequests {
		t.Fatalf("score after five laps: %d", w.Code)
	}
}
