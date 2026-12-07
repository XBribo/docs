# API 参考

接口使用玩家槽位（0–63）。常见用法见[示例](../examples/)。

## BotController {#botcontroller}

`IBotControllerApi` · 接口键 `botcontroller:api` · CounterStrikeSharp / SwiftlyS2。[获取接口](../controller/#plugin-integration)

| 用途 | 调用 | 返回值 |
| --- | --- | --- |
| 查询瞄准锁 | `IsLocked(slot, LockKind.Aim)` | 是否已锁定。武器槽另用 `GetWeaponLock(slot)`。 |
| 读取录制进度 | `RecordedTickCount(slot)` | 当前保留的录制帧数。 |
| 取最近的片段 | `GetClip(slot, frames)` | 返回片段，不停止录制；没有已完成帧时为 `null`。 |
| 查询回放 | `IsReplaying(slot)` | 该槽位是否正在回放。 |

[录制模式与片段元数据](../controller/recording#recording-api) · [完整接口声明](https://github.com/XBribo/CS2-Bot-Controller/blob/main/csharp/BotControllerApi/IBotControllerApi.cs)

## BotHider {#bothider}

`IBotHiderApi` · 接口键 `bothider:api` · CounterStrikeSharp。在游戏线程调用。[获取接口](../hider/identity#counterstrikesharp-integration)

| 用途 | 调用 | 返回值 |
| --- | --- | --- |
| 枚举受管理的机器人 | `GetManagedSlots()` | 当前槽位数组。断线后槽位可被复用。 |
| 查询应用后的名称 | `GetPersonaName(slot)` | 名称字符串。 |
| 设置名称 | `SetPersonaName(slot, name)` | 是否接受修改。名称以 31 个 UTF-8 字节为限。 |
| 检查头像覆盖 | `HasBotAvatar(slot)` | 当前身份是否已应用头像。 |

[完整接口声明](https://github.com/XBribo/CS2-Bot-Hider/blob/main/csharp/BotHiderApi/IBotHiderApi.cs)

BotVision 的公开用法见[控制台命令](../vision/)和[烟雾查询](../vision/smoke)。
