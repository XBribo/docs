# BotVision

BotVision checks whether smoke blocks a bot’s line of sight. Plugin mode accounts for gaps opened by bullets and HE grenades.

## Installation {#installation}

1. Install Metamod:Source.
2. Download the package for your server OS from [Releases](https://github.com/XBribo/CS2-Bot-Vision/releases/latest).
3. Merge the package’s `addons/` folder into `game/csgo/`.
4. Restart the server and run `bv_status` in the server console.

<span id="settings"></span>

## Configuration {#configuration}

Edit `game/csgo/addons/BotVision/config.json`. Console changes last until restart.

| Key | Command | Effect |
| --- | --- | --- |
| `smoke.mode` | `bv_smoke_mode [0\|1]` | `0` uses plugin density checks. `1` uses the game’s native check. |
| `smoke.density_threshold` | `bv_density_threshold [value]` | In mode 0, a lower value lets thinner smoke block sight. |
| `bullet_holes.enabled` | `bv_bullet_holes [0\|1]` | Account for bullet trails in smoke. |
| `commands.server_only` | File only | Restrict changes to the server console and RCON. |

<span id="per-slot-controls"></span>

## Commands {#commands}

- `bv_bot_density [slot [value]]` reads or sets a bot’s threshold. Pass `-1` to restore the global value.
- `bv_reveal add <slot>` lets bots see a player through smoke. Use `remove <slot>` to undo, `list` to inspect, or `clear` to reset.

## Smoke regression tests {#tests}

Run from the BotVision repository root:

```sh
cmake -S . -B build -DBOT_VISION_BUILD_TESTS=ON
cmake --build build --config Release --target smoke_he_tests
ctest --test-dir build -C Release --output-on-failure
```
