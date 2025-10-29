@echo off
cd /d %~dp0
npx json-server --watch mock-db-fixed.json --port 8080
rem use routes.json so /api/* routes are mapped to the root resources
npx json-server --watch mock-db-fixed.json --port 8080 --routes routes.json
