# BotVision

BotVision 判断烟雾是否遮挡机器人的视线。插件模式会计入子弹和 HE 在烟雾中打开的空隙。

## 安装 {#installation}

1. 安装 Metamod:Source。
2. 从[发行页](https://github.com/XBribo/CS2-Bot-Vision/releases/latest)下载对应服务器系统的安装包。
3. 将包中的 `addons/` 合并到 `game/csgo/`。
4. 重启服务器，在服务器控制台运行 `bv_status`。

<span id="settings"></span>

## 配置 {#configuration}

编辑 `game/csgo/addons/BotVision/config.json`。控制台设置在重启后失效。

| 键 | 命令 | 作用 |
| --- | --- | --- |
| `smoke.mode` | `bv_smoke_mode [0\|1]` | `0` 使用插件密度判断；`1` 使用游戏原生判断。 |
| `smoke.density_threshold` | `bv_density_threshold [value]` | 模式 0 中，值越低，越薄的烟也会挡住视线。 |
| `bullet_holes.enabled` | `bv_bullet_holes [0\|1]` | 是否考虑弹道形成的空隙。 |
| `commands.server_only` | 仅配置文件 | 只允许服务器控制台或 RCON 修改设置。 |

<span id="per-slot-controls"></span>

## 命令 {#commands}

- `bv_bot_density [slot [value]]` 查询或设置单个机器人的阈值。传 `-1` 恢复全局阈值。
- `bv_reveal add <slot>` 让机器人隔烟看见指定玩家。`remove <slot>` 撤销，`list` 查看，`clear` 清空。

## 烟雾回归测试 {#tests}

在 BotVision 仓库根目录运行：

```sh
cmake -S . -B build -DBOT_VISION_BUILD_TESTS=ON
cmake --build build --config Release --target smoke_he_tests
ctest --test-dir build -C Release --output-on-failure
```
