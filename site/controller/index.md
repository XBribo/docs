# BotController

Replay player movement on bots, pause their AI, lock their aim, or set a buy plan.

## Installation {#installation}

1. Install Metamod:Source and either CounterStrikeSharp or SwiftlyS2.
2. Download the Metamod package for your server OS and the provider for your framework from the same [release](https://github.com/XBribo/CS2-Bot-Controller/releases/latest).
3. Merge both `addons/` folders into `game/csgo/`.
4. Restart the server and run `bc_status` in the server console.

## Commands

Player slots range from 0 to 63. Weapon slots range from `slot1` to `slot5`.

| Command | Effect |
| --- | --- |
| `bc_lock aim <slot>` | Lock the bot’s aim. |
| `bc_lock all <slot>` | Pause the bot’s AI. |
| `bc_lock weapon <slot> slot1` | Lock the primary weapon slot. |
| `bc_unlock <kind> <slot>` / `bc_unlock_all <kind>` | Remove a lock from one bot or all bots. |
| `bc_buy <slot> <alias> [alias...]` | Set a per-round buy plan. |
| `bc_buy_skip <slot>` / `bc_unbuy <slot>` | Skip buying or remove the plan. |
| `bc_profile <slot>` | Inspect the bot’s profile and weapon preferences. |

## Plugin integration

Reference the matching `BotControllerApi.dll` with `Private=false`. Both frameworks use the key `botcontroller:api`.

- **CounterStrikeSharp:** Resolve `PluginCapability<IBotControllerApi>` in `OnAllPluginsLoaded`.
- **SwiftlyS2:** Call `TryGetSharedInterface<IBotControllerApi>` in `UseSharedInterface`.

Release the API reference when the provider unloads. [Interface definition](https://github.com/XBribo/CS2-Bot-Controller/blob/main/csharp/BotControllerApi/IBotControllerApi.cs)
