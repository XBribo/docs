# 从源码编译

构建脚本在 Windows 上运行。[安装指南](./#getting-started)提供发布包。

## 1. 准备工具 {#tools}

- **共用工具：** 安装 Git 和 PowerShell 7。下文命令都在 `pwsh` 中运行。
- **目标为 Windows：** 安装 Visual Studio 2026，勾选「使用 C++ 的桌面开发」。默认生成器需要 [CMake 4.2 或更高版本](https://cmake.org/cmake/help/latest/generator/Visual%20Studio%2018%202026.html)。
- **目标为 Linux：** 安装 WSL 和 Ubuntu 24.04，在 Ubuntu 中安装 `git`、`cmake` 和 `build-essential`。
- **BotController 和 BotHider：** 在 Windows 上安装 .NET 10 SDK，用于编译 C# 组件。BotVision 不需要 .NET。

## 2. 克隆一个仓库 {#clone}

将 `$repo` 设为 `CS2-Bot-Controller`、`CS2-Bot-Hider` 或 `CS2-Bot-Vision`。递归克隆会一并取回 SDK 及其依赖。

```powershell
$repo = "CS2-Bot-Controller"
git clone --recurse-submodules "https://github.com/XBribo/$repo.git"
cd $repo
```

已有仓库用 `git submodule update --init --recursive` 更新依赖。

## 3. 按服务器平台编译 {#build}

为 **Windows 服务器**编译时，三个仓库使用同一条 Release 构建命令：

```powershell
.\build.ps1 -Windows
```

Linux 目标在 WSL 中编译。BotController 和 BotVision 使用 `.\build.ps1 -Linux`。BotHider 使用 `.\build.ps1 -Linux -CSharp`。

WSL 产物依赖该发行版的系统库。要分发 Linux 二进制文件，请按仓库的 CI 流程在 Steam Runtime 3（Sniper）SDK 中编译。

## 4. 加载并验证 {#verify}

先按下表的安装指南准备服务器依赖。按服务器平台选择 `dist/windows/` 或 `dist/linux/`，将其中的 `addons/` 合并到测试服的 `game/csgo/`。

| 安装指南 | 还需复制什么 | 服务器控制台命令 |
| --- | --- | --- |
| [BotController](./controller/) | 在 `dist/CounterStrikeSharp/` 和 `dist/SwiftlyS2/` 中选与服务器框架匹配的一个，再合并其中的 `addons/`。 | `bc_status` |
| [BotHider](./hider/) | 无。按上方命令编译时，平台包已包含 C# 组件。 | `bh_status` |
| [BotVision](./vision/) | 无。平台包只含原生插件及其运行文件。 | `bv_status` |

重启服务器后，用状态命令验证插件。
