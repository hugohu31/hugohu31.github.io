---
title: DPDK 学习提纲
description: 用户态高速数据包处理框架的关键机制。
---

# DPDK 学习提纲

DPDK 是一组用于高速数据包处理的用户态库和驱动框架。

## 核心概念

- Poll Mode Driver（PMD）
- Hugepage 与内存池
- `rte_mbuf` 与数据包缓冲区
- 多队列网卡与 RSS
- NUMA 感知的内存分配
- lcore、无锁 ring 与批处理
- 用户态驱动与设备绑定

## 与 RDMA 的区别

DPDK 主要提供高速收发数据包的用户态框架；RDMA 提供远程内存访问和 verbs 工作请求语义。两者解决的问题有交集，但并不是互相替代的技术。

## 实验路径

1. 运行官方 `l2fwd` 示例。
2. 观察端口、队列和 lcore 绑定。
3. 理解 mbuf、mempool 与 burst API。
4. 研究 NUMA 与缓存局部性。
5. 设计简单转发程序并测量吞吐和延迟。
