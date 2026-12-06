---
title: 高性能网络知识体系
description: 从 TCP/IP 到 Linux 网络栈、DPDK、RDMA 和 RoCE。
---

# 高性能网络知识体系

## 学习主线

```mermaid
flowchart LR
    A[TCP/IP 协议] --> B[Linux 网络栈]
    B --> C[高性能 I/O]
    C --> D[DPDK / XDP]
    C --> E[RDMA / RoCE]
    D --> F[高性能网络服务]
    E --> F
```

## 知识模块

- 网络基础：分层模型、以太网、IP、ARP、ICMP、TCP、UDP。
- TCP 深入：连接管理、可靠传输、拥塞控制、流量控制。
- Linux 网络栈：Socket API、NAPI、软中断、GRO/GSO、RSS/RPS。
- 高性能 I/O：epoll、io_uring、零拷贝。
- DPDK：轮询收包、PMD、Hugepage、NUMA、mbuf。
- RDMA：verbs、QP、CQ、MR、PD、注册内存、可靠连接。
- RoCE：PFC、ECN、拥塞控制与无损以太网的工程权衡。

## 先修关系

建议先建立 TCP/IP 与 Linux 网络栈的完整认知，再学习 DPDK 和 RDMA。RDMA 不等于“完全不经过 CPU”，需要区分数据路径、控制路径和资源管理。
