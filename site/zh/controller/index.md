# BotController

BotController 让机器人回放玩家的移动，也能暂停 AI、锁定瞄准和指定购买计划。

## 安装 {#installation}

1. 安装 Metamod:Source，并安装 CounterStrikeSharp 或 SwiftlyS2。
2. 从[发行页](https://github.com/XBribo/CS2-Bot-Controller/releases/latest)下载适用于服务器系统的 Metamod 包，以及同一版本的框架适配包。
3. 将两个包中的 `addons/` 合并到 `game/csgo/`。
4. 重启服务器，在服务器控制台运行 `bc_status`。

## 命令 {#commands}

玩家槽位为 0–63，武器槽为 `slot1` 至 `slot5`。

| 命令 | 作用 |
| --- | --- |
| `bc_lock aim <slot>` | 固定瞄准方向。 |
| `bc_lock all <slot>` | 暂停机器人 AI。 |
| `bc_lock weapon <slot> slot1` | 锁定主武器槽。 |
| `bc_unlock <kind> <slot>` / `bc_unlock_all <kind>` | 解除指定类型的锁。 |
| `bc_buy <slot> <alias> [alias...]` | 指定每回合购买计划。 |
| `bc_buy_skip <slot>` / `bc_unbuy <slot>` | 跳过购买或移除计划。 |
| `bc_profile <slot>` | 查看机器人配置与武器偏好。 |

## 插件接入 {#plugin-integration}

引用同版本的 `BotControllerApi.dll`，项目引用设置 `Private=false`。两个框架使用同一个接口键：`botcontroller:api`。

- **CounterStrikeSharp**：在 `OnAllPluginsLoaded` 获取 `PluginCapability<IBotControllerApi>`。
- **SwiftlyS2**：在 `UseSharedInterface` 调用 `TryGetSharedInterface<IBotControllerApi>`。

提供方卸载时释放接口引用。[源码接口](https://github.com/XBribo/CS2-Bot-Controller/blob/main/csharp/BotControllerApi/IBotControllerApi.cs)
