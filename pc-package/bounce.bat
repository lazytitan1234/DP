@echo off
setlocal enabledelayedexpansion
title DVD_BOUNCE_MODE
mode con: cols=80 lines=25

:: Initial Position and Direction (1 = Right/Down, -1 = Left/Up)
set /a x=0, y=0, dx=1, dy=1
set "spaces= "

:loop
cls
:: Calculate New Position
set /a x+=dx, y+=dy

:: Bounce logic (Width=50, Height=15 to account for snake size)
if !x! GEQ 50 set /a dx=-1
if !x! LEQ 0 set /a dx=1
if !y! GEQ 15 set /a dy=-1
if !y! LEQ 0 set /a dy=1

:: Generate Vertical Offset (Y)
for /l %%i in (1,1,!y!) do echo.

:: Generate Horizontal Offset (X)
set "h="
for /l %%j in (1,1,!x!) do set "h=!h! "

:: Draw the Snake
echo !h!      ____
echo !h!     / . .\
echo !h!     \  ---^<
echo !h!      \  \
echo !h!       \  \_______
echo !h!        \_________\
echo.
echo    [ STATUS: BOUNCING ]
echo    [ RESULT: YOU ARE GAY ]

:: Speed control (lower -w for faster bounce)
ping 127.0.0.1 -n 1 -w 50 >nul

goto loop