#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dev-сервер фронтенда «Столик» (лабораторная работа №1).

Что делает:
  1. Раздаёт статические файлы из текущей папки (HTML, CSS, JS);
  2. Проксирует запросы /api/* на API-шлюз backend (lab-2), чтобы
     не было проблем с CORS при работе с реальным сервером.

Запуск:
    python3 server.py            # http://localhost:8000
    python3 server.py 9000       # http://localhost:9000

Адрес backend можно переопределить переменной окружения:
    STOLIK_BACKEND=http://localhost:8080 python3 server.py
"""

import http.server
import os
import socketserver
import sys
import urllib.error
import urllib.request

BACKEND = os.environ.get("STOLIK_BACKEND", "http://localhost").rstrip("/")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000


class ProxyHandler(http.server.SimpleHTTPRequestHandler):
    """SimpleHTTPRequestHandler + проксирование /api/* на backend."""

    def do_GET(self):
        if self.path.startswith("/api/"):
            self.proxy()
        else:
            super().do_GET()

    def do_POST(self):
        if self.path.startswith("/api/"):
            self.proxy()
        else:
            self.send_error(405, "Method Not Allowed")

    def proxy(self):
        length = int(self.headers.get("Content-Length") or 0)
        body = self.rfile.read(length) if length else None
        url = BACKEND + self.path

        req = urllib.request.Request(url, data=body, method=self.command)
        for key in ("Content-Type", "Authorization", "X-Request-Id"):
            value = self.headers.get(key)
            if value:
                req.add_header(key, value)

        try:
            with urllib.request.urlopen(req, timeout=10) as resp:
                data = resp.read()
                ctype = resp.headers.get("Content-Type", "application/json")
                self.send_response(resp.status)
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
        except urllib.error.HTTPError as err:
            data = err.read()
            self.send_response(err.code)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        except Exception:
            # Backend недоступен: фронтенд автоматически уйдёт в демо-режим
            data = b'{"error":"backend unavailable"}'
            self.send_response(502)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

    def log_message(self, fmt, *args):
        sys.stderr.write("[%s] %s\n" % (self.log_date_time_string(), fmt % args))


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    with socketserver.ThreadingTCPServer(("", PORT), ProxyHandler) as httpd:
        print("==================================================")
        print("  «Столик» — frontend (лаб. №1)")
        print("  Открыть:  http://localhost:%d" % PORT)
        print("  Backend:  %s/api/v1/..." % BACKEND)
        print("  (Ctrl+C для остановки)")
        print("==================================================")
        httpd.serve_forever()
