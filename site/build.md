# Build from source

The build scripts run on Windows. Prebuilt packages are in the [installation guides](./#getting-started).

## 1. Install the tools {#tools}

- **All builds:** Install Git and PowerShell 7. Open `pwsh` for the commands below.
- **Windows target:** Install Visual Studio 2026 with *Desktop development with C++* and [CMake 4.2 or newer](https://cmake.org/cmake/help/latest/generator/Visual%20Studio%2018%202026.html) for the default generator.
- **Linux target:** Install WSL with Ubuntu 24.04. Inside Ubuntu, install `git`, `cmake` and `build-essential`.
- **BotController and BotHider:** Install the .NET 10 SDK on Windows for their C# providers.

## 2. Clone one repository {#clone}

Set `$repo` to `CS2-Bot-Controller`, `CS2-Bot-Hider` or `CS2-Bot-Vision`. The recursive clone includes the SDK and its dependencies.

```powershell
$repo = "CS2-Bot-Controller"
git clone --recurse-submodules "https://github.com/XBribo/$repo.git"
cd $repo
```

Existing checkouts use `git submodule update --init --recursive`.

## 3. Build for the server OS {#build}

| Server | Command |
| --- | --- |
| Windows | `.\build.ps1 -Windows` |
| Linux (WSL) | `.\build.ps1 -Linux` |

For Linux releases, build in the Steam Runtime 3 (Sniper) SDK used by CI.

BotController and BotHider include C# by default.

- Build only C#: `.\build.ps1 -CSharp`.
- Build only the native package: add `-SkipCsharp` to the platform command.

## 4. Load the build {#verify}

Install the dependencies in your plugin’s setup guide. Merge `addons/` from `dist/windows/` or `dist/linux/` into the server’s `game/csgo/`.

For BotController, also merge `addons/` from the provider your server uses: `dist/CounterStrikeSharp/` or `dist/SwiftlyS2/`.

Restart the server and run the status command in its console:

| Plugin | Status command |
| --- | --- |
| [BotController](./controller/) | `bc_status` |
| [BotHider](./hider/) | `bh_status` |
| [BotVision](./vision/) | `bv_status` |
