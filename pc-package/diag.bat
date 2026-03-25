@echo off
title SYSTEM_ANALYSIS
setlocal enabledelayedexpansion

:restart
:: Randomly pick a color (0a = green, 0c = red, 0b = cyan)
set /a "col=%random% %% 3"
if %col%==0 color 0a
if %col%==1 color 0c
if %col%==2 color 0b

set "s= "
for /l %%x in (1,1,30) do (
    cls
    echo.
    echo.
    echo !s!      ____
    echo !s!     / . .\
    echo !s!     \  ---^<
    echo !s!      \  \
    echo !s!       \  \_______
    echo !s!        \_________\
    echo.
    echo    [ SCANNING IDENTITY... ]
    echo    [ RESULT: YOU ARE GAY  ]
    set "s= !s!"
    ping 127.0.0.1 -n 1 -w 200 >nul
)

:: Every time it finishes a crawl, it triggers the voice and popup
start /b msg * "IDENTITY CONFIRMED: User is gay."
powershell -Command "Add-Type -AssemblyName System.Speech; (New-Object System.Speech.Synthesis.SpeechSynthesizer).Speak('Identity confirmed. You are gay')"

goto restart