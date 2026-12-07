# BotHider Example

Give a practice bot a name, an avatar and a scoreboard badge.

[Roster](#code) · [Identity](#identity) · [Avatar](#avatar) · [Crosshair](#crosshair) · [Flair](#flair) · [Name source](#names)

## Get the API {#setup}

Resolve `bothider:api` after plugins load. Use the game thread. `slot` is the bot’s player slot.

```csharp
var api = new PluginCapability<IBotHiderApi>("bothider:api").Get();
if (api is null) return;
```

## List managed bots {#code}

```csharp
foreach (int slot in api.GetManagedSlots())
    Console.WriteLine($"{slot}: {api.GetPersonaName(slot)}");
```

## Read a scoreboard identity {#identity}

```csharp
if (api.IsManagedBot(slot))
    Console.WriteLine($"{api.GetBotSteamId(slot)}: {api.GetPing(slot)} ms");
```

## Assign a name or SteamID {#rename}

```csharp
api.SetPersonaName(slot, "Practice Bot");
```

Names use up to 31 UTF-8 bytes. To assign a different identity, pass an unused, nonzero SteamID64:

```csharp
api.SetBotSteamId(slot, steamId64);
```

## Give a bot an avatar {#avatar}

Place `practice.png` in `game/csgo/addons/avatars/`. The PNG can be up to 16 KiB.

```csharp
api.SetBotAvatar(slot, "practice.png");
```

The image loads asynchronously. `HasBotAvatar(slot)` reports the current override. Pass `"0"` to `SetBotAvatar` to clear it.

## Copy a crosshair {#crosshair}

```csharp
var code = api.GetCrosshairCode(source);
api.SetCrosshairCode(target, code);
```

`source` and `target` are managed bot slots. Use `"0"` to clear the crosshair.

## Copy a scoreboard badge {#flair}

```csharp
var badge = api.GetScoreboardFlair(source);
api.SetScoreboardFlair(target, badge);
```

Badge index `0` clears the badge.

## Show the bot tag {#mode}

```csharp
api.SetIdentityMode(BotIdentityMode.Bot);
```

This applies to all managed bots. `BotIdentityMode.Player` switches them back to player display.

## Use configured names {#names}

```csharp
api.SetNameSource(useBotInfo: true);
```

New bots take their names from `bot_info.json`. Pass `false` to use the game’s bot profiles instead.

## List unresolved hooks {#diagnostics}

```csharp
foreach (var hook in api.GetSignatures())
    if (hook.Addr == 0) Console.WriteLine(hook.Name);
```

<span id="verify"></span>

<span id="replace-an-avatar"></span>[Replace an avatar](./identity#change-an-avatar).
