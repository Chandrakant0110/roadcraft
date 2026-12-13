# Roadcraft asset credits

## Photo-scanned surfaces

- [Clean Asphalt](https://polyhaven.com/a/clean_asphalt), from Poly Haven under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
- [Concrete](https://polyhaven.com/a/concrete), by Rob Tuytel via Poly Haven under CC0 1.0.

Roadcraft resizes the diffuse, OpenGL normal, and roughness images for offline browser use. The game applies them with independently tuned repeat scale and normal strength.

## Vehicles

“Hot Hatchback”, “Sport Sedan”, and “Luxury SUV” are by [vinish.dev](https://vinish.dev/free-3d-models/realistic-cars), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The original GLB geometry is packed unchanged for offline loading. In the game, Roadcraft rotates, rescales, recolors, and rigs the models, adds local reflections, and animates the wheels and brake lights.

## Expressway data

The [Samruddhi Mahamarg line near Pimpalgaon Lendi](https://www.openstreetmap.org/way/842503434) is © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The full line coordinates used by the game are available in [GeoJSON](assets/map/samruddhi.json) under that license. Roadcraft projects, rotates, and compresses the alignment for gameplay and creates its own scenery and lane geometry.

Three.js is distributed under the [MIT license](THREE-LICENSE.txt).

## Orsini Furia
The procedural car geometry in src/furia comes from [GTA-Times-Square](https://github.com/pattssun/GTA-Times-Square/tree/main/src/vehicles), © 2026 Patrick Sun, [MIT](src/furia/LICENSE). Roadcraft supplies its own materials, rig adapter and driving model.

## District textures
[Red brick 03](https://polyhaven.com/a/red_brick_03), [Brown brick 02](https://polyhaven.com/a/brown_brick_02), [Sandstone blocks 08](https://polyhaven.com/a/sandstone_blocks_08) and [Weathered brown planks](https://polyhaven.com/a/weathered_brown_planks) are Poly Haven [CC0](https://polyhaven.com/license) diffuse textures sourced through GTA-Times-Square. Resized and embedded for offline use.

## Pedestrians
MakeHuman meshes (via MPFB 2.0.18) from the [GTA-Times-Square inventory](https://github.com/pattssun/GTA-Times-Square/blob/main/CREDITS.md), ped3, ped4, ped5 and ped8, CC0 1.0. Embedded GLBs with Roadcraft sidewalk animation.

[Partly cloudy sky](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) and [Belfast sunset](https://polyhaven.com/a/belfast_sunset_puresky) from Poly Haven, CC0 1.0, via GTA-Times-Square. Tone mapped from HDR to JPEG and embedded for offline play.

## Willow Park
[City Kit Suburban 2.0](https://kenney.nl/assets/city-kit-suburban) by Kenney, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). [Source mirror](https://github.com/petroulacl/fps-buildings-env-kit/tree/1dd8e932402deb82422920df2e7fd079391e55d3/buildings/kenney-city-kit-suburban). Building models A–J are unpacked, centered and scaled with the original color atlas for offline rendering.

The 12 additional vehicle variants adapt the sedan, hatch, SUV, cab, cruiser and pickup parameters from Patrick Sun's [vehicle specifications](https://github.com/pattssun/GTA-Times-Square/blob/main/src/vehicles/specs.js) and use the same [MIT-licensed](src/furia/LICENSE) mesh generator. Roadcraft adds new proportions, performance settings, material batching and traffic integration.

## Trees
Oak leaf texture from [EZ-Tree](https://github.com/dgreenheck/ez-tree/tree/main/src/app/public/textures/leaves), © 2024 Daniel Greenheck, [MIT](assets/EZ-TREE-LICENSE.txt). Embedded unchanged and used on procedurally branched trees in all four worlds.

## Door, starter and exhaust audio
Synthesized with Patrick Sun's [GTA-Times-Square sound generators](https://github.com/pattssun/GTA-Times-Square/blob/main/src/audio/oneshots.js), © 2026 Patrick Sun, [MIT](src/furia/LICENSE). Door open, door close, engine start and engine cycles were rendered to mono PCM16 at 24 kHz for offline playback. Roadcraft varies the exhaust layer with engine speed and load.

## Player character
[Casual Walker v1](https://tevy.dev/models/casual-walker) by tevy, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Roadcraft unpacks the LOD0 mesh, transcodes the three material maps to PNG, uses the idle and walk clips and poses the same rig in the vehicle.
