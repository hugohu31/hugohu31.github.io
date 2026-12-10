import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';

interface BlogTag {
  label: string;
  permalink: string;
}

interface LatestPost {
  title: string;
  permalink: string;
  date: string;
  description?: string | null;
  readingTime?: number | null;
  tags?: BlogTag[];
}

const profile = {
  name: 'Basking',
  bio: '算法、C++、Linux 与 GPU 计算爱好者，记录底层技术的学习过程。',
  avatar:
    'https://codeforces.com/userpic.codeforces.org/4831792/title/a8b6a3c50a5ddcb8.jpg',
  links: [
    {
      name: 'GitHub',
      url: 'https://github.com/hugohu31',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.2 3.1 1.58.1-.73.39-1.23.7-1.52-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      ),
    },
    {
      name: 'Atocoder',
      url: 'https://atcoder.jp/users/Basking',
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      ),
    },
    {
      name: 'Codeforces',
      url: 'https://codeforces.com/profile/Serpent_01',
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <line x1="4" y1="20" x2="4" y2="13" />
          <line x1="10" y1="20" x2="10" y2="8" />
          <line x1="16" y1="20" x2="16" y2="4" />
          <line x1="21" y1="20" x2="21" y2="10" />
        </svg>
      ),
    },
  ],
};

const categories = [
  { title: 'C++', to: '/docs/category/cpp', count: 3 },
  { title: 'Linux 与系统编程', to: '/docs/category/linux', count: 3 },
  { title: '网络与 RDMA', to: '/docs/category/network', count: 5 },
  { title: '分布式系统', to: '/docs/category/distributed', count: 2 },
  { title: 'GPU 与 AI 基础设施', to: '/docs/category/gpu', count: 3 },
  { title: '算法与数学', to: '/docs/category/algorithm', count: 2 },
];

function formatDate(date: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  if (!m) {
    return '';
  }
  return `${m[1]}年${Number(m[2])}月${Number(m[3])}日`;
}

export default function Home(): React.JSX.Element {
  const blogData = usePluginData('blog-global-data') as
    | { posts?: LatestPost[] }
    | undefined;

  const posts = (blogData?.posts ?? [])
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const tagMap = new Map<string, string>();
  posts.forEach((post) =>
    (post.tags ?? []).forEach((tag) => {
      if (!tagMap.has(tag.label)) {
        tagMap.set(tag.label, tag.permalink);
      }
    }),
  );
  const tagList = Array.from(tagMap.entries()).map(([label, permalink]) => ({
    label,
    permalink,
  }));

  return (
    <Layout title="首页" description="技术知识库：算法、C++、Linux、网络与 GPU 计算。">
      <div className="home-page">
        <div className="fuwari-grid">
          <aside className="fuwari-sidebar">
            <div className="card-base card-shadow profile-card">
              <Link className="profile-card__avatar" to="/about">
                <img src={profile.avatar} alt={profile.name} />
              </Link>
              <div className="profile-card__name">{profile.name}</div>
              <div className="profile-card__bar" />
              <p className="profile-card__bio">{profile.bio}</p>
              <div className="profile-card__links">
                {profile.links.map((link) => (
                  <a
                    className="profile-card__link"
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.name}
                    title={link.name}
                    key={link.name}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="fuwari-sidebar-sticky">
              <div className="card-base card-shadow widget">
                <div className="widget__title">分类</div>
                <div className="widget__body">
                  {categories.map((c) => (
                    <Link className="category-item" to={c.to} key={c.title}>
                      <span className="category-item__label">{c.title}</span>
                      <span className="category-item__count">{c.count}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="card-base card-shadow widget">
                <div className="widget__title">标签</div>
                <div className="widget__body tag-list">
                  {tagList.map((tag) => (
                    <Link className="tag-pill" to={tag.permalink} key={tag.label}>
                      {tag.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <main className="fuwari-main">
            {posts.map((post) => (
              <article className="post-card" key={post.permalink}>
                <h2 className="post-card__title">
                  <Link to={post.permalink}>{post.title}</Link>
                </h2>
                <div className="post-card__meta">
                  <span className="post-card__meta-item">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {formatDate(post.date)}
                  </span>
                  {(post.tags ?? []).length > 0 && (
                    <span className="post-card__meta-item">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.24L4 5v5.59c0 .53.21 1.04.59 1.41l9.59 9.59a2 2 0 0 0 2.82 0l3.59-3.59a2 2 0 0 0 0-2.59Z" />
                        <circle cx="7.5" cy="7.5" r="1" />
                      </svg>
                      {post.tags!.map((tag, i) => (
                        <React.Fragment key={tag.label}>
                          {i > 0 && <span style={{ margin: '0 0.35rem' }}>/</span>}
                          <Link to={tag.permalink}>{tag.label}</Link>
                        </React.Fragment>
                      ))}
                    </span>
                  )}
                  {post.readingTime != null && (
                    <span className="post-card__meta-item">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <polyline points="12 7 12 12 15 14" />
                      </svg>
                      约 {Math.max(1, Math.ceil(post.readingTime))} 分钟
                    </span>
                  )}
                </div>
                {post.description && (
                  <p className="post-card__desc">{post.description}</p>
                )}
              </article>
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
}