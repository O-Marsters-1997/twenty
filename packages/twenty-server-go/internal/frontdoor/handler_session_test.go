package frontdoor_test

import (
	"context"
	"errors"
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/auth"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/frontdoor"
)

type fakeSessions struct{}

func (fakeSessions) Authenticate(_ context.Context, r *http.Request) (auth.Principal, error) {
	cookie, err := r.Cookie("twenty-session")
	switch {
	case err != nil || cookie.Value == "unknown":
		return auth.Principal{}, auth.ErrUnauthenticated
	case cookie.Value == "broken":
		return auth.Principal{}, errors.New("database down")
	}
	return auth.Principal{UserID: "session-user"}, nil
}

func TestHandler_ServeHTTP_sessionCookie(t *testing.T) {
	t.Parallel()
	goGraphQL := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		principal, _ := auth.PrincipalFrom(r.Context())
		_, _ = w.Write([]byte("go handled for " + principal.UserID))
	})
	handler := frontdoor.NewHandler(fakeVerifier{}, goGraphQL, slog.New(slog.NewTextHandler(io.Discard, nil))).
		WithPublicOperations(map[frontdoor.Endpoint][]string{frontdoor.EndpointWorkspace: {"PublicGo"}}).
		WithSessions(fakeSessions{})

	tests := []struct{ name, operation, authorization, cookie, want string }{
		{"cookie alone", "GoOnly", "", "live", "go handled for session-user"},
		{"bearer wins over cookie", "GoOnly", "Bearer valid", "live", "go handled for user-1"},
		{"invalid bearer is not rescued by cookie", "GoOnly", "Bearer nope", "live", `"UNAUTHENTICATED"`},
		{"unknown cookie", "GoOnly", "", "unknown", `"UNAUTHENTICATED"`},
		{"no cookie", "GoOnly", "", "", `"UNAUTHENTICATED"`},
		{"session lookup failure", "GoOnly", "", "broken", `"INTERNAL_SERVER_ERROR"`},
		{"public operation skips the session", "PublicGo", "", "broken", "go handled for "},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			t.Parallel()
			body := `{"operationName":"` + tt.operation + `","query":"{ a }"}`
			req := httptest.NewRequestWithContext(t.Context(), http.MethodPost, "/graphql", strings.NewReader(body))
			req.Header.Set("Content-Type", "application/json")
			if tt.authorization != "" {
				req.Header.Set("Authorization", tt.authorization)
			}
			if tt.cookie != "" {
				req.AddCookie(&http.Cookie{Name: "twenty-session", Value: tt.cookie})
			}
			rec := httptest.NewRecorder()
			handler.ServeHTTP(rec, req)
			if got := rec.Body.String(); !strings.Contains(got, tt.want) {
				t.Errorf("response = %s, want it to contain %s", got, tt.want)
			}
		})
	}
}
