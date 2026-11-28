package main

import (
	"log/slog"
	"net/http"
	"os"

	"github.com/jackc/pgx/v5/pgxpool"

	applicationstore "github.com/twentyhq/twenty/packages/twenty-server-go/internal/application/store"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/auth"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/config"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/user"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/user/usergql"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/workspace"
)

func userHandler(pool *pgxpool.Pool, cfg config.Config, passwordLogin *auth.PasswordLogin, logger *slog.Logger) http.Handler {
	return usergql.NewHandler(&usergql.Resolver{
		Users: user.NewStore(pool, passwordLogin, user.Config{
			GoogleAuthEnabled:   os.Getenv("AUTH_GOOGLE_ENABLED") == "true",
			PasswordAuthEnabled: os.Getenv("AUTH_PASSWORD_ENABLED") != "false",
			SupportHMACKey:      os.Getenv("SUPPORT_FRONT_HMAC_KEY"),
		}),
		Applications: applicationstore.New(pool, cfg.ServerURL),
		Settings:     workspace.NewSettings(pool, workspace.SettingsConfig{}, nil),
	}, logger)
}
