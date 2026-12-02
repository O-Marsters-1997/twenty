package navigationgql_test

import (
	"encoding/json"
	"io"
	"log/slog"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/twentyhq/twenty/packages/twenty-server-go/internal/navigation/navigationgql"
)

const findManyNavigationMenuItems = `query FindManyNavigationMenuItems {
  navigationMenuItems {
    id type userWorkspaceId targetRecordId targetObjectMetadataId viewId folderId name link icon color
    pageLayoutId position applicationId createdAt updatedAt
    targetRecordIdentifier { id labelIdentifier imageIdentifier }
  }
}`

func TestNavigationMenuItems_FrontQueryValidates(t *testing.T) {
	handler := navigationgql.NewHandler(&navigationgql.Resolver{}, slog.New(slog.NewTextHandler(io.Discard, nil)))
	body, err := json.Marshal(map[string]any{"query": findManyNavigationMenuItems})
	if err != nil {
		t.Fatal(err)
	}
	request := httptest.NewRequestWithContext(t.Context(), "POST", "/metadata", strings.NewReader(string(body)))
	request.Header.Set("Content-Type", "application/json")
	recorder := httptest.NewRecorder()
	handler.ServeHTTP(recorder, request)

	var response struct {
		Errors []struct {
			Message    string
			Extensions map[string]any
		}
	}
	if err := json.Unmarshal(recorder.Body.Bytes(), &response); err != nil {
		t.Fatalf("decode %s: %v", recorder.Body, err)
	}
	if len(response.Errors) != 1 || response.Errors[0].Extensions["code"] != "UNAUTHENTICATED" {
		t.Errorf("errors = %+v, want one UNAUTHENTICATED (a validation error means the schema lacks a field the front queries)", response.Errors)
	}
}
