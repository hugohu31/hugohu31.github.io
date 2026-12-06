# Technical Knowledge Hub

基于 **Docusaurus 3 + React 19 + Markdown + MDX** 的中文个人技术博客与系统化知识库。

## 技术栈

| 组件 | 版本 / 方案 |
|---|---|
| Docusaurus | 3.10.2 |
| React / React DOM | 19.3.1 |
| Markdown / MDX | Docusaurus 内置 MDX v3 |
| 本地全文搜索 | `@easyops-cn/docusaurus-search-local` 0.55.3 |
| 数学公式 | `remark-math` + `rehype-katex` |
| 架构图 | `@docusaurus/theme-mermaid` |
| 部署 | GitHub Pages + GitHub Actions |

版本以 2026-12-06 查询到的官方稳定发布信息为基准。所有 `@docusaurus/*` 包使用相同版本。

## 环境要求

- Node.js >= 20（推荐 Node.js 22 LTS）
- npm >= 10
- Git

## 本地运行

```bash
npm install
npm start
```

默认访问 `http://localhost:3000/technical-blog/`。

## 构建与预览

```bash
npm run build
npm run serve
```

构建产物在 `build/` 目录。

## GitHub Pages 部署

项目配置对应仓库：

- GitHub 用户：`hugohu31`
- 仓库名：`technical-blog`
- 线上地址：`https://hugohu31.github.io/technical-blog/`

部署步骤：

1. 在 GitHub 创建名为 `technical-blog` 的仓库。
2. 将项目文件提交并推送到 `main` 分支。
3. 打开仓库 Settings → Pages。
4. 在 Build and deployment 中将 Source 设置为 **GitHub Actions**。
5. 推送到 `main` 后，Actions 自动安装依赖、构建并部署。

如果仓库名或 GitHub 用户名发生变化，请同步修改 `docusaurus.config.ts` 中的 `url`、`baseUrl`、`organizationName`、`projectName`，以及 README 和 workflow（如有需要）。

## 内容目录

```text
docs/
├── intro.md
├── cpp/
├── linux/
├── network/
├── distributed/
├── gpu/
└── algorithm/

blog/
├── authors.yml
└── YYYY-MM-DD-post.md(x)

src/
├── components/
├── css/
└── pages/

static/
└── img/
```

## Markdown 与 MDX 的使用约定

- `.md`：常规文章、学习笔记、代码讲解、Mermaid 图和数学公式。
- `.mdx`：需要导入 React 组件或 JSX 的内容。
- MDX 对 `<`、`{` 和 HTML/JSX 语法更严格；普通文字中出现这些字符时需要转义。
- React 组件放在 `src/components/`，在 MDX 中通过 `@site/src/components/...` 导入。

## 功能说明

- 文档侧边栏与分类页
- 博客文章与标签
- 本地全文搜索（支持中英文索引）
- KaTeX 数学公式
- Mermaid 流程图、时序图、状态图
- React 交互组件示例
- 响应式布局、亮色/暗色主题
- GitHub Pages 自动部署

## 构建检查

当前交付包经过文件结构、JSON 基本格式、内部文档链接目标和关键版本配置检查。交付环境访问 npm registry 超时，未能完成依赖安装与 Docusaurus 实际构建；因此**不能将本包描述为已通过端到端构建验证**。请在本机执行 `npm install` 与 `npm run build` 完成最终验证。

## 内容扩展建议

后续可逐步增加：
- C++：值类别、移动语义、模板、对象模型、内存模型
- Linux：虚拟内存、进程调度、epoll、io_uring、eBPF
- 网络：TCP/IP、Linux 网络栈、DPDK、RDMA、RoCE
- 分布式：Raft、复制、一致性、分布式存储
- GPU：CUDA 编程模型、性能优化、NCCL、AI 集群
