---
title: C++ 对象生命周期与 RAII
description: 从对象生命周期理解资源管理与 RAII。
---

# C++ 对象生命周期与 RAII

RAII（Resource Acquisition Is Initialization）的核心思想是将资源生命周期绑定到对象生命周期：对象构造时获取资源，对象析构时释放资源。

## 生命周期概览

```cpp
#include <cstdio>
#include <memory>

class File {
public:
    explicit File(const char* path) : file_(std::fopen(path, "w")) {
        if (!file_) {
            throw std::runtime_error("open failed");
        }
    }

    ~File() {
        if (file_) {
            std::fclose(file_);
        }
    }

    File(const File&) = delete;
    File& operator=(const File&) = delete;

private:
    std::FILE* file_{};
};
```

示例仅用于说明资源管理思路；生产代码还应完整处理移动语义、错误信息和资源句柄封装。

## 为什么 RAII 重要？

- 异常发生时，栈展开仍会调用已构造对象的析构函数。
- 资源所有权更加明确。
- 减少手工 `close/free/unlock` 遗漏。
- 为智能指针、锁守卫和文件句柄封装提供统一模型。

## 需要继续理解

- 构造函数失败时，哪些子对象会被析构？
- `unique_ptr` 如何表达独占所有权？
- `shared_ptr` 的控制块与引用计数有什么成本？
- RAII 如何与异常安全保证结合？
