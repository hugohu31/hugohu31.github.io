import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'C++',
      link: { type: 'generated-index', title: 'C++', slug: '/category/cpp', description: '语言、对象模型、模板、内存模型与现代 C++。' },
      items: [
        'cpp/overview',
        'cpp/object-lifetime',
        'cpp/concurrency',
      ],
    },
    {
      type: 'category',
      label: 'Linux 与系统编程',
      link: { type: 'generated-index', title: 'Linux 与系统编程', slug: '/category/linux' },
      items: [
        'linux/overview',
        'linux/epoll',
        'linux/io-uring',
      ],
    },
    {
      type: 'category',
      label: '网络与 RDMA',
      link: { type: 'generated-index', title: '网络与 RDMA', slug: '/category/network' },
      items: [
        'network/overview',
        'network/tcp-ip',
        'network/rdma-intro',
        'network/queue-pair',
        'network/dpdk',
      ],
    },
    {
      type: 'category',
      label: '分布式系统',
      link: { type: 'generated-index', title: '分布式系统', slug: '/category/distributed' },
      items: [
        'distributed/overview',
        'distributed/consensus',
      ],
    },
    {
      type: 'category',
      label: 'GPU 与 AI 基础设施',
      link: { type: 'generated-index', title: 'GPU 与 AI 基础设施', slug: '/category/gpu' },
      items: [
        'gpu/overview',
        'gpu/cuda-memory',
        'gpu/nccl',
      ],
    },
    {
      type: 'category',
      label: '算法与数学',
      link: { type: 'generated-index', title: '算法与数学', slug: '/category/algorithm' },
      items: [
        'algorithm/overview',
        'algorithm/linear-algebra',
      ],
    },
  ],
};

export default sidebars;
