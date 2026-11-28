// Package web serves the GUI built from app/ into dist.
package web

import (
	"embed"
	"errors"
	"io/fs"
	"net/http"
	"path"
	"strings"
)

//go:embed all:dist
var dist embed.FS

// Handler serves the built GUI files. A path that is not a file is one of the
// GUI's own screens (such as /settings), so it gets index.html and the GUI
// draws the screen from the URL.
func Handler() http.Handler {
	sub, err := fs.Sub(dist, "dist")
	if err != nil {
		panic(err) // dist is embedded at build time, so this cannot fail
	}
	files := http.FileServerFS(sub)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		name := strings.TrimPrefix(path.Clean(r.URL.Path), "/")
		if name != "" {
			if _, err := fs.Stat(sub, name); errors.Is(err, fs.ErrNotExist) {
				http.ServeFileFS(w, r, sub, "index.html")
				return
			}
		}
		files.ServeHTTP(w, r)
	})
}
