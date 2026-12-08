# BotHider 示例

给练习机器人取名、换头像，或在记分板上显示徽章。

[列表](#code) · [身份](#identity) · [头像](#avatar) · [准星](#crosshair) · [徽章](#flair) · [名称来源](#names)

## 获取接口 {#setup}

在游戏线程的 `OnAllPluginsLoaded` 中获取接口。引入 `BotHiderApi` 和 `CounterStrikeSharp.API.Core.Capabilities`。

```csharp
var api = new PluginCapability<IBotHiderApi>("bothider:api").Get();
if (api is null) return;
```

## 列出受管机器人 {#code}

```csharp
foreach (int slot in api.GetManagedSlots())
    Console.WriteLine($"{slot}: {api.GetPersonaName(slot)}");
```

## 读取记分板身份 {#identity}

```csharp
if (api.IsManagedBot(slot))
    Console.WriteLine($"{api.GetBotSteamId(slot)}: {api.GetPing(slot)} ms");
```

## 设置名称或 SteamID {#rename}

```csharp
api.SetPersonaName(slot, "Practice Bot");
api.SetBotSteamId(slot, steamId64);
```

## 更换机器人头像 {#avatar}

传入[头像目录](./identity#change-an-avatar)中的 PNG 文件名或完整路径。

```csharp
api.SetBotAvatar(slot, "practice.png");
```

传入 `"0"` 清除头像。

## 复制准星 {#crosshair}

```csharp
var code = api.GetCrosshairCode(source);
api.SetCrosshairCode(target, code);
```

`source` 和 `target` 是两个受管机器人的槽位。空字符串或 `"0"` 清除目标准星。

## 复制记分板徽章 {#flair}

```csharp
var badge = api.GetScoreboardFlair(source);
api.SetScoreboardFlair(target, badge);
```

徽章编号范围为 0–65535。`0` 清除徽章。

## 显示机器人标签 {#mode}

```csharp
api.SetIdentityMode(BotIdentityMode.Bot);
```

所有受管机器人都会显示机器人标签。用 `BotIdentityMode.Player` 切回玩家显示。

## 使用配置中的名称 {#names}

```csharp
api.SetNameSource(useBotInfo: true);
```

新加入的机器人从 `bot_info.json` 取名。传入 `false` 改用游戏档案中的名称。

## 列出未解析的挂钩 {#diagnostics}

```csharp
foreach (var hook in api.GetSignatures())
    if (hook.Addr == 0) Console.WriteLine(hook.Name);
```

<span id="verify"></span>

<span id="replace-an-avatar"></span>[替换头像](./identity#change-an-avatar)。
