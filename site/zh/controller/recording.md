# 录制与回放

每个录制帧对应一条已完成的玩家指令。录制和回放使用相同 tickrate。

## 在聊天中录制 {#chat-commands}

| 命令 | 作用 |
| --- | --- |
| `!record route` | 开始录制名为 `route` 的路线。省略名称时使用自己的 SteamID。 |
| `!stoprecord` | 停止并保存。 |
| `!replay` | 列出可选机器人。 |
| `!replay 1 route` / `!stopreplay 1` | 在槽位 1 回放或停止。 |

看到保存成功后再开始回放。

## 使用录制 API {#recording-api}

| 调用 | 行为 |
| --- | --- |
| `StartRecord(slot)` | 普通录制，直到主动停止。 |
| `StartRecord(slot, RecordStart.KeepLast(n))` | 滚动保留最近 n 帧，停止后丢弃窗口。 |
| `StartRecord(slot, RecordStart.StopAfter(n))` | 录满 n 帧后自动停止，保留片段。 |
| `StartRecord(slot, RecordStart.FromBuffer(n))` | 滚动转普通，带入最近最多 n 帧。 |
| `GetClip(slot, n)` | 取最近 `n` 个已完成帧的快照。省略 `n` 取全部；录像为空时返回 `null`。 |
| `ToBuffer(slot, n)` | 返回完整普通录像，并以最近最多 n 帧继续滚动录制。 |

## 对齐片段 {#matching-clips}

`GetClip` 和 `ToBuffer` 返回的 `clip.Metadata` 包含以下字段：

- `SessionId`：标识一次录制，模式切换不变。只在同一次原生插件加载期间有效。
- `FirstFrameIndex`：片段首帧在会话内的零基序号。用 `(SessionId, FirstFrameIndex + i)` 识别重叠帧。
- `ServerTicks[i]`：第 i 帧的服务器 tick，用于对齐游戏事件。`-1` 表示未知。

## 回放 {#playback}

用 `SetReplayPawn` 注册目标，用 `LoadReplay` 加载片段，再调用 `StartReplay`。回放会清除已注入的输入，并在结束前屏蔽新的输入注入。
