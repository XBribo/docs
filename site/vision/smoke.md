# Smoke queries

Use `bv_test_los` to measure smoke along a line and check whether it reaches the blocking threshold.

## Read a query

```text
bv_test_los [fromX fromY fromZ] x y z [he]
```

Living players can omit the start point to measure from their viewpoint.

| Field | Meaning |
| --- | --- |
| `raw` | Density summed across cells and overlapping clouds; it can exceed 1. |
| `blocked` | In a default query, density after HE and bullet effects is positive and reaches the global threshold. |
| `he_only` | With the `he` argument, this is the native sample with HE effects but no bullet holes. |
| `removed` | Density removed by HE: `raw - he_only`. |

## Sampling limits

Mode 0 samples 20-unit cells along the engine’s path, weighted by each cloud’s age. Mode 1 uses the game’s own check.

- **Cloud selection:** At detonation, the cloud is over 0.4 seconds old. The blast has a clear trace to an [initial smoke source](https://github.com/XBribo/CS2-Bot-Vision/blob/main/src/features/smoke/SmokeSources.h) less than 256 units away.
- **Radius:** HE affects samples less than 250 units from the blast.
- **Stacking:** Up to five [HE effects](https://github.com/XBribo/CS2-Bot-Vision/blob/main/src/features/smoke/SmokeEffects.cpp) apply in order. Each lasts five seconds and can shift the next sample position.

## Compare smoke readings {#compare-smoke-readings}

Choose two map points on opposite sides of the smoke. Query the same line before and after the HE detonates:

```text
bv_test_los fromX fromY fromZ x y z he
```

Compare the two `removed` readings.

## Measure the geometry cache {#geometry-cache}

The `he` probe bypasses the shared geometry cache. Compare gameplay tick times in the same scene with `bv_geometry_cache 0` and `bv_geometry_cache 1`.
