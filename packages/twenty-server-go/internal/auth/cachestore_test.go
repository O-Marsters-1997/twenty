package auth_test

import (
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/auth"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/pgtest"
)

func TestPGCache(t *testing.T) {
	t.Parallel()
	pool, err := pgxpool.New(t.Context(), pgtest.New(t))
	if err != nil {
		t.Fatalf("connect: %v", err)
	}
	t.Cleanup(pool.Close)
	cache := auth.NewPGCache(pool)

	setIfAbsent := func(key string, ttl time.Duration) bool {
		t.Helper()
		created, err := cache.SetIfAbsent(t.Context(), key, ttl)
		if err != nil {
			t.Fatalf("SetIfAbsent(%q) error = %v", key, err)
		}
		return created
	}

	if !setIfAbsent("a", time.Minute) {
		t.Error("first SetIfAbsent() = false, want true")
	}
	if setIfAbsent("a", time.Minute) {
		t.Error("second SetIfAbsent() = true, want false")
	}

	if err := cache.Delete(t.Context(), "a"); err != nil {
		t.Fatalf("Delete() error = %v", err)
	}
	if !setIfAbsent("a", time.Minute) {
		t.Error("SetIfAbsent() after Delete() = false, want true")
	}

	if !setIfAbsent("expired", -time.Second) {
		t.Fatal("SetIfAbsent(expired) = false, want true")
	}
	if !setIfAbsent("expired", time.Minute) {
		t.Error("SetIfAbsent() after expiry = false, want true")
	}
}
