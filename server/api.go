package main

import (
	"encoding/json"
	"errors"
	"log"
	"math"
	"net"
	"net/http"
	"os"
	"regexp"
	"strings"
)

// A lap of 環台公路 is about 460 m and the bike's top speed with boost is 9.6 m/s, so even a
// perfect racing line takes well over 40 s. Anything faster was not ridden.
const (
	minLap = 40.0
	maxLap = 1800.0
)

// 外送挑戰: a 3-minute shift's takings in NT$. maxShift is more than a perfect shift could earn at top
// speed with the shortest orders the game hands out (src/delivery-mix.js MAX_SHIFT, checked there).
const maxShift = 3000

// The games and their boards. Times sort fastest first; delivery takings sort highest first, so they
// are stored negated.
const (
	gameRace     = "race"
	gameDelivery = "delivery"
)

var allowedOrigins = map[string]bool{
	"https://byhenrytsai.com":     true,
	"https://www.byhenrytsai.com": true,
	"http://127.0.0.1:4173":       true,
	"http://localhost:4173":       true,
}

var countryCode = regexp.MustCompile(`^[A-Z]{2}$`)

type Entry struct {
	T       float64 `json:"t,omitempty"`     // race: lap time in seconds
	Score   int     `json:"score,omitempty"` // delivery: NT$ earned in a shift
	Country string  `json:"cc"`
}

// entryOf turns a stored value back into an entry: milliseconds for the race, negated NT$ for deliveries.
func entryOf(game string, v float64, cc string) Entry {
	if game == gameDelivery {
		return Entry{Score: int(-v), Country: cc}
	}
	return Entry{T: v / 1000, Country: cc}
}

type Board struct {
	Top     []Entry `json:"top"`
	Country string  `json:"country"`        // the visitor's country, or XX when unknown
	Best    *Entry  `json:"best,omitempty"` // that country's fastest lap
}

type Result struct {
	Board
	Rank        int `json:"rank"`        // 1-based place in the world
	CountryRank int `json:"countryRank"` // 1-based place in the visitor's country
}

type Store interface {
	Name() string
	// Allow reports whether this client may post another time (a few a minute at most).
	Allow(client string) (bool, error)
	// Submit records a value on a game's board (lower first: race milliseconds, negated NT$).
	Submit(game, country string, v int64) (world, inCountry int, err error)
	Board(game, country string) (Board, error)
}

func newAPI(store Store) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("/api/leaderboard", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		game := r.URL.Query().Get("game")
		if game == "" {
			game = gameRace
		}
		if game != gameRace && game != gameDelivery {
			http.Error(w, "unknown game", http.StatusBadRequest)
			return
		}
		board, err := store.Board(game, country(r))
		if err != nil {
			fail(w, err)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		reply(w, http.StatusOK, board)
	})
	mux.HandleFunc("/api/times", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		var in struct {
			T float64 `json:"t"`
		}
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1024)).Decode(&in); err != nil {
			http.Error(w, "send {\"t\": seconds}", http.StatusBadRequest)
			return
		}
		if math.IsNaN(in.T) || in.T < minLap || in.T > maxLap {
			http.Error(w, "that lap time is not possible", http.StatusUnprocessableEntity)
			return
		}
		record(w, r, store, gameRace, int64(math.Round(in.T*1000)))
	})
	mux.HandleFunc("/api/scores", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		var in struct {
			Game  string  `json:"game"`
			Score float64 `json:"score"`
		}
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1024)).Decode(&in); err != nil {
			http.Error(w, "send {\"game\": \"delivery\", \"score\": NT$}", http.StatusBadRequest)
			return
		}
		if in.Game != gameDelivery {
			http.Error(w, "unknown game", http.StatusBadRequest)
			return
		}
		if math.IsNaN(in.Score) || in.Score != math.Trunc(in.Score) || in.Score < 1 || in.Score > maxShift {
			http.Error(w, "that score is not possible", http.StatusUnprocessableEntity)
			return
		}
		record(w, r, store, gameDelivery, -int64(in.Score))
	})
	return cors(mux)
}

// record checks the client's rate limit, stores v on the game's board and replies with the ranks.
func record(w http.ResponseWriter, r *http.Request, store Store, game string, v int64) {
	ok, err := store.Allow(client(r))
	if err != nil {
		fail(w, err)
		return
	}
	if !ok {
		http.Error(w, "too many posts, try again in a minute", http.StatusTooManyRequests)
		return
	}
	cc := country(r)
	world, local, err := store.Submit(game, cc, v)
	if err != nil {
		fail(w, err)
		return
	}
	board, err := store.Board(game, cc)
	if err != nil {
		fail(w, err)
		return
	}
	reply(w, http.StatusOK, Result{Board: board, Rank: world, CountryRank: local})
}

func cors(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if o := r.Header.Get("Origin"); allowedOrigins[o] {
			h := w.Header()
			h.Set("Access-Control-Allow-Origin", o)
			h.Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
			h.Set("Access-Control-Allow-Headers", "Content-Type")
			h.Set("Access-Control-Max-Age", "86400")
			h.Add("Vary", "Origin")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func country(r *http.Request) string {
	cc := strings.ToUpper(strings.TrimSpace(r.Header.Get("X-Vercel-IP-Country")))
	if cc == "" {
		cc = os.Getenv("DEV_COUNTRY") // local runs have no Vercel header
	}
	if !countryCode.MatchString(cc) {
		return "XX"
	}
	return cc
}

func client(r *http.Request) string {
	if f := r.Header.Get("X-Forwarded-For"); f != "" {
		return strings.TrimSpace(strings.Split(f, ",")[0])
	}
	if ip, _, err := net.SplitHostPort(r.RemoteAddr); err == nil {
		return ip
	}
	return r.RemoteAddr
}

func reply(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func fail(w http.ResponseWriter, err error) {
	log.Printf("store: %v", err)
	var se *storeError
	if errors.As(err, &se) {
		http.Error(w, "leaderboard unavailable", http.StatusBadGateway)
		return
	}
	http.Error(w, "leaderboard unavailable", http.StatusInternalServerError)
}
