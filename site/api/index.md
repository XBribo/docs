# API reference

`slot` is a player slot (0–63), `CCSPlayerController.Slot` in CounterStrikeSharp. In CounterStrikeSharp, `Get()` throws `KeyNotFoundException` for an unregistered capability.

## BotController {#botcontroller}

`IBotControllerApi` · Key: `botcontroller:api` · CounterStrikeSharp / SwiftlyS2. [Resolve the interface](../controller/#plugin-integration).

| Task | Call | Result |
| --- | --- | --- |
| Check an aim lock | `IsLocked(slot, LockKind.Aim)` | Whether aim is locked. For weapon slots, use `GetWeaponLock(slot)`. |
| Read recording progress | `RecordedTickCount(slot)` | Number of recorded frames currently retained. |
| Read a recent clip | `GetClip(slot, frames)` | A snapshot of completed frames, or `null` if empty. |
| Check playback | `IsReplaying(slot)` | Whether the slot is replaying. |
| Read a buy plan | `BuyPlanItemCount(slot)` | Item count; `0` for a skipped or empty plan, `-1` for no plan. |
| Inject buttons | `InjectUsercmd` | Takes an `IN_*` mask. Duration `0` lasts one command. Returns a positive token or `-1` on failure. |
| Start movement or suppress input | `StartUsercmdMovement`, `StartUsercmdSuppression` | Both return cancellation tokens. Movement is clamped to `[-1, 1]`. |

[Recording modes and clip metadata](../controller/recording#recording-api) · [Full interface declaration](https://github.com/XBribo/CS2-Bot-Controller/blob/main/csharp/BotControllerApi/IBotControllerApi.cs)

## BotHider {#bothider}

`IBotHiderApi` · `bothider:api` · CounterStrikeSharp

[Integration](../hider/identity#counterstrikesharp-integration) · [Identity updates](../hider/identity#updates) · [Examples](../hider/examples) · [Interface declaration](https://github.com/XBribo/CS2-Bot-Hider/blob/main/csharp/BotHiderApi/IBotHiderApi.cs)

For BotVision, see [console commands](../vision/) and [smoke queries](../vision/smoke).
