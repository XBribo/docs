# BotController Example

Read a bot’s profile, control its movement or replay a recorded route.

[Profile](#profile) · [Locks](#locks) · [Purchases](#buy) · [Input](#input) · [Recording](#recording) · [Replay](#replay) · [Voice](#voice)

## Get the API {#setup}

In `OnAllPluginsLoaded`, get the API on the game thread. Import `BotControllerApi` and `CounterStrikeSharp.API.Core.Capabilities`.

```csharp
var api = new PluginCapability<IBotControllerApi>("botcontroller:api").Get();
if (api is null) return;
```

<span id="code"></span>

## Read a bot’s profile {#profile}

```csharp
if (api.GetBotProfile(slot, out var profile))
{
    api.GetBotProfileName(slot, out var name);
    Console.WriteLine($"{name}: skill={profile.Skill:F2}, reaction={profile.ReactionTime:F2}s");
}
```

`ReactionTime` is in seconds.

## Change skill {#skill}

```csharp
api.SetBotProfile(slot, new BotProfilePatch
{
    Fields = BotProfileFields.Skill,
    Skill = 0.8f
});
```

Skill ranges from 0 to 1.

## Hold a bot’s aim {#locks}

```csharp
api.Lock(slot, LockKind.Aim);
```

`Unlock(slot, LockKind.Aim)` releases the aim lock. `LockKind.All` pauses the bot’s AI. Use `LockTarget.Slot1` through `LockTarget.Slot5` to lock a weapon slot.

## Buy a flashbang each round {#buy}

```csharp
api.SetBuyPlan(slot, "flashbang");
```

`SetRoundBuyPlan` applies to one round. `ClearBuyPlan(slot)` restores normal buying.

## Switch weapons {#weapon}

`defIndex` is the item definition index of a weapon the bot carries.

```csharp
if (api.BotActiveWeaponDef(slot) != defIndex)
    api.SwitchBotWeapon(slot, defIndex);
```

## Jump or walk forward {#input}

```csharp
api.InjectUsercmd(slot, (ulong)PlayerButtons.Jump);
```

Keep the token to stop the movement later:

```csharp
var token = api.StartUsercmdMovement(slot, forwardMove: 1, leftMove: 0);
```

```csharp
api.CancelUsercmdMovement(slot, token);
```

## Read the last 64 frames {#recording}

```csharp
var clip = api.GetClip(slot, 64);
```

`GetClip` copies completed frames while recording continues. [Clip metadata](./recording#matching-clips) identifies frames shared by two clips.

## Keep the lead-in to a highlight {#buffer}

Start a rolling buffer before the event:

```csharp
api.StartRecord(slot, RecordStart.KeepLast(64));
```

At the start of the event, carry those frames into the recording:

```csharp
api.StartRecord(slot, RecordStart.FromBuffer(64));
```

At the end, take the whole clip and resume buffering:

```csharp
var highlight = api.ToBuffer(slot, 64);
```

## Replay a clip on a bot {#replay}

```csharp
if (bot.PlayerPawn.Value is { } pawn && api.SetReplayPawn(bot.Slot, pawn.Handle)
    && api.LoadReplay(bot.Slot, clip))
    api.StartReplay(bot.Slot);
```

`ReplayCursor` reads the current frame. `StopReplay` ends playback.

## Check voice output {#voice}

```csharp
bool ready = api.GetVoiceStatus() == 0;
```

When ready, `SendVoiceFrame` sends an encoded Opus frame to one recipient.

<span id="verify"></span>

<span id="replay-a-route"></span>[Replay a route](./recording#chat-commands).
