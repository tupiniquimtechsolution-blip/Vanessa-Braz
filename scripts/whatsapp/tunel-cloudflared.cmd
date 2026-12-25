@echo off
setlocal
set "RAIZ=%~dp0..\.."
echo Túnel temporário para http://localhost:5678 (Ctrl+C para fechar)
echo Copie o endereço https://...trycloudflare.com que aparecer abaixo.
"%RAIZ%\bin\tools\cloudflared.exe" tunnel --url http://localhost:5678
