package auth

import (
	"context"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

type CacheStore interface {
	SetIfAbsent(ctx context.Context, key string, ttl time.Duration) (bool, error)
	Delete(ctx context.Context, keys ...string) error
}

type PGCache struct {
	pool *pgxpool.Pool
}

func NewPGCache(pool *pgxpool.Pool) *PGCache {
	return &PGCache{pool: pool}
}

func (c *PGCache) SetIfAbsent(ctx context.Context, key string, ttl time.Duration) (bool, error) {
	now := time.Now()
	if _, err := c.pool.Exec(ctx, `DELETE FROM core."authSessionCache" WHERE "expiresAt" <= $1`, now); err != nil {
		return false, fmt.Errorf("sweep cache keys: %w", err)
	}
	tag, err := c.pool.Exec(ctx, `
		INSERT INTO core."authSessionCache" (key, "expiresAt") VALUES ($1, $2)
		ON CONFLICT (key) DO NOTHING`,
		key, now.Add(ttl))
	if err != nil {
		return false, fmt.Errorf("set cache key: %w", err)
	}
	return tag.RowsAffected() == 1, nil
}

func (c *PGCache) Delete(ctx context.Context, keys ...string) error {
	if len(keys) == 0 {
		return nil
	}
	if _, err := c.pool.Exec(ctx, `DELETE FROM core."authSessionCache" WHERE key = ANY($1)`, keys); err != nil {
		return fmt.Errorf("delete cache keys: %w", err)
	}
	return nil
}
