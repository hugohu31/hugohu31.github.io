import type { Config } from '@docusaurus/types';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { themes } from 'prism-react-renderer';

const config: Config = {
  title: 'Technical Knowledge Hub',
  tagline: '记录、理解、构建',
  favicon: 'img/favicon.svg',
  url: 'https://hugohu31.github.io',
  baseUrl: '/',
  organizationName: 'hugohu31',
  projectName: 'hugohu31.github.io',
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap',
  ],
  deploymentBranch: 'gh-pages',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'zh-CN',
    locales: ['zh-CN'],
  },
  plugins: ['./plugins/blog-global-data', './plugins/tailwind'],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en', 'zh'],
        docsRouteBasePath: 'docs',
        blogRouteBasePath: 'blog',
        indexBlog: true,
        indexDocs: true,
        indexPages: true,
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
        searchBarShortcutKeymap: 'mod+k',
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/hugohu31/hugohu31.github.io/tree/main/',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        blog: {
          routeBasePath: 'blog',
          showReadingTime: true,
          blogSidebarTitle: '近期文章',
          blogSidebarCount: 8,
          postsPerPage: 10,
          blogTitle: '技术博客',
          blogDescription: '关于 C++、Linux、高性能网络、分布式系统与 GPU 计算的学习记录。',
          editUrl: 'https://github.com/hugohu31/hugohu31.github.io/tree/main/',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        pages: {
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.svg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: '首页',
      items: [
        { to: '/blog', label: '博客', position: 'left' },
        { to: '/docs/intro', label: '知识库', position: 'left' },
        { to: '/about', label: '关于', position: 'left' },
        { href: 'https://github.com/hugohu31', label: 'GitHub', position: 'right' },
        { type: 'search', position: 'right' },
      ],
    },
    prism: {
      theme: themes.oneLight,
      darkTheme: themes.oneDark,
      additionalLanguages: [
        'bash', 'cmake', 'cpp', 'docker', 'json', 'makefile', 'nginx',
        'powershell', 'protobuf', 'rust', 'sql', 'toml', 'yaml',
      ],
    },
    mermaid: {
      theme: { light: 'neutral', dark: 'dark' },
    },
    metadata: [
      { name: 'keywords', content: 'C++, Linux, RDMA, DPDK, distributed systems, CUDA, technical blog' },
      { name: 'description', content: '个人技术博客与系统化知识库，记录 C++、Linux、高性能网络、分布式系统和 GPU 计算。' },
    ],
  } satisfies Config['themeConfig'],
};

export default config;
