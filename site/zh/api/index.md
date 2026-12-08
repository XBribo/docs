# API 参考

`slot` 是玩家槽位（0–63），在 CounterStrikeSharp 中对应 `CCSPlayerController.Slot`。CounterStrikeSharp 的 `Get()` 在接口未注册时抛出 `KeyNotFoundException`。

## BotController {#botcontroller}

`IBotControllerApi` · 接口键 `botcontroller:api` · CounterStrikeSharp / SwiftlyS2。[获取接口](../controller/#plugin-integration)

| 用途 | 调用 | 返回值 |
| --- | --- | --- |
| 查询瞄准锁 | `IsLocked(slot, LockKind.Aim)` | 是否已锁定。武器槽另用 `GetWeaponLock(slot)`。 |
| 读取录制进度 | `RecordedTickCount(slot)` | 当前保留的录制帧数。 |
| 取最近的片段 | `GetClip(slot, frames)` | 已完成帧的快照；为空时返回 `null`。 |
| 查询回放 | `IsReplaying(slot)` | 该槽位是否正在回放。 |
| 查询购买计划 | `BuyPlanItemCount(slot)` | 返回物品数。`0` 表示跳过购买或计划为空，`-1` 表示无计划。 |
| 注入按键 | `InjectUsercmd` | 使用 `IN_*` 掩码。时长为 `0` 时只作用一条指令。成功返回正数令牌，失败返回 `-1`。 |
| 移动或屏蔽输入 | `StartUsercmdMovement`、`StartUsercmdSuppression` | 均返回取消令牌。移动量限制在 `[-1, 1]`。 |

[录制模式与片段元数据](../controller/recording#recording-api) · [完整接口声明](https://github.com/XBribo/CS2-Bot-Controller/blob/main/csharp/BotControllerApi/IBotControllerApi.cs)

## BotHider {#bothider}

`IBotHiderApi` · `bothider:api` · CounterStrikeSharp

[接入](../hider/identity#counterstrikesharp-integration) · [身份更新](../hider/identity#updates) · [示例](../hider/examples) · [接口声明](https://github.com/XBribo/CS2-Bot-Hider/blob/main/csharp/BotHiderApi/IBotHiderApi.cs)

BotVision 的公开用法见[控制台命令](../vision/)和[烟雾查询](../vision/smoke)。
