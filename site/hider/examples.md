# BotHider Example

Give a practice bot a name, an avatar and a scoreboard badge.

[Roster](#code) · [Identity](#identity) · [Avatar](#avatar) · [Crosshair](#crosshair) · [Flair](#flair) · [Name source](#names)

## Get the API {#setup}

In `OnAllPluginsLoaded`, get the API on the game thread. Import `BotHiderApi` and `CounterStrikeSharp.API.Core.Capabilities`.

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
api.SetBotSteamId(slot, steamId64);
```

## Give a bot an avatar {#avatar}

Use a PNG from the [avatar directory](./identity#change-an-avatar) or pass its full path.

```csharp
api.SetBotAvatar(slot, "practice.png");
```

Pass `"0"` to clear the avatar.

## Copy a crosshair {#crosshair}

```csharp
var code = api.GetCrosshairCode(source);
api.SetCrosshairCode(target, code);
```

`source` and `target` are managed bot slots. An empty code or `"0"` clears the crosshair.

## Copy a scoreboard badge {#flair}

```csharp
var badge = api.GetScoreboardFlair(source);
api.SetScoreboardFlair(target, badge);
```

Badge indices range from 0 to 65535. `0` clears the badge.

## Show the bot tag {#mode}

```csharp
api.SetIdentityMode(BotIdentityMode.Bot);
```

This shows the bot tag for all managed bots. Use `BotIdentityMode.Player` for player display.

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
