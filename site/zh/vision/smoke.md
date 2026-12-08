# 烟雾查询

用 `bv_test_los` 检查一条视线上有多少烟，以及它是否达到遮挡阈值。

## 读取结果 {#read-a-query}

```text
bv_test_los [fromX fromY fromZ] x y z [he]
```

存活玩家可以省略起点，从自己的视点测量。

| 字段 | 含义 |
| --- | --- |
| `raw` | 沿线采样格和重叠烟雾的密度总和，可大于 1。 |
| `blocked` | 默认查询中，扣除 HE 和弹道影响后的密度大于零且达到全局阈值。 |
| `he_only` | 追加 `he` 后的原生采样值，计入 HE，不计弹孔。 |
| `removed` | `raw - he_only`，即 HE 移除的密度。 |

## 采样边界 {#sampling-limits}

模式 0 沿游戏路径按 20 单位烟雾格采样，权重随烟雾年龄变化；模式 1 交给游戏处理。

- **烟雾筛选：** 爆炸时烟雾已生成超过 0.4 秒。爆点到至少一个[初始烟源](https://github.com/XBribo/CS2-Bot-Vision/blob/main/src/features/smoke/SmokeSources.h)的距离小于 256 单位，且路径无遮挡。
- **作用半径：** HE 影响距爆点小于 250 单位的采样点。
- **叠加：** 最多依次应用五个 [HE 效果](https://github.com/XBribo/CS2-Bot-Vision/blob/main/src/features/smoke/SmokeEffects.cpp)。每个持续五秒，并可改变下一次的采样位置。

## 用相同端点对比烟雾读数 {#compare-smoke-readings}

在烟雾两侧各选一个坐标。HE 爆炸前后各查询一次同一条线段：

```text
bv_test_los fromX fromY fromZ x y z he
```

比较两次的 `removed` 读数。

## 测量几何缓存 {#geometry-cache}

`he` 查询绕过共享几何缓存。在同一场景分别设置 `bv_geometry_cache 0` 和 `bv_geometry_cache 1`，比较游戏每 tick 的耗时。
