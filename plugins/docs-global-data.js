/**
 * 把知识库（docs）文章元数据暴露为全局数据，供首页等自定义页面读取。
 * 使用方式：usePluginData('docs-global-data')。
 * 只包含带 `date` frontmatter 的文章，按 date 排序用。
 */
module.exports = function docsGlobalDataPlugin() {
  return {
    name: 'docs-global-data',
    async allContentLoaded({ allContent, actions }) {
      const docsContent = allContent['docusaurus-plugin-content-docs'];
      const loadedVersions = docsContent?.default?.loadedVersions ?? [];
      const docs = loadedVersions.flatMap((version) => version.docs ?? []);

      actions.setGlobalData({
        posts: docs
          .filter((doc) => doc.frontMatter?.date)
          .map((doc) => ({
            title: doc.title,
            permalink: doc.permalink,
            date: doc.frontMatter.date,
            description: doc.description ?? null,
          })),
      });
    },
  };
};
