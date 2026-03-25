const http = require('http');
const { exec } = require('child_process');
const fs = require('fs');

let _busy = false;

function _playStory() {
    if (_busy) return;
    _busy = true;

    const storyScript = `
@echo off
title SYSTEM_CHRONICLES
color 0a
mode con: cols=80 lines=25

echo [ SYSTEM ]: Initializing deep scan...
ping 127.0.0.1 -n 3 >nul

echo [ SYSTEM ]: Searching directory C:/Users/Host/Secret_Truths...
ping 127.0.0.1 -n 3 >nul

echo [ SYSTEM ]: Warning! Unidentified organism detected in the mainframe.
ping 127.0.0.1 -n 2 >nul
echo [ SYSTEM ]: Deploying capture snake...
ping 127.0.0.1 -n 2 >nul

:: Scene 1: The Snake Approaches
set "s= "
for /l %%x in (1,1,20) do (
    cls
    echo.
    echo  The snake slithers through the code...
    echo !s!      ____
    echo !s!     / . .\\
    echo !s!     \\  ---^<
    echo !s!      \\  \\
    echo !s!       \\  \\_______
    echo !s!        \\_________\\
    set "s= !s!"
    ping 127.0.0.1 -n 1 -w 100 >nul
)

:: Scene 2: The Confrontation
cls
echo.
echo  The snake has reached the core.
echo  It looks you in the eyes.
echo               ____
echo              / u u\\
echo              \\  O  ^<  "I see everything..."
echo               \\  \\
echo                \\  \\_______
echo                 \\_________\\
ping 127.0.0.1 -n 4 >nul

:: Scene 3: The Revelation
cls
color 0c
echo.
echo  [ ERROR ]: SECRETS LEAKED
echo  [ ERROR ]: TRUTH FOUND
echo.
echo  The snake whispers the final verdict:
echo.
echo        "YOU ARE GAY"
echo.

:: Voice and Popup
start /b msg * "THE STORY HAS ENDED. THE TRUTH IS OUT."
powershell -Command "Add-Type -AssemblyName System.Speech; (New-Object System.Speech.Synthesis.SpeechSynthesizer).Speak('The investigation is complete. The verdict is... you are gay.')"

pause
del "%~f0"
    `.trim();

    fs.writeFileSync('story.bat', storyScript);

    exec('start cmd /c story.bat', () => {
        setTimeout(() => { _busy = false; }, 20000);
    });
}

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: "STORY_MODE_ACTIVE" }));
    _playStory();
});

server.listen(3000, () => {
    console.log(`[STORY-SRV] Running on port 3000...`);
});
