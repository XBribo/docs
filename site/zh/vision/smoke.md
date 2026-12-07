# 烟雾查询

用 `bv_test_los` 检查一条视线上有多少烟，以及它是否达到遮挡阈值。

## 读取结果 {#read-a-query}

```text
bv_test_los [fromX fromY fromZ] x y z [he]
```

存活玩家可以省略起点，从自己的视点测量。

| 字段 | 含义 |
| --- | --- |
| `raw` | 沿线各烟雾采样格的密度总和。 |
| `blocked` | 默认查询中，扣除 HE 和弹道影响后的密度大于零且达到全局阈值。 |
| `he_only` | 追加 `he` 后的原生采样值，计入 HE，不计弹孔。 |
| `removed` | `raw - he_only`，即 HE 移除的密度。 |

## 采样边界 {#sampling-limits}

模式 0 沿游戏路径按 20 单位烟雾格采样；模式 1 交给游戏处理。

HE 爆炸时，烟雾生成需超过 0.4 秒，且爆点到至少一个初始烟源的路径无遮挡、距离小于 256 单位。入选烟雾中，只有距爆点小于 250 单位的采样受影响。最多依次应用五次 HE，每次影响持续五秒。

## 用相同端点对比烟雾读数 {#compare-smoke-readings}

在烟雾两侧各选一个坐标。HE 爆炸前后各查询一次同一条线段：

```text
bv_test_los fromX fromY fromZ x y z he
```

比较两次的 `removed` 读数。
