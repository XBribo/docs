# Avatars and API

## Change an avatar

Put a PNG of up to **16 KiB** in `game/csgo/addons/avatars/`. Find the bot’s player slot with `bh_status`.

| Command | Effect |
| --- | --- |
| `bh_setavatar 1 player.png` | Apply the avatar to slot 1. Run again after replacing the file. |
| `bh_setavatar 1 0` | Clear the override. |

## CounterStrikeSharp integration

Set `HintPath` to `addons/counterstrikesharp/shared/BotHiderApi/BotHiderApi.dll` and `Private` to `false`. [Get the API](./examples#setup) again when `BotHiderImpl` reloads.

## Identity updates {#updates}

Setters report acceptance. Scoreboard changes appear on refresh.

| Field | Behavior |
| --- | --- |
| Slot | `IsManagedBot(slot)` checks ownership. `IsBot` includes unmanaged bots. Slots can be reused after disconnect. |
| Name | `SetPersonaName` accepts a nonempty name and trims it to 31 UTF-8 bytes. |
| SteamID64 | `SetBotSteamId` replaces the current ID with an unused, nonzero ID. |
| Avatar | For PNGs, `SetBotAvatar` returns `true` when queued (one read per slot). A valid PNG replaces the avatar if the slot still belongs to the same bot. `HasBotAvatar` checks the current SteamID64. |
| Display mode | `Player` uses the change-level hook; `Bot` is the fallback. |
