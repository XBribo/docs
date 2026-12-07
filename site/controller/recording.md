# Recording and replay

Each recorded frame corresponds to one completed player command. Record and replay at the same tickrate.

## Chat commands

| Command | Effect |
| --- | --- |
| `!record route` | Start a recording named `route`. Omit the name to use your SteamID. |
| `!stoprecord` | Stop and save. |
| `!replay` | List available bots. |
| `!replay 1 route` / `!stopreplay 1` | Play or stop the recording on slot 1. |

Wait for the save confirmation before starting replay.

## Recording API

Register the target pawn with `SetReplayPawn`. To replay a clip, call `LoadReplay(slot, clip)` and then `StartReplay(slot)`.

| Call | Behavior |
| --- | --- |
| `StartRecord(slot)` | Record until stopped. |
| `StartRecord(slot, RecordStart.KeepLast(n))` | Keep a rolling window of n frames. Stopping discards the window. |
| `StartRecord(slot, RecordStart.StopAfter(n))` | Stop after n frames and retain the clip. |
| `StartRecord(slot, RecordStart.FromBuffer(n))` | Switch to normal recording, carrying over up to n frames. |
| `GetClip(slot, n)` | Copy up to the last n completed frames without changing modes. Omit n for all frames. Returns `null` when no frame is complete. |
| `ToBuffer(slot, n)` | Return the full normal recording and continue rolling with up to the last n frames. |

## Matching clips

- `SessionId` identifies one recording during one native plugin load. Switching modes preserves it.
- `FirstFrameIndex` is the zero-based session index of the first frame. Use `(SessionId, FirstFrameIndex + i)` to match frames across overlapping clips.
- `ServerTicks[i]` is the server tick captured for frame i. Use it to match game events. A value of `-1` means unavailable.
