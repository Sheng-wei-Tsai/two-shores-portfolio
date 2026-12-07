// The 環台賽車 and 外送挑戰 leaderboard API for byhenrytsai.com.
//
//	GET  /api/leaderboard  the five fastest laps in the world, each with its country,
//	                       and the visitor's country's best lap
//	POST /api/times        {"t": 52.31} records a lap and returns its ranks and the new board
//	GET  /api/leaderboard?game=delivery    the 外送挑戰 board: the five best shifts, highest first
//	POST /api/scores       {"game": "delivery", "score": 1240} records a shift's takings in NT$
//
// The visitor's country comes from the x-vercel-ip-country header that Vercel sets, so nobody
// signs up and no names are stored. Scores live in Upstash Redis (KV_REST_API_URL and
// KV_REST_API_TOKEN, as the Vercel Marketplace sets them); with neither set, an in-memory store
// is used, which is enough to try it locally.
package main

import (
	"log"
	"net/http"
	"os"
)

func main() {
	store := storeFromEnv()
	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}
	log.Printf("leaderboard listening on :%s (%s)", port, store.Name())
	log.Fatal(http.ListenAndServe(":"+port, newAPI(store)))
}

func storeFromEnv() Store {
	url, token := os.Getenv("KV_REST_API_URL"), os.Getenv("KV_REST_API_TOKEN")
	if url == "" {
		url, token = os.Getenv("UPSTASH_REDIS_REST_URL"), os.Getenv("UPSTASH_REDIS_REST_TOKEN")
	}
	if url == "" || token == "" {
		if os.Getenv("VERCEL_ENV") == "production" {
			// In production an in-memory board would quietly lose every lap.
			log.Fatal("leaderboard: KV_REST_API_URL and KV_REST_API_TOKEN are not set")
		}
		return newMemStore()
	}
	return newRedisStore(url, token)
}
