# API reference

These interfaces use player slots (0–63). See the [examples](../examples/) for common tasks.

## BotController {#botcontroller}

`IBotControllerApi` · Key: `botcontroller:api` · CounterStrikeSharp / SwiftlyS2. [Resolve the interface](../controller/#plugin-integration).

| Task | Call | Result |
| --- | --- | --- |
| Check an aim lock | `IsLocked(slot, LockKind.Aim)` | Whether aim is locked. For weapon slots, use `GetWeaponLock(slot)`. |
| Read recording progress | `RecordedTickCount(slot)` | Number of recorded frames currently retained. |
| Read a recent clip | `GetClip(slot, frames)` | A clip without stopping recording, or `null` if no frame is complete. |
| Check playback | `IsReplaying(slot)` | Whether the slot is replaying. |

[Recording modes and clip metadata](../controller/recording#recording-api) · [Full interface declaration](https://github.com/XBribo/CS2-Bot-Controller/blob/main/csharp/BotControllerApi/IBotControllerApi.cs)

## BotHider {#bothider}

`IBotHiderApi` · Key: `bothider:api` · CounterStrikeSharp. Call on the game thread. [Resolve the interface](../hider/identity#counterstrikesharp-integration).

| Task | Call | Result |
| --- | --- | --- |
| List managed bots | `GetManagedSlots()` | Current slot array. Slots can be reused after disconnect. |
| Read the applied name | `GetPersonaName(slot)` | Persona name string. |
| Set a name | `SetPersonaName(slot, name)` | Whether the change was accepted. Names are limited to 31 UTF-8 bytes. |
| Check the avatar override | `HasBotAvatar(slot)` | Whether the current identity has an avatar override. |

[Full interface declaration](https://github.com/XBribo/CS2-Bot-Hider/blob/main/csharp/BotHiderApi/IBotHiderApi.cs)

For BotVision, see [console commands](../vision/) and [smoke queries](../vision/smoke).
