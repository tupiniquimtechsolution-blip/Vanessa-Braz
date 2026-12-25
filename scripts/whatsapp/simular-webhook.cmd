@echo off
setlocal
set "RAIZ=%~dp0..\.."
"%RAIZ%\runtime\node\node.exe" "%RAIZ%\scripts\whatsapp\simular-webhook.mjs" %*
