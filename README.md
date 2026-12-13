# Roadcraft

Roadcraft is a 3D driving game for desktop and mobile browsers. Download a playable ZIP from [GitHub Releases](https://github.com/Chandrakant0110/roadcraft/releases), extract it, and open `index.html` in a WebGL 2 browser. The game runs offline.

Choose Downtown, Willow Park, Harborfront, or the Samruddhi ME-2 expressway. Each district has its own driving challenges. Downtown, Willow Park and Harborfront also have parking missions.

Use **WASD** or the arrow keys to drive, **Space** to brake hard, **C** to change the camera, **Esc** to pause, and **R** to reset the run. On touchscreens, rotate the wheel with one thumb and hold Gas or Brake with the other. The wheel centers on release. Stop applies the hard brake.

## Build

Run `npm install`, then `npm run build`. Open `index.html` alongside the generated bundle. Keep bundled assets in their original folders.

## History

See the [changelog](CHANGELOG.md) and [asset credits](ASSET-CREDITS.md). Versions and their downloadable builds are on [Releases](https://github.com/Chandrakant0110/roadcraft/releases). Run `git log --oneline --decorate` for development checkpoints, or `git log v1.0.0..v2.0.0` to see changes between releases.

## Open-world driving update

Choose Downtown and Free roam to explore 112 blocks. Hit wooden barriers at the curb to scatter the boards. Reset to restore them. Harborfront and ME-2 are separate maps. This build is single-player.

Tune each vehicle from 80 to 320 km/h. The original four defaults are Metro Hatch 165, Apex Sedan 245, Ridge SUV 195 and Orsini Furia 310 km/h. Speed settings persist per car when browser storage is available. Actual speed depends on road length, throttle and collisions.

Run `node tests/drive.mjs` on Node 22.12+ for simulation checks.

## Traffic and controls

Willow Park has a residential district with ten house designs. Drive north to reach the towers. The southern end of Downtown also has suburban blocks. The maps share a street grid and mission routes.

Choose from 16 vehicles including all 12 traffic variants. Bots yield at marked pedestrian crossings on selected approaches. Pedestrians react to player contact with a fall and recovery. The FPS counter samples rendered frames every half second while driving. Use S or Down to brake, then keep holding for reverse. Space or the touch Stop button brakes harder without reversing.

## Main menu

Start a drive from the menu. During a run, select Menu or press Esc to pause and change settings. Changing world, vehicle, mission or mode resets the run. Sound starts with the first drive at 80% by default. Settings & controls includes the engine mix volume, sound toggle, fullscreen, camera, FPS and optional map. Sound, volume, map and FPS preferences persist when browser storage is available.

With Playwright and Chromium installed, run `node tests/browser.cjs` from the project root to check the menu, audio signal, all worlds and multi-touch steering. Optionally set CHROME_PATH to a local Chrome executable.
