@echo off
setlocal
rem A previa local nunca expoe o painel, a API ou o simulador.
rem Aponte somente para um proxy dedicado que valide a assinatura e restrinja a rota.
if not "%VB_WEBHOOK_PROXY_REVIEWED%"=="yes" (
  echo Necessario proxy de webhook revisado em 127.0.0.1:8789. Consulte o guia.
  exit /b 1
)
call npm --prefix "%~dp0..\..\apps\n8n" audit --audit-level=high || exit /b 1
set "RAIZ=%~dp0..\.."
"%RAIZ%\bin\tools\cloudflared.exe" tunnel --url http://127.0.0.1:8789
