# Avatars and API

## Change an avatar

Put a PNG of up to **16 KiB** in `game/csgo/addons/avatars/`. Find the bot’s player slot with `bh_status`.

| Command | Effect |
| --- | --- |
| `bh_setavatar 1 player.png` | Apply the avatar to slot 1. Run again after replacing the file. |
| `bh_setavatar 1 0` | Clear the override. |

## CounterStrikeSharp integration

Reference `BotHiderApi.dll` with `Private=false`. Resolve `bothider:api` in `OnAllPluginsLoaded` and call `IBotHiderApi` on the game thread. Resolve it again after the provider reloads.

| Task | API |
| --- | --- |
| Find managed bots | Use `GetManagedSlots()` or `IsManagedBot(slot)`. |
| Read identity | `GetPersonaName(slot)`, `GetBotSteamId(slot)`. |
| Update identity | `SetPersonaName`, `SetBotSteamId`. The SteamID64 must be nonzero and unused. |
| Update avatar | `SetBotAvatar(slot, pngPath)`. Pass `"0"` to clear. |

`SetBotAvatar` returns `true` when the PNG read is queued. [Interface definition](https://github.com/XBribo/CS2-Bot-Hider/blob/main/csharp/BotHiderApi/IBotHiderApi.cs)
