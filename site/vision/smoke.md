# Smoke queries

Use `bv_test_los` to measure smoke along a line and check whether it reaches the blocking threshold.

## Read a query

```text
bv_test_los [fromX fromY fromZ] x y z [he]
```

Living players can omit the start point to measure from their viewpoint.

| Field | Meaning |
| --- | --- |
| `raw` | Sum of densities from all smoke cells along the line. |
| `blocked` | In a default query, density after HE and bullet effects is positive and reaches the global threshold. |
| `he_only` | With the `he` argument, this is the native sample with HE effects but no bullet holes. |
| `removed` | Density removed by HE: `raw - he_only`. |

## Sampling limits

Mode 0 follows the engine’s path through 20-unit smoke cells. Mode 1 uses the game’s own check.

For HE to affect a smoke cloud, the cloud must be over 0.4 seconds old, with a clear trace from the blast to an initial smoke source less than 256 units away. Only samples within 250 units of the blast are affected. Up to five HE effects apply in sequence, each lasting five seconds.

## Compare smoke readings {#compare-smoke-readings}

Choose two map points on opposite sides of the smoke. Query the same line before and after the HE detonates:

```text
bv_test_los fromX fromY fromZ x y z he
```

Compare the two `removed` readings.
