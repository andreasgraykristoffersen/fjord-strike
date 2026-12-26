# Fjord Strike

A 3D jet game with real flight physics. Sixteen planes you can paint, bend and bolt parts on, online fights with friends, four maps full of wild animals, six missions and an aircraft carrier. The game builds its worlds itself every time it starts.

![Lined up on runway 36](pictures/takeoff.jpg)

## Play

**Windows:** download `Fjord.Strike.exe` from [Releases](../../releases/latest) and double-click it. Nothing to install, and everything except online play works offline. The file is not signed, so Windows may show a warning the first time.

**Linux (64-bit PC):** download `Fjord-Strike-Linux.tar.gz` from [Releases](../../releases/latest), then:

```sh
tar xzf Fjord-Strike-Linux.tar.gz
cd Fjord-Strike-Linux
./fjord-strike
```

If it stops with a message about "sandbox", which happens on newer Ubuntu, run these two lines once in that folder and start it again:

```sh
sudo chown root:root chrome-sandbox
sudo chmod 4755 chrome-sandbox
```

The Linux version is new. [An automatic test](../../actions/workflows/linux.yml) starts it and flies on Ubuntu 22.04 and 24.04, but without a real graphics card. Please open an issue if it does not start for you.

**Browser:** open `index.html` in Chrome or Edge. This needs an internet connection.

![A rainbow Talon with a drill nose in the customizer](pictures/paint.jpg)

## What you can do

- **Dogfight:** hunt waves of enemy jets with a gun and missiles. They shoot back, drop flares and turn away from your missiles. You get new missiles when a wave is over, so do not waste them.
- **Parts break off:** wings, tail wings and fins that are hit a lot fall off. An enemy without a wing goes down. If you lose one you can still fly, but the plane rolls, sinks and turns badly. Lose both and you fall. A little picture shows how your plane is doing. A new wave or a landing repairs it.
- **Four levels:** Easy, Normal, Hard and Insane. Harder enemies are more, faster and better, and give more points.
- **Online:** everyone against everyone, up to eight players. One makes a room and tells the others the five-letter code.
- **Customize:** change almost everything on every plane. See below.
- **Missions:** fly through rings, destroy radar stations, sink warships, defend the airfield, launch from the carrier and land on it again, or go on safari.
- **Free roam:** no enemies, fly where you like.
- **Easy flying:** point the mouse and the jet follows.
- **Realistic flying:** you hold the stick. Take off, raise the wheels, watch your speed and fuel, and land again.

![Inside the cockpit](pictures/cockpit.jpg)

Sit in the cockpit with **C**, or pick it in the menu. The screens work, and you can look around with the mouse while you hold **Q**.

Realistic flying has lift and drag that depend on the wing's angle, stalls and spins, engines that need time to reach full power, G-forces that darken your vision, thinner air up high, wind, bumps near mountains, flaps, landing gear and wheel brakes.

![Giraffes run from a low jet](pictures/animals.jpg)

## Animals

29 kinds live on the maps, such as deer, bears, whales and seals in Fjords, elephants, giraffes and lions in Canyon, polar bears, penguins and narwhals in Frost, and parrots, horses and turtles in Islands. Herds run when you fly low, birds get out of your way, and whales jump. In **Free roam** the green dots on the map show the nearest kinds you have not met yet, and the game remembers the ones you have. In the **Safari** mission you find seven kinds as fast as you can. Animals cannot be hurt.

## Customize

Press **Customize** in the menu. It has nine pages:

- **Paint:** hold the mouse button on the plane and paint. Brush, soft brush, spray and eraser.
- **Colours and Stickers:** patterns, finishes, a separate pattern for the wings, stickers and flags, your own text and your own pictures.
- **Shape:** longer or bent wings, a longer nose, a wider body, a taller tail.
- **Parts:** noses (drill, unicorn horn), wing tips, front wings, things on top (radar dish, shark fin, extra rocket), under the belly, on the tail, and engine nozzles.
- **Power:** ten points to spend on engine, turning, armour, guns, afterburner and flares.
- **Effects:** coloured or rainbow smoke, flame shapes, light strips, bullet and flare colours, engine sound, and fireworks, hearts or confetti when you shoot one down.
- **Pilot:** a human or one of ten animals, from panda to frog. Also helmet, visor, suit, glass, cockpit colours, and a duck, dice, cactus or disco ball to bring along.
- **Saved:** keep up to 16 looks, or put one on all planes.

![Painting stripes on a Raven with the mouse](pictures/painting.jpg)

The two **Surprise** buttons make a random look. Friends see your plane the way you built it when you play online.

## Planes

| Plane | What it is like |
| --- | --- |
| Raven | All-rounder. Good at everything. |
| Swift | Small and light. Turns and rolls fastest, but few missiles and thin armour. |
| Arrow | Delta wing. Fastest of all, six missiles, wide turns. |
| Ox | Slow tank with a monster gun and eight missiles. Best against ships and bases. |
| Talon | Wings point forward. Snaps around corners like nothing else. |
| Pike | Big twin-engine fighter. Eight missiles and lots of armour. |
| Kite | Sneaky canard jet. Fast, sharp nose, six missiles. |
| Needle | A rocket with tiny wings. Very fast in a line, hates turning. |
| Manta | One huge curved wing. Smooth, quick and steady. |
| Ghost | Black flying wing. Enemies need longer to spot you. |
| Stinger | Two tails and a gun nose. Easy to fly, hits hard. |
| Comet | Classic old jet. Two missiles, big cannons, happy flyer. |
| Dart | Tiny stunt jet. Hard to hit, spins like a top. |
| Whale | Giant bomber with four engines and ten missiles. Turns like a bus. |
| Wasp | Propeller fighter from long ago. Slow, but turns inside jets. |
| Moth | Two wings, one propeller. Slowest of all, but so much fun. |

Planes that crash into each other both take damage. The faster they meet, the worse it is.

## Online play

Pick **Online** in the menu, then **Make a room**, or type a code and press **Join**. The first to ten kills wins the round. The one who made the room decides the map and the flying mode, and the room closes when they leave. Everyone needs the same version of the game.

Players connect straight to each other, so they can see each other's internet address: only share a code with people you know. The free [PeerJS](https://peerjs.com) service is used to find the room, and to pass traffic on when a direct connection is not possible. Windows may ask if the game can use the network the first time.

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
| B | Smoke on or off | Smoke on or off |
| Z, X | Look at the target, look back | Look at the target, look back |
| Hold Q | Look around with the mouse | Look around with the mouse |
| M, P | Sound off or on, pause | Sound off or on, pause |

These are the keys from the start. Change any of them, and the controller buttons too, under **Settings**, **Change controls**. The volume bar is in **Settings** and on the pause screen.

### Controller

Plug in an Xbox, PlayStation or Nintendo controller and press a button. The menu then shows the right button names, and everything works with it: flying, menus, painting and typing a room code.

| Xbox | PlayStation | What it does |
| --- | --- | --- |
| Left stick | Left stick | Steer, or roll and pitch |
| Right stick | Right stick | Look around |
| RT | R2 | Gun |
| LT | L2 | Missile |
| B | Circle | Flares |
| A | Cross | Afterburner |
| RB, LB | R1, L1 | Faster, slower and brakes. In the menu: change plane |
| D-pad left, right | D-pad left, right | Roll, or rudder |
| Y, X | Triangle, Square | Wheels, flaps |
| D-pad up | D-pad up | Smoke |
| Press the right or left stick | R3, L3 | Look at the target, look back |
| View, Menu | Create, Options | Cockpit, pause |

In **Settings** you can turn the stick around and switch the shaking off. In **Customize** the right stick moves the brush, RT paints, and LT with the right stick turns the plane.

**First take-off:** hold W (A on a controller), steer with A and D, pull the nose up gently at about 250 km/h, then press G.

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
bash linux.sh
```

The finished games end up in `dist/`. `linux.sh` makes the Linux file and also works in Git Bash on Windows.

## Made with

[three.js](https://threejs.org) (MIT), [PeerJS](https://peerjs.com) (MIT), [Electron](https://www.electronjs.org) (MIT), and the fonts B612, B612 Mono and Saira Extra Condensed (SIL Open Font License). The land, trees, sea, clouds, jets and sounds are all made by code. Written with Claude Code.
