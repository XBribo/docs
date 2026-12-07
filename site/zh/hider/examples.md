# BotHider 示例

给练习机器人取名、换头像，或在记分板上显示徽章。

[列表](#code) · [身份](#identity) · [头像](#avatar) · [准星](#crosshair) · [徽章](#flair) · [名称来源](#names)

## 获取接口 {#setup}

插件加载后获取 `bothider:api`。在游戏线程调用。`slot` 是玩家槽位。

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
```

名称最长为 31 个 UTF-8 字节。更换身份时，传入尚未使用的非零 SteamID64：

```csharp
api.SetBotSteamId(slot, steamId64);
```

## 更换机器人头像 {#avatar}

将 `practice.png` 放入 `game/csgo/addons/avatars/`。PNG 大小上限为 16 KiB。

```csharp
api.SetBotAvatar(slot, "practice.png");
```

头像异步加载。`HasBotAvatar(slot)` 查询当前是否已应用头像。向 `SetBotAvatar` 传入 `"0"` 可恢复原头像。

## 复制准星 {#crosshair}

```csharp
var code = api.GetCrosshairCode(source);
api.SetCrosshairCode(target, code);
```

`source` 和 `target` 是两个受管机器人的槽位。分享码 `"0"` 清除目标准星。

## 复制记分板徽章 {#flair}

```csharp
var badge = api.GetScoreboardFlair(source);
api.SetScoreboardFlair(target, badge);
```

徽章编号 `0` 表示清除。

## 显示机器人标签 {#mode}

```csharp
api.SetIdentityMode(BotIdentityMode.Bot);
```

这个设置对所有受管机器人生效。`BotIdentityMode.Player` 恢复玩家显示模式。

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
