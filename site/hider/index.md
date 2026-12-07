# BotHider

Manage bot names, avatars, crosshairs, and scoreboard appearance.

## Installation {#installation}

1. Install Metamod:Source and CounterStrikeSharp.
2. Download the package for your server OS from [Releases](https://github.com/XBribo/CS2-Bot-Hider/releases/latest).
3. Merge the package’s `addons/` folder into `game/csgo/`.
4. Restart the server and run `bh_status` in the server console.

## Configuration

Edit `game/csgo/addons/BotHider/config.json`.

| Key | Default | Effect |
| --- | --- | --- |
| `identity_mode` | `"player"` | Show bots as players. Use `"bot"` to keep the bot tag. |
| `fake_ping.enabled` | `true` | Show simulated ping. The default range is 20–90 ms. |
| `commands.require_permissions` | `false` | Set to `true` on public servers to restrict player access to management commands. |

The default permission is `@bothider/admin`. The server console and RCON retain access.

<span id="names-and-scoreboard"></span>

## Commands {#commands}

In `bot_info.json`, key each entry by a unique Steam account ID and set at least `player_name`. Restart the server and run `bh_namesource 1` to apply configured names to new bots. When no entries remain, additional bots keep their normal appearance.

| Command | Effect |
| --- | --- |
| `bh_setname <slot> <name>` | Set a name. Quote names containing spaces. |
| `bh_setsid <slot> <SteamID64>` | Change the assigned identity. |
| `bh_setcrosshair <slot> <code>` | Set a crosshair. Use `0` to clear. |
| `bh_setflair <slot> <index>` | Set scoreboard flair. Use `0` to clear. |
| `bh_identity_mode player` / `bh_identity_mode bot` | Change the identity display mode. |
