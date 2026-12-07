# BotVision 示例

烟雾弹起爆后，查询穿过烟雾的视线。

## 监听烟雾弹起爆 {#setup}

在 CounterStrikeSharp 插件的 `Load` 方法中注册起爆事件。

```csharp
RegisterEventHandler<EventSmokegrenadeDetonate>(OnSmoke);
```

## 查询烟雾密度 {#code}

起爆时读取坐标，两秒后执行查询。

```csharp
HookResult OnSmoke(EventSmokegrenadeDetonate smoke, GameEventInfo info)
{
    var x = smoke.X;
    var y = smoke.Y;
    var z = smoke.Z + 32;
    var query = FormattableString.Invariant(
        $"bv_test_los {x - 128} {y} {z} {x + 128} {y} {z}");

    AddTimer(2f, () => Server.ExecuteCommand(query), TimerFlags.STOP_ON_MAPCHANGE);
    return HookResult.Continue;
}
```

结果显示在服务器控制台，包括 `blocked`、`density`、`raw` 和 `threshold`。`blocked=1` 表示烟雾挡住了这条线。

<span id="verify"></span>

<span id="compare-smoke-readings"></span>[对比烟雾读数](./smoke#compare-smoke-readings)。
