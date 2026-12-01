package frontdoor

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"log/slog"
	"mime"
	"net/http"
	"slices"
	"strings"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/ai"
	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/auth"
)

const maxInspectedBodyBytes = 1 << 20

type Handler struct {
	verifier  auth.Verifier
	goGraphQL http.Handler
	logger    *slog.Logger
	sessions  SessionAuthenticator

	subscriber Subscriber
	mcpTools   ai.Registry
	public     map[Endpoint]map[string]bool
}

func (h *Handler) WithPublicOperations(operations map[Endpoint][]string) *Handler {
	h.public = map[Endpoint]map[string]bool{}
	for endpoint, names := range operations {
		h.public[endpoint] = map[string]bool{}
		for _, name := range names {
			h.public[endpoint][name] = true
		}
	}
	return h
}

type SessionAuthenticator interface {
	Authenticate(ctx context.Context, r *http.Request) (auth.Principal, error)
}

func (h *Handler) WithSessions(sessions SessionAuthenticator) *Handler {
	h.sessions = sessions
	return h
}

func (h *Handler) allPublic(endpoint Endpoint, requests []graphqlRequest) bool {
	for _, request := range requests {
		if !h.public[endpoint][request.OperationName] {
			return false
		}
	}
	return len(requests) > 0
}

func NewHandler(verifier auth.Verifier, goGraphQL http.Handler, logger *slog.Logger) *Handler {
	return &Handler{verifier: verifier, goGraphQL: goGraphQL, logger: logger}
}

type graphqlRequest struct {
	OperationName string `json:"operationName"`
	Query         string `json:"query"`
}

func (h *Handler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path == mcpPath && h.mcpTools != nil {
		h.serveMCP(w, r)
		return
	}
	endpoint := Endpoint(r.URL.Path)
	if r.Method != http.MethodPost || (endpoint != EndpointWorkspace && endpoint != EndpointMetadata) || !isJSON(r) {
		http.NotFound(w, r)
		return
	}

	body, err := io.ReadAll(io.LimitReader(r.Body, maxInspectedBodyBytes+1))
	if err != nil {
		http.Error(w, "read request body", http.StatusBadRequest)
		return
	}
	if len(body) > maxInspectedBodyBytes {
		h.logger.Warn("graphql request too large to inspect", "endpoint", endpoint)
		h.writeGraphQLError(w, "request too large", "BAD_USER_INPUT")
		return
	}
	r.Body = io.NopCloser(bytes.NewReader(body))

	requests := parseRequests(body)
	if endpoint == EndpointMetadata && blocksDataModel(requests) {
		h.logger.Info("graphql request blocked", "endpoint", endpoint)
		h.writeGraphQLError(w, "this operation is disabled: the data model is frozen", "FORBIDDEN")
		return
	}
	if h.subscriber != nil && wantsEventStream(r) && isSubscription(body) {
		h.serveSubscription(w, r, endpoint, body)
		return
	}
	if h.allPublic(endpoint, requests) {
		h.goGraphQL.ServeHTTP(w, r)
		return
	}
	principal, ok := h.authenticate(w, r)
	if !ok {
		return
	}
	h.goGraphQL.ServeHTTP(w, r.WithContext(auth.WithPrincipal(r.Context(), principal)))
}

func blocksDataModel(requests []graphqlRequest) bool {
	for _, request := range requests {
		if slices.Contains(blockedMetadataOperations, request.OperationName) {
			return true
		}
		for _, field := range blockedMetadataFields {
			if strings.Contains(request.Query, field) {
				return true
			}
		}
	}
	return false
}

func (h *Handler) authenticate(w http.ResponseWriter, r *http.Request) (auth.Principal, bool) {
	var principal auth.Principal
	err := auth.ErrUnauthenticated
	if bearer, hasBearer := strings.CutPrefix(r.Header.Get("Authorization"), "Bearer "); hasBearer {
		principal, err = h.verifier.Verify(r.Context(), bearer)
	} else if h.sessions != nil {
		principal, err = h.sessions.Authenticate(r.Context(), r)
	}
	switch {
	case errors.Is(err, auth.ErrUnauthenticated):
		h.writeGraphQLError(w, "Unauthorized", "UNAUTHENTICATED")
		return auth.Principal{}, false
	case err != nil:
		h.logger.Error("authenticate request", "err", err)
		h.writeGraphQLError(w, "Internal server error", "INTERNAL_SERVER_ERROR")
		return auth.Principal{}, false
	}
	return principal, true
}

func parseRequests(body []byte) []graphqlRequest {
	trimmed := bytes.TrimSpace(body)
	if bytes.HasPrefix(trimmed, []byte("[")) {
		var batch []graphqlRequest
		if err := json.Unmarshal(trimmed, &batch); err != nil {
			return nil
		}
		return batch
	}
	var single graphqlRequest
	if err := json.Unmarshal(trimmed, &single); err != nil {
		return nil
	}
	return []graphqlRequest{single}
}

func isJSON(r *http.Request) bool {
	mediaType, _, err := mime.ParseMediaType(r.Header.Get("Content-Type"))
	return err == nil && mediaType == "application/json"
}

func (h *Handler) writeGraphQLError(w http.ResponseWriter, message, code string) {
	h.writeSubscribeError(w, &SubscribeError{Message: message, Code: code})
}

func (h *Handler) writeSubscribeError(w http.ResponseWriter, failure *SubscribeError) {
	w.Header().Set("Content-Type", "application/json")
	extensions := map[string]string{"code": failure.Code}
	if failure.SubCode != "" {
		extensions["subCode"] = failure.SubCode
	}
	err := json.NewEncoder(w).Encode(map[string]any{
		"errors": []map[string]any{{"message": failure.Message, "extensions": extensions}},
	})
	if err != nil {
		h.logger.Warn("write graphql error", "err", err)
	}
}
