# Fjord Strike

A 3D jet game with real flight physics. Four planes, four maps, five missions and an aircraft carrier. The game builds its worlds itself every time it starts.

![Lined up on runway 36](pictures/takeoff.jpg)

## Play

**Windows:** download `Fjord.Strike.exe` from [Releases](../../releases/latest) and double-click it. Nothing to install, and it works offline. The file is not signed, so Windows may show a warning the first time.

**Browser:** open `index.html` in Chrome or Edge. This needs an internet connection.

## What you can do

- **Dogfight:** hunt waves of enemy jets with a gun and missiles, and drop flares when they shoot back.
- **Missions:** fly through rings, destroy radar stations, sink warships, defend the airfield, or launch from the carrier and land on it again.
- **Free roam:** no enemies, fly where you like.
- **Easy flying:** point the mouse and the jet follows.
- **Realistic flying:** you hold the stick. Take off, raise the wheels, watch your speed and fuel, and land again.

![Inside the cockpit](pictures/cockpit.jpg)

Sit in the cockpit with **C**, or pick it in the menu. The screens work, and you can look around with the mouse while you hold **Q**.

Realistic flying has lift and drag that depend on the wing's angle, stalls and spins, engines that need time to reach full power, G-forces that darken your vision, thinner air up high, wind, bumps near mountains, flaps, landing gear and wheel brakes.

## Planes

| Plane | Good at |
| --- | --- |
| Raven | A bit of everything |
| Swift | Small, light and quick to turn |
| Arrow | Very fast, six missiles |
| Ox | Slow and tough, big gun, eight missiles |

## Maps

Fjords, Canyon (red desert), Frost (snow and sea ice) and Islands (beaches and lagoons).

| | |
| --- | --- |
| ![The carrier off the canyon coast](pictures/canyon.jpg) | ![Sea ice in Frost](pictures/frost.jpg) |
| ![A lagoon in Islands](pictures/islands.jpg) | ![Lined up on runway 36 in Fjords](pictures/takeoff.jpg) |

## Controls

| Key | Easy | Realistic |
| --- | --- | --- |
| Mouse / arrows | Steer | Stick: roll and pitch |
| W / S | Throttle | Throttle, brakes |
| Shift | Afterburner (runs empty, then refills) | Afterburner (runs empty, then refills) |
| A / D | Roll | Rudder |
| Left click / Space | Gun | Gun |
| Right click / E | Missile | Missile |
| F | Flares | Flares |
| G | | Wheels up or down |
| V | | Flaps |
| C | Sit in the cockpit, or go outside | Sit in the cockpit, or go outside |
| Z, X | Look at the target, look back | Look at the target, look back |
| Hold Q | Look around with the mouse | Look around with the mouse |
| M, P | Mute, pause | Mute, pause |

**First take-off:** hold W, steer with A and D, pull the nose up gently at about 250 km/h, then press G.

**Landing:** put the wheels (G) and flaps (V) down, slow to about 280 km/h, and fly through the pink ring. Cut the power just above the runway, then hold S to brake.

**Carrier:** the catapult throws you off the deck when you hold W. To land, put the wheels down, fly through the pink ring and touch down where the wires are. They stop the plane.

![The jet breaks apart after a crash](pictures/crash.jpg)

## Build it yourself

The source is in `src/`. `build.sh` joins the parts into `index.html`.

```sh
bash build.sh
cd app
npm install
node prepare.js
npx electron-builder --win portable
```

The finished game ends up in `dist/`.

## Made with

[three.js](https://threejs.org) (MIT), [Electron](https://www.electronjs.org) (MIT), and the fonts B612, B612 Mono and Saira Extra Condensed (SIL Open Font License). The land, trees, sea, clouds, jets and sounds are all made by code. Written with Claude Code.
