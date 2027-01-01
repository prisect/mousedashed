# mouseDashed
 
A small browser console script for testing MouseDash. It makes enemies harmless and lets you end the run with `kill()`.
 
## Why your "just set the score to 9999" idea failed
 
The site checks the run time. A score set instantly is rejected because the run is too short. This script does not set the score. The score grows from real time, and `kill()` uses the normal death path, so the score matches the run time.
 
## Steps (yes, read all of them)
 
1. Open `mousedash.net` and reload the page.
2. Open the browser DevTools console.
3. Paste `console-script.js` and wait 1 second.
4. Select hard mode, then click the game to start.
5. Let the score grow with real time.
6. Type `kill()` to end the run and send the score.
 
Commands: `kill()`, `getPoints()`, `getMode()`, `invincible()`, `mortal()`
 
## Disclaimer (the boring but important part)
 
This project is for educational testing only. Use it only on your own site or with permission from the site owner. Do not use it to cheat on public leaderboards or other sites. The author is not responsible for any misuse, account action, or damage caused by this script.
