# 从源码编译

构建脚本在 Windows 上运行。[安装指南](./#getting-started)提供发布包。

## 1. 准备工具 {#tools}

- **共用工具：** 安装 Git 和 PowerShell 7。下文命令都在 `pwsh` 中运行。
- **目标为 Windows：** 安装 Visual Studio 2026，勾选「使用 C++ 的桌面开发」。默认生成器需要 [CMake 4.2 或更高版本](https://cmake.org/cmake/help/latest/generator/Visual%20Studio%2018%202026.html)。
- **目标为 Linux：** 安装 WSL 和 Ubuntu 24.04，在 Ubuntu 中安装 `git`、`cmake` 和 `build-essential`。
- **BotController 和 BotHider：** 在 Windows 上安装 .NET 10 SDK，用于编译 C# 组件。

## 2. 克隆一个仓库 {#clone}

将 `$repo` 设为 `CS2-Bot-Controller`、`CS2-Bot-Hider` 或 `CS2-Bot-Vision`。递归克隆会一并取回 SDK 及其依赖。

```powershell
$repo = "CS2-Bot-Controller"
git clone --recurse-submodules "https://github.com/XBribo/$repo.git"
cd $repo
```

已有仓库用 `git submodule update --init --recursive` 更新依赖。

## 3. 按服务器平台编译 {#build}

| 服务器 | 命令 |
| --- | --- |
| Windows | `.\build.ps1 -Windows` |
| Linux（WSL） | `.\build.ps1 -Linux` |

分发 Linux 版本时，使用 CI 的 Steam Runtime 3（Sniper）SDK 编译。

BotController 和 BotHider 默认同时编译原生和 C# 组件。

- 只编译 C#：`.\build.ps1 -CSharp`。
- 只编译原生包：在平台命令后添加 `-SkipCsharp`。

## 4. 加载并验证 {#verify}

按插件的安装指南准备依赖。按服务器系统选择 `dist/windows/` 或 `dist/linux/`，将其中的 `addons/` 合并到服务器的 `game/csgo/`。

BotController 还需合并框架适配包中的 `addons/`。按服务器框架选择 `dist/CounterStrikeSharp/` 或 `dist/SwiftlyS2/`。

重启服务器，在控制台运行对应的状态命令：

| 插件 | 状态命令 |
| --- | --- |
| [BotController](./controller/) | `bc_status` |
| [BotHider](./hider/) | `bh_status` |
| [BotVision](./vision/) | `bv_status` |
