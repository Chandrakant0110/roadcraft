# Roadcraft

Roadcraft is a 3D driving game for desktop and mobile browsers. Download a playable ZIP from [GitHub Releases](https://github.com/Chandrakant0110/roadcraft/releases), extract it, and open `index.html` in a WebGL 2 browser. The game runs offline.

Choose Downtown, Harborfront, or the Samruddhi ME-2 expressway. Each district has its own driving challenges. Downtown and Harborfront also have parking missions.

Use **WASD** or the arrow keys to drive, **Space** to brake hard, **C** to change the camera, **Esc** to pause, and **R** to reset the run. Touch devices have steering, gas, and brake controls on screen.

## Build

Run `npm install`, then `npm run build`. Open `index.html` alongside the generated bundle. Keep bundled assets in their original folders.

## History

See the [changelog](CHANGELOG.md) and [asset credits](ASSET-CREDITS.md). Versions and their downloadable builds are on [Releases](https://github.com/Chandrakant0110/roadcraft/releases). Run `git log --oneline --decorate` for development checkpoints, or `git log v1.0.0..v2.0.0` to see changes between releases.

## Open-world driving update

Choose Downtown and Free roam to explore 112 blocks. Hit wooden barriers at the curb to scatter the boards. Reset to restore them. Harborfront and ME-2 are separate maps. This build is single-player.

Tune each vehicle from 80 to 320 km/h. Defaults are Metro Hatch 165, Apex Sedan 245, Ridge SUV 195 and Orsini Furia 310 km/h. Speed settings persist per car when browser storage is available. Actual speed depends on road length, throttle and collisions.

Run `node tests/drive.mjs` on Node 22.12+ for simulation checks.
