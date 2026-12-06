---
title: RDMA 基础概念
description: RDMA、verbs、内存注册与队列模型。
---

# RDMA 基础概念

RDMA（Remote Direct Memory Access）允许网络适配器在受控的内存注册与访问语义下，直接将数据传入或传出应用缓冲区，降低传统网络数据路径中的 CPU 参与和数据复制开销。

## 核心对象

| 对象 | 作用 |
|---|---|
| Device / Port | RDMA 设备与端口 |
| PD | Protection Domain，保护域 |
| MR | Memory Region，注册内存区域 |
| QP | Queue Pair，工作队列对 |
| CQ | Completion Queue，完成队列 |
| CQE | Completion Queue Entry，完成队列事件 |

## 典型工作流

```mermaid
flowchart TD
    A[分配缓冲区] --> B[注册 MR]
    B --> C[创建 PD / CQ / QP]
    C --> D[QP 状态迁移]
    D --> E[构造 WR]
    E --> F[post_send / post_recv]
    F --> G[轮询或等待 CQ]
    G --> H[处理完成事件]
```

## 必须厘清的概念

- 内存注册不是普通的 `malloc`，它涉及 DMA 可访问性、页固定/映射和访问权限。
- RDMA 数据面可以绕过传统内核网络协议栈，但连接建立、资源创建、错误处理等控制路径仍需要 CPU 与操作系统参与。
- “零拷贝”是特定数据路径上的优化目标，不代表所有场景都没有任何数据复制。

## 建议阅读与实践

从 `rdma-core`、`libibverbs` 示例开始，先完成 RC QP 的 SEND/RECV，再研究 RDMA READ/WRITE、原子操作和性能测试。
