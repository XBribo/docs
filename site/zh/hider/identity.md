# 头像与 API

## 更换头像 {#change-an-avatar}

将不超过 **16 KiB** 的 PNG 放入 `game/csgo/addons/avatars/`。在 `bh_status` 找到机器人的玩家槽位。

| 命令 | 作用 |
| --- | --- |
| `bh_setavatar 1 player.png` | 为槽位 1 应用头像。覆盖文件后重新执行。 |
| `bh_setavatar 1 0` | 清除这次覆盖。 |

## 接入 CounterStrikeSharp {#counterstrikesharp-integration}

引用 `BotHiderApi.dll` 并设置 `Private=false`。在 `OnAllPluginsLoaded` 解析 `bothider:api`，在游戏线程调用 `IBotHiderApi`。提供方重新加载后，再次获取接口。

| 任务 | 接口 |
| --- | --- |
| 找到受管理机器人 | `GetManagedSlots()`、`IsManagedBot(slot)`。 |
| 查询身份 | `GetPersonaName(slot)`、`GetBotSteamId(slot)`。 |
| 更新身份 | `SetPersonaName`、`SetBotSteamId`；SteamID64 必须非零且未占用。 |
| 更新头像 | `SetBotAvatar(slot, pngPath)`；传 `"0"` 清除。 |

`SetBotAvatar` 返回 `true` 表示 PNG 已进入读取队列。[完整接口](https://github.com/XBribo/CS2-Bot-Hider/blob/main/csharp/BotHiderApi/IBotHiderApi.cs)
