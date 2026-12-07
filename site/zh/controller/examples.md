# BotController 示例

可以读取机器人档案、控制移动，也可以让机器人回放一条路线。

[档案](#profile) · [锁定](#locks) · [购买](#buy) · [输入](#input) · [录制](#recording) · [回放](#replay) · [语音](#voice)

## 获取接口 {#setup}

插件加载后获取 `botcontroller:api`。在游戏线程调用。`slot` 是玩家槽位。

```csharp
var api = new PluginCapability<IBotControllerApi>("botcontroller:api").Get();
if (api is null) return;
```

<span id="code"></span>

## 读取机器人档案 {#profile}

```csharp
if (api.GetBotProfile(slot, out var profile))
{
    api.GetBotProfileName(slot, out var name);
    Console.WriteLine($"{name}: skill={profile.Skill:F2}, reaction={profile.ReactionTime:F2}s");
}
```

档案名称和记分板昵称可以不同。反应时间以秒为单位。

## 调整技能值 {#skill}

```csharp
api.SetBotProfile(slot, new BotProfilePatch
{
    Fields = BotProfileFields.Skill,
    Skill = 0.8f
});
```

技能值范围是 0 到 1。

## 固定瞄准方向 {#locks}

```csharp
api.Lock(slot, LockKind.Aim);
```

`Unlock(slot, LockKind.Aim)` 解除瞄准锁。`LockKind.All` 暂停机器人 AI。

## 每回合购买闪光弹 {#buy}

```csharp
api.SetBuyPlan(slot, "flashbang");
```

`ClearBuyPlan(slot)` 恢复默认购买行为。`SetRoundBuyPlan` 只设置本回合的计划。

## 切换武器 {#weapon}

`defIndex` 是机器人所持武器的物品定义编号。

```csharp
if (api.BotActiveWeaponDef(slot) != defIndex)
    api.SwitchBotWeapon(slot, defIndex);
```

## 跳跃与前进 {#input}

```csharp
api.InjectUsercmd(slot, (ulong)PlayerButtons.Jump);
```

跳跃持续一条玩家指令。用移动令牌停止行走。

```csharp
var token = api.StartUsercmdMovement(slot, forwardMove: 1, leftMove: 0);
```

```csharp
api.CancelUsercmdMovement(slot, token);
```

## 读取最近 64 帧 {#recording}

```csharp
var clip = api.GetClip(slot, 64);
```

`GetClip` 复制已完成的帧，录制继续进行。用[片段元数据](./recording#matching-clips)识别两次读取中重叠的帧。

## 保留高光开始前的画面 {#buffer}

事件发生前，先保留最近 64 帧：

```csharp
api.StartRecord(slot, RecordStart.KeepLast(64));
```

事件开始时，将缓存中的帧带入录制：

```csharp
api.StartRecord(slot, RecordStart.FromBuffer(64));
```

事件结束时，取出完整片段并继续滚动缓存：

```csharp
var highlight = api.ToBuffer(slot, 64);
```

## 让机器人回放片段 {#replay}

```csharp
if (bot.PlayerPawn.Value is { } pawn && api.SetReplayPawn(bot.Slot, pawn.Handle)
    && api.LoadReplay(bot.Slot, clip))
    api.StartReplay(bot.Slot);
```

`ReplayCursor` 读取当前帧序号。`StopReplay` 停止回放。

## 检查语音输出 {#voice}

```csharp
bool ready = api.GetVoiceStatus() == 0;
```

语音输出就绪后，`SendVoiceFrame` 可向指定接收者发送一帧 Opus 音频。

<span id="verify"></span>

<span id="replay-a-route"></span>[回放路线](./recording#chat-commands)。
