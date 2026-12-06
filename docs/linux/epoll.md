---
title: epoll 的基本模型
description: 理解 epoll 的接口、事件通知与常见陷阱。
---

# epoll 的基本模型

`epoll` 是 Linux 提供的 I/O 事件通知机制，常用于高并发网络服务。

## 基本接口

- `epoll_create1`：创建 epoll 实例。
- `epoll_ctl`：添加、修改或删除被监视的文件描述符。
- `epoll_wait`：等待就绪事件。

## LT 与 ET

| 模式 | 行为 | 编程要求 |
|---|---|---|
| Level-triggered | 条件满足时持续通知 | 逻辑相对简单 |
| Edge-triggered | 状态变化时通知 | 通常配合非阻塞 I/O，并循环读写直到 `EAGAIN` |

## 事件处理流程

```mermaid
sequenceDiagram
    participant App as 应用线程
    participant Epoll as epoll
    participant Kernel as 内核
    App->>Epoll: epoll_ctl(ADD)
    App->>Epoll: epoll_wait()
    Kernel-->>Epoll: 文件描述符就绪
    Epoll-->>App: 返回事件列表
    App->>Kernel: read/write
    Kernel-->>App: 返回数据或 EAGAIN
```

## 常见问题

- ET 模式下没有读到 `EAGAIN` 就停止读取，可能导致后续没有新边沿通知。
- 忽略 `EPOLLERR`、`EPOLLHUP` 等事件。
- 把“就绪”误认为“一定能读到完整业务消息”。
- 在事件循环中执行耗时任务，阻塞整个 reactor。
