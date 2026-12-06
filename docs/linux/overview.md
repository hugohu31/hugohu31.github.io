---
title: Linux 系统编程知识体系
description: Linux 进程、内存、文件、网络 I/O 与性能工具。
---

# Linux 系统编程知识体系

## 核心模块

1. 进程、线程、调度与信号
2. 虚拟内存、页表、缺页与内存映射
3. 文件描述符、VFS、文件 I/O
4. IPC：管道、共享内存、消息队列与 Unix Domain Socket
5. Socket、TCP/IP 与 Linux 网络栈
6. I/O 多路复用：select、poll、epoll
7. io_uring 与异步 I/O
8. eBPF、perf、ftrace 与系统性能观测

## 分析问题的方式

对每个系统调用，建议同时理解 API 语义、内核路径、阻塞行为、资源生命周期和错误处理。
