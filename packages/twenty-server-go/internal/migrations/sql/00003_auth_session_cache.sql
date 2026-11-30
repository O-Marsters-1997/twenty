-- +goose Up
CREATE UNLOGGED TABLE core."authSessionCache" (
  key text NOT NULL,
  "expiresAt" timestamptz NOT NULL,
  CONSTRAINT "authSessionCache_pkey" PRIMARY KEY (key)
);
CREATE INDEX "authSessionCache_expiresAt_idx" ON core."authSessionCache" ("expiresAt");

-- +goose Down
DROP TABLE core."authSessionCache";
