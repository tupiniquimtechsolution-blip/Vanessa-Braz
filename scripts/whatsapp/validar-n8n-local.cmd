@echo off
setlocal
cd /d "%~dp0..\.." || exit /b 1
if exist "runtime\node\node.exe" set "PATH=%CD%\runtime\node;%PATH%"
node -e "process.exit(Number(process.versions.node.split('.')[0] !== '24'))"
if errorlevel 1 (
  echo Requer Node.js 24 em runtime\node ou no PATH. Use uma copia separada.
  exit /b 1
)
if exist "apps\n8n\node_modules" (
  echo Instalacao existente preservada. Extraia a revisao em outra pasta para o teste limpo.
  exit /b 1
)
pushd apps\n8n || exit /b 1
call npm.cmd ci --ignore-scripts --no-fund --no-audit
if errorlevel 1 goto :falha
call npm.cmd rebuild sqlite3
if errorlevel 1 goto :falha
popd
node scripts\whatsapp\verificar-runtime.mjs || exit /b 1
node scripts\whatsapp\testar-n8n.mjs || exit /b 1
exit /b 0
:falha
popd
exit /b 1
