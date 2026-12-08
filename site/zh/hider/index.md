# BotHider

BotHider 管理机器人的名称、头像、准星和记分板外观。

## 安装 {#installation}

1. 安装 Metamod:Source 和 CounterStrikeSharp。
2. 从[发行页](https://github.com/XBribo/CS2-Bot-Hider/releases/latest)下载对应服务器系统的安装包。
3. 将包中的 `addons/` 合并到 `game/csgo/`。
4. 重启服务器，在服务器控制台运行 `bh_status`。

<span id="build"></span>[从源码编译](../build#build)

## 配置 {#configuration}

编辑 `game/csgo/addons/BotHider/config.json`。

| 键 | 默认值 | 作用 |
| --- | --- | --- |
| `identity_mode` | `"player"` | 显示为玩家；`"bot"` 保留机器人标签。 |
| `fake_ping.enabled` | `true` | 显示模拟延迟，默认范围 20–90 ms。 |
| `commands.require_permissions` | `false` | 玩家执行管理命令时需要管理员权限。 |

默认权限为 `@bothider/admin`。服务器控制台和 RCON 保留权限。

<span id="names-and-scoreboard"></span>

## 命令 {#commands}

在同目录的 `bot_info.json` 中按 Steam 账户 ID 配置身份。每项使用唯一 ID，至少填写 `player_name`。修改后重启，再用 `bh_namesource 1` 让新机器人使用配置名称。

| 命令 | 作用 |
| --- | --- |
| `bh_setname <slot> <name>` | 设置显示名称。含空格的名称用双引号。 |
| `bh_setsid <slot> <SteamID64>` | 更换身份。 |
| `bh_setcrosshair <slot> <code>` | 设置准星；传 `0` 清除。 |
| `bh_setflair <slot> <index>` | 设置记分板装饰；传 `0` 清除。 |
| `bh_identity_mode player` / `bh_identity_mode bot` | 切换身份显示模式。 |
