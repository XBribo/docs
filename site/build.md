# Build from source

The build scripts run on Windows. Prebuilt packages are in the [installation guides](./#getting-started).

## 1. Install the tools {#tools}

- **All builds:** Install Git and PowerShell 7. Open `pwsh` for the commands below.
- **Windows target:** Install Visual Studio 2026 with *Desktop development with C++* and [CMake 4.2 or newer](https://cmake.org/cmake/help/latest/generator/Visual%20Studio%2018%202026.html) for the default generator.
- **Linux target:** Install WSL with Ubuntu 24.04. Inside Ubuntu, install `git`, `cmake` and `build-essential`.
- **BotController and BotHider:** Install the .NET 10 SDK on Windows for their C# providers. BotVision has no managed build.

## 2. Clone one repository {#clone}

Set `$repo` to `CS2-Bot-Controller`, `CS2-Bot-Hider` or `CS2-Bot-Vision`. The recursive clone includes the SDK and its dependencies.

```powershell
$repo = "CS2-Bot-Controller"
git clone --recurse-submodules "https://github.com/XBribo/$repo.git"
cd $repo
```

Existing checkouts use `git submodule update --init --recursive`.

## 3. Build for the server OS {#build}

For a **Windows server**, all three repositories use the same Release build command:

```powershell
.\build.ps1 -Windows
```

Linux builds run in WSL. BotController and BotVision use `.\build.ps1 -Linux`. BotHider uses `.\build.ps1 -Linux -CSharp`.

A WSL build targets the libraries in your distribution. For a redistributable Linux binary, follow the repository’s CI build in the Steam Runtime 3 (Sniper) SDK.

## 4. Load the build {#verify}

Install the server dependencies from the linked setup guide first. Pick `dist/windows/` or `dist/linux/` for the server OS. Merge its `addons/` into `game/csgo/` on the test server.

| Setup guide | What else to copy | Server console check |
| --- | --- | --- |
| [BotController](./controller/) | Merge `addons/` from **one** matching provider: `dist/CounterStrikeSharp/` or `dist/SwiftlyS2/`. | `bc_status` |
| [BotHider](./hider/) | Nothing else. The commands above include the provider in the platform package. | `bh_status` |
| [BotVision](./vision/) | Nothing else. The platform package is native only. | `bv_status` |

Restart the server and run its status command.
