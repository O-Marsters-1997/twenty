package main

import (
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"
)

func TestFrontHandler(t *testing.T) {
	t.Parallel()
	dir := t.TempDir()
	if err := os.WriteFile(filepath.Join(dir, "index.html"), []byte("index"), 0o600); err != nil {
		t.Fatalf("write index: %v", err)
	}
	if err := os.WriteFile(filepath.Join(dir, "app.js"), []byte("js"), 0o600); err != nil {
		t.Fatalf("write asset: %v", err)
	}
	next := http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		_, _ = w.Write([]byte("next"))
	})
	handler := frontHandler(dir, next)

	tests := []struct {
		name   string
		method string
		path   string
		accept string
		want   string
	}{
		{"serves an asset", http.MethodGet, "/app.js", "*/*", "js"},
		{"serves index for a browser route", http.MethodGet, "/objects/people", "text/html", "index"},
		{"leaves api reads to next", http.MethodGet, "/client-config", "application/json", "next"},
		{"leaves posts to next", http.MethodPost, "/graphql", "text/html", "next"},
		{"does not escape the directory", http.MethodGet, "/../../etc/passwd", "*/*", "next"},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			t.Parallel()
			request := httptest.NewRequest(tt.method, tt.path, nil)
			request.Header.Set("Accept", tt.accept)
			recorder := httptest.NewRecorder()
			handler.ServeHTTP(recorder, request)
			if got := recorder.Body.String(); got != tt.want {
				t.Errorf("%s %s body = %q, want %q", tt.method, tt.path, got, tt.want)
			}
		})
	}
}
