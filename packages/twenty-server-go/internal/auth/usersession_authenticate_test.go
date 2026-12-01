package auth_test

import (
	"errors"
	"net/http"
	"testing"
	"time"

	"github.com/google/go-cmp/cmp"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/auth"
)

func TestUserSession_Authenticate(t *testing.T) {
	t.Parallel()
	config := auth.SessionConfig{ServerURL: "http://crm.example.com", IdleTimeout: 24 * time.Hour}
	cookie := &http.Cookie{Name: "twenty-session", Value: nodeSessionToken}

	t.Run("gives the principal a workspace access token for the session carries", func(t *testing.T) {
		t.Parallel()
		env := newSessionEnv(t)
		env.insertNodeSession(t, env.node.WorkspaceID, env.node.UserWorkspaceID)
		got, err := env.service(config).Authenticate(t.Context(), newSessionRequest("", cookie))
		if err != nil {
			t.Fatalf("Authenticate() error = %v", err)
		}
		want := auth.Principal{UserID: env.node.UserID, WorkspaceID: env.node.WorkspaceID, UserWorkspaceID: env.node.UserWorkspaceID, WorkspaceMemberID: workspaceMemberID, AuthProvider: "password"}
		if diff := cmp.Diff(want, got); diff != "" {
			t.Errorf("Authenticate() (-want +got):\n%s", diff)
		}
	})

	t.Run("touches lastActiveAt once the session has been quiet for a minute", func(t *testing.T) {
		t.Parallel()
		env := newSessionEnv(t)
		env.insertNodeSession(t, env.node.WorkspaceID, env.node.UserWorkspaceID)
		env.exec(t, `UPDATE core."userSession" SET "lastActiveAt" = now() - interval '2 hours'`)
		if _, err := env.service(config).Authenticate(t.Context(), newSessionRequest("", cookie)); err != nil {
			t.Fatalf("Authenticate() error = %v", err)
		}
		var recent bool
		err := env.pool.QueryRow(t.Context(), `SELECT "lastActiveAt" > now() - interval '1 minute' FROM core."userSession"`).Scan(&recent)
		if err != nil || !recent {
			t.Errorf("lastActiveAt recent = %v, %v, want true, nil", recent, err)
		}
	})

	t.Run("rejects sessions that are not live", func(t *testing.T) {
		t.Parallel()
		tests := []struct{ name, setup string }{
			{"revoked", `UPDATE core."userSession" SET "revokedAt" = now()`},
			{"expired", `UPDATE core."userSession" SET "expiresAt" = now() - interval '1 minute'`},
			{"idle", `UPDATE core."userSession" SET "lastActiveAt" = now() - interval '2 days'`},
			{"workspace-agnostic", `UPDATE core."userSession" SET "workspaceId" = NULL, "userWorkspaceId" = NULL`},
		}
		for _, tt := range tests {
			t.Run(tt.name, func(t *testing.T) {
				t.Parallel()
				env := newSessionEnv(t)
				env.insertNodeSession(t, env.node.WorkspaceID, env.node.UserWorkspaceID)
				env.exec(t, tt.setup)
				_, err := env.service(config).Authenticate(t.Context(), newSessionRequest("", cookie))
				if !errors.Is(err, auth.ErrUnauthenticated) {
					t.Errorf("Authenticate(%s session) error = %v, want ErrUnauthenticated", tt.name, err)
				}
			})
		}
	})

	t.Run("rejects an unknown cookie and a request without one", func(t *testing.T) {
		t.Parallel()
		env := newSessionEnv(t)
		env.insertNodeSession(t, env.node.WorkspaceID, env.node.UserWorkspaceID)
		requests := []*http.Request{
			newSessionRequest("", &http.Cookie{Name: "twenty-session", Value: "sess_unknown"}),
			newSessionRequest("", &http.Cookie{Name: "twenty-session", Value: "no-prefix"}),
			newSessionRequest(""),
		}
		for _, r := range requests {
			if _, err := env.service(config).Authenticate(t.Context(), r); !errors.Is(err, auth.ErrUnauthenticated) {
				t.Errorf("Authenticate() error = %v, want ErrUnauthenticated", err)
			}
		}
	})
}
