---
title: 共识算法学习提纲
description: 从故障模型理解 Raft 与 Paxos。
---

# 共识算法学习提纲

共识问题关注多个节点如何在存在通信延迟、消息丢失或节点故障的条件下，对某个值或一系列状态变更达成一致。

## 学习 Raft 时关注

- Leader election
- Term 与投票规则
- Log replication
- Commit index 与 applied index
- 安全性约束
- 成员变更
- Snapshot 与日志压缩

## 不要混淆

- 共识算法不等于完整分布式数据库。
- 复制日志达成一致，不代表业务事务自动满足所有隔离级别。
- 故障检测通常是超时推断，不是对节点真实状态的绝对判断。
