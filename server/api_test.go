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
	got := pairs([]any{"TW:ab", "52310", "AU:cd", "60000"})
	if len(got) != 2 || got[0] != (Entry{52.31, "TW"}) || got[1] != (Entry{60, "AU"}) {
		t.Fatalf("pairs = %v", got)
	}
}
