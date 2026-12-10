---
slug: cuda-kernel-basics
title: CUDA 编程模型与线程调度入门
authors: [site]
tags: [CUDA, GPU]
description: 从 grid、block、warp 到内存层次，快速建立 CUDA 编程的整体心智模型。
---

<!-- truncate -->

CUDA 的性能来自大规模并行，但想写出高效的 kernel，需要先理解它的执行模型和内存层次。

## 执行模型

- **grid**：一次 kernel 启动对应一个 grid。
- **block**：线程以 block 为单位调度，block 内线程可同步共享。
- **warp**：硬件调度的最小单位，通常是 32 个线程。

## 内存层次

全局内存容量大但延迟高，共享内存与寄存器带宽高但容量小。合理地把热点数据放进共享内存，是常见的优化手段。

> 后续会结合具体 kernel 讲 occupancy 与访存合并。
