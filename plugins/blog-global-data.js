/**
 * 把博客文章元数据暴露为全局数据，供首页等自定义页面读取。
 * 使用方式：usePluginData('blog-global-data')。
 */
module.exports = function blogGlobalDataPlugin() {
  return {
    name: 'blog-global-data',
    async allContentLoaded({ allContent, actions }) {
      const blogContent = allContent['docusaurus-plugin-content-blog'];
      const blogPosts = blogContent?.default?.blogPosts ?? [];

      actions.setGlobalData({
        posts: blogPosts
          .filter((post) => post.metadata.unlisted !== true)
          .map((post) => ({
            title: post.metadata.title,
            permalink: post.metadata.permalink,
            date: post.metadata.date,
            description: post.metadata.description ?? null,
            readingTime: post.metadata.readingTime ?? null,
            tags: (post.metadata.tags ?? []).map((tag) => ({
              label: tag.label,
              permalink: tag.permalink,
            })),
          })),
      });
    },
  };
};
