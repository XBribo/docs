# 头像与 API

## 更换头像 {#change-an-avatar}

将不超过 **16 KiB** 的 PNG 放入 `game/csgo/addons/avatars/`。在 `bh_status` 找到机器人的玩家槽位。

| 命令 | 作用 |
| --- | --- |
| `bh_setavatar 1 player.png` | 为槽位 1 应用头像。覆盖文件后重新执行。 |
| `bh_setavatar 1 0` | 清除这次覆盖。 |

## 接入 CounterStrikeSharp {#counterstrikesharp-integration}

将 `HintPath` 指向 `addons/counterstrikesharp/shared/BotHiderApi/BotHiderApi.dll`，`Private` 设为 `false`。`BotHiderImpl` 重新加载后[重新获取接口](./examples#setup)。

## 身份更新 {#updates}

设置方法返回是否接受修改。记分板刷新时显示结果。

| 字段 | 行为 |
| --- | --- |
| 槽位 | `IsManagedBot(slot)` 判断归属。`IsBot` 也包括未受管的机器人。断线后槽位可复用。 |
| 名称 | `SetPersonaName` 接受非空名称，最多保留 31 个 UTF-8 字节。 |
| SteamID64 | `SetBotSteamId` 将当前 ID 更换为未占用的非零 ID。 |
| 头像 | 传入 PNG 时，`SetBotAvatar` 返回 `true` 表示读取已排队，每个槽位限一个请求。图片有效且槽位仍属于同一机器人时才替换头像。`HasBotAvatar` 查询当前 SteamID64 是否已应用头像。 |
| 显示模式 | `Player` 依赖换图钩子，钩子不可用时使用 `Bot`。 |
