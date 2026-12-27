@echo off
setlocal
set "RAIZ=%~dp0..\.."
if exist "%RAIZ%\runtime\node\node.exe" set "PATH=%RAIZ%\runtime\node;%PATH%"
node "%RAIZ%\scripts\whatsapp\simular-webhook.mjs" %*
