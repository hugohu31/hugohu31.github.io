---
title: C++ 并发编程学习提纲
description: 线程、同步原语、原子操作和内存模型。
---

# C++ 并发编程学习提纲

## 核心主题

- `std::thread` 与线程生命周期
- 互斥锁、条件变量、读写锁
- `std::future`、`std::promise` 与异步任务
- 原子类型与 compare-and-swap
- C++ 内存模型与 happens-before
- 无锁数据结构的正确性与 ABA 问题
- false sharing、缓存一致性与性能测量

## 一个重要概念：happens-before

线程间同步不仅是“让代码先后执行”，还建立可见性关系。理解 `synchronizes-with`、`sequenced-before` 与 `happens-before` 是分析数据竞争和内存序的基础。

```cpp
std::atomic<int> ready{0};
int payload = 0;

// Thread A
payload = 42;
ready.store(1, std::memory_order_release);

// Thread B
if (ready.load(std::memory_order_acquire) == 1) {
    // 此处读取 payload 可以观察到 42
}
```

这段示例展示 release/acquire 的典型发布-订阅关系。实际使用时仍需保证所有共享数据访问都符合 C++ 内存模型。
