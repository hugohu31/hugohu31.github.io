---
title: NCCL 与多 GPU 通信
description: NCCL 集合通信和多 GPU 训练基础。
---

# NCCL 与多 GPU 通信

NCCL（NVIDIA Collective Communications Library）为多 GPU 和多节点 GPU 通信提供集合通信原语。

## 常见集合通信

- AllReduce
- Reduce
- Broadcast
- AllGather
- ReduceScatter
- AlltoAll

## 需要理解的性能因素

- GPU 拓扑：PCIe、NVLink、NVSwitch
- 节点间网络：InfiniBand、RoCE
- Ring 与 Tree 等通信算法
- 消息大小与带宽/延迟区间
- 通信与计算重叠
- 拓扑感知的 rank 映射

## 与 RDMA 的关系

多节点 GPU 通信可能利用高速网络和 RDMA 能力，但 NCCL 负责更高层的集合通信抽象。理解底层网络、GPU Direct RDMA 和拓扑结构，有助于分析通信瓶颈。
