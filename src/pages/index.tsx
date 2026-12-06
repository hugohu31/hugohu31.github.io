import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const topics = [
  {
    eyebrow: 'Language & Runtime',
    title: 'C++',
    description: '现代 C++、对象模型、内存管理、模板、并发与性能。',
    to: '/docs/category/cpp',
  },
  {
    eyebrow: 'Operating Systems',
    title: 'Linux 与系统编程',
    description: '进程线程、虚拟内存、I/O、多路复用、内核与性能分析。',
    to: '/docs/category/linux',
  },
  {
    eyebrow: 'High Performance Networking',
    title: '网络与 RDMA',
    description: 'TCP/IP、Linux 网络栈、DPDK、RDMA、RoCE 与传输层。',
    to: '/docs/category/network',
  },
  {
    eyebrow: 'Distributed Computing',
    title: '分布式系统',
    description: '一致性、复制、共识、容错、分布式存储与计算。',
    to: '/docs/category/distributed',
  },
  {
    eyebrow: 'GPU Computing',
    title: 'GPU 与 AI 基础设施',
    description: 'CUDA、GPU 内存层次、NCCL 与 AI 集群通信。',
    to: '/docs/category/gpu',
  },
  {
    eyebrow: 'Foundations',
    title: '算法与数学',
    description: '数据结构、算法分析、线性代数与 AI 数学基础。',
    to: '/docs/category/algorithm',
  },
];

export default function Home(): JSX.Element {
  return (
    <Layout
      title="首页"
      description="个人技术博客与系统化知识库，记录 C++、Linux、高性能网络、分布式系统与 GPU 计算。"
    >
      <header className="hero hero--primary">
        <div className="container">
          <h1 className="hero__title">Technical Knowledge Hub</h1>
          <p className="hero__subtitle">
            从底层系统到分布式计算，从高性能网络到 GPU 基础设施。
            <br />
            记录学习过程，整理知识结构，沉淀可复用的技术理解。
          </p>
          <div className="buttons" style={{ justifyContent: 'center', marginTop: '2rem' }}>
            <Link className="button button--primary button--lg" to="/docs/intro">
              浏览知识库
            </Link>
            <Link className="button button--secondary button--lg" to="/blog">
              阅读技术博客
            </Link>
          </div>
        </div>
      </header>
      <main className="home-intro">
        <div className="container">
          <h2 className="section-heading">知识领域</h2>
          <p className="section-description">
            以计算机系统为主线，逐步连接网络、分布式系统与 GPU 计算基础设施。
            内容既包括系统化知识整理，也包括具体问题的分析与实践记录。
          </p>
          <div className="topic-grid">
            {topics.map((topic) => (
              <Link className="topic-card" to={topic.to} key={topic.title}>
                <div className="topic-card__eyebrow">{topic.eyebrow}</div>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
              </Link>
            ))}
          </div>
          <div className="home-note">
            <strong>内容原则</strong>
            <p style={{ margin: '0.45rem 0 0' }}>
              优先记录原理、设计取舍、实现机制与实验结论。普通文章使用 Markdown；
              需要交互演示时使用 MDX 和 React 组件。
            </p>
          </div>
        </div>
      </main>
    </Layout>
  );
}
