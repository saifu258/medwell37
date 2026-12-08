@echo off
powershell.exe -NoProfile -Command "$file = Join-Path $env:LOCALAPPDATA 'Medwell Clinic/apps-script-inquiries.env'; $match = [regex]::Match([IO.File]::ReadAllText($file), '(?m)^GOOGLE_APPS_SCRIPT_SECRET=([A-Za-z0-9_-]{43})\r?$'); if (-not $match.Success) { throw 'Medwell Apps Script key is missing or incomplete.' }; Set-Clipboard -Value $match.Groups[1].Value; Write-Host 'Copied. Paste the value directly into Apps Script.'"
if errorlevel 1 (
  pause
  exit /b 1
)
timeout /t 3 > nul
