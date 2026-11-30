package main

import (
	"net/http"
	"os"
	"path"
	"strings"
)

func healthz(w http.ResponseWriter, _ *http.Request) {
	w.WriteHeader(http.StatusOK)
}

func frontHandler(dir string, next http.Handler) http.Handler {
	files := http.FileServer(http.Dir(dir))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			next.ServeHTTP(w, r)
			return
		}
		if info, err := os.Stat(dir + path.Clean("/"+r.URL.Path)); err == nil && !info.IsDir() {
			files.ServeHTTP(w, r)
			return
		}
		if strings.Contains(r.Header.Get("Accept"), "text/html") {
			http.ServeFile(w, r, dir+"/index.html")
			return
		}
		next.ServeHTTP(w, r)
	})
}
