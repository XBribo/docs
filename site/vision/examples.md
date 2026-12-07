# BotVision Example

Check visibility through smoke after a grenade detonates.

## Listen for a smoke grenade {#setup}

Register a handler for `EventSmokegrenadeDetonate` in your CounterStrikeSharp plugin’s `Load` method.

```csharp
RegisterEventHandler<EventSmokegrenadeDetonate>(OnSmoke);
```

## Probe the smoke {#code}

Capture the coordinates on detonation. Run the query two seconds later.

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

The server console prints `blocked`, `density`, `raw` and `threshold`. `blocked=1` means the smoke blocks this line.

<span id="verify"></span>

<span id="compare-smoke-readings"></span>[Compare smoke readings](./smoke#compare-smoke-readings).
