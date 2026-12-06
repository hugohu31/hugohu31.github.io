---
title: GPU 与 AI 基础设施知识体系
description: CUDA、GPU 架构、通信库与 AI 集群。
---

# GPU 与 AI 基础设施知识体系

## 学习主线

1. GPU 架构：SM、Warp、寄存器、共享内存与显存。
2. CUDA 编程：线程层次、内存模型、同步与执行模型。
3. 性能优化：访存合并、Occupancy、Roofline、Profiling。
4. 多 GPU：Peer-to-Peer、PCIe、NVLink。
5. 通信库：NCCL、集合通信与拓扑感知。
6. 集群网络：RoCE、InfiniBand、拥塞控制。
7. AI 训练基础设施：数据并行、张量并行、流水线并行。

## 关键认知

GPU 性能不只取决于计算峰值。访存带宽、并行度、通信开销、同步和数据布局都会影响最终性能。
