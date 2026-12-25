# Fauramin

A tractor game about tilling a field completely: straight passes laid edge to edge, square corners, and perfect circles round the poles. It is made for phones first and also plays with a keyboard or gamepad.

There are four tractors, five tills and ploughs, and three fields. Planting and harvesting are planned for later.

## Play

Open `dist/index.html` in a browser. There is nothing to install.

**On a phone**

| Do this | What happens |
|---|---|
| Tap | Unfold the till and set off |
| Slide a thumb anywhere | Steer; the steering bar jumps to your thumb |
| Let go | Run straight, faster when the way is clear |
| Slide the lever | Up for faster, down to stop and then reverse |
| Hold **Drift** and steer | Slide. Let go and the tractor grips and heads where its nose points |
| Push the lever sideways into a slot | Keep that speed. Out of a slot, it goes back to automatic a moment after you let go |

The till drops into standing crop and lifts clear of finished ground by itself. For a wheel, throttle and separate buttons, choose Pause → Controls → Full.

**On a keyboard**

| Key | Action |
|---|---|
| W, S | Drive, brake and reverse |
| A, D | Steer |
| F | Fold or unfold |
| Space | Lower or lift |
| Shift | Hold for timelapse |
| E | Hold and steer to drift |
| X | Cruise |
| C | Camera |
| G | Steering assist |
| Esc | Pause |

## Develop

Needs Node.js.

```sh
npm install
npm run dev     # development server
npm test        # simulation tests
npm run build   # writes dist/
```

The checks that drive the real game need Google Chrome installed. Build first, then for example:

```sh
node dev/phone.mjs portrait   # one-thumb driving with real touch events
node dev/fromtitle.mjs        # keyboard play, started from the title screen
```

## Layout

[CHANGELOG.md](CHANGELOG.md) lists what changed in each version.

| Folder | Contents |
|---|---|
| `src/sim` | Fixed-step simulation: tractor, till, field, steering assist, one-thumb driving, scoring, replay |
| `src/render` | Soil, crops, world, machines and effects, drawn with three.js |
| `src/ui` | Menus, on-screen display and touch controls |
| `src/config` | Tractors, implements and fields |
| `tests`, `dev` | Tests, simulated players and measuring tools |
| `dist` | The current build |
