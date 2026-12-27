@echo off
setlocal
set "RAIZ=%~dp0..\.."
set "N8N_BIN=%RAIZ%\apps\n8n\node_modules\n8n\bin\n8n"
if exist "%RAIZ%\runtime\node\node.exe" set "PATH=%RAIZ%\runtime\node;%PATH%"
cd /d "%RAIZ%" || exit /b 1
node scripts\whatsapp\verificar-runtime.mjs || exit /b 1
set "DB_TYPE=sqlite"
set "DB_SQLITE_DATABASE=database.sqlite"
set "EXECUTIONS_MODE=regular"
set "N8N_RUNNERS_BROKER_LISTEN_ADDRESS=127.0.0.1"
set "N8N_HOST=localhost"
set "N8N_LISTEN_ADDRESS=127.0.0.1"
set "N8N_BLOCK_ENV_ACCESS_IN_NODE=true"
set "N8N_COMMUNITY_PACKAGES_ENABLED=false"
if not defined N8N_PORT set "N8N_PORT=5678"
set "N8N_PROTOCOL=http"
set "WEBHOOK_URL=http://localhost:%N8N_PORT%/"
set "N8N_SECURE_COOKIE=false"
set "N8N_USER_FOLDER=%RAIZ%\runtime\n8n-v2-ensaio"
set "N8N_DIAGNOSTICS_ENABLED=false"
set "N8N_VERSION_NOTIFICATIONS_ENABLED=false"
set "GENERIC_TIMEZONE=America/Sao_Paulo"
set "TZ=America/Sao_Paulo"
echo n8n local em http://localhost:%N8N_PORT% (Ctrl+C para parar)
node "%N8N_BIN%" start
