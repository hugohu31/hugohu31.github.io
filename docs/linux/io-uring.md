---
title: io_uring 学习提纲
description: Linux io_uring 的提交队列、完成队列与异步 I/O 模型。
---

# io_uring 学习提纲

`io_uring` 通过共享环形队列在用户态和内核态之间传递 I/O 请求与完成事件。

## 核心概念

- Submission Queue（SQ）：提交请求。
- Completion Queue（CQ）：接收完成事件。
- SQE：描述一个操作。
- CQE：描述操作结果。
- `liburing`：常用用户态封装库。

## 需要重点掌握

1. `io_uring_setup`、`io_uring_enter`、`io_uring_register`
2. SQ/CQ 内存映射与队列索引
3. 批量提交与批量收割
4. 固定文件、注册缓冲区
5. 轮询模式与中断模式
6. 多线程共享 ring 的同步问题
7. 与 epoll、AIO 的语义和性能比较

## 实验建议

从文件读写开始，逐步扩展到 TCP 收发、批量 I/O、固定缓冲区和多连接服务器。每个实验都记录吞吐、延迟分布、CPU 使用率与上下文切换。
