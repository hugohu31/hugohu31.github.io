const tailwindcss = require('tailwindcss');

/**
 * 通过 Docusaurus 的 configurePostCss 钩子把 Tailwind 注入 PostCSS，
 * 同时保留 Docusaurus 自带的 postcss-preset-env（不覆盖）。
 */
module.exports = function tailwindPostCssPlugin() {
  return {
    name: 'tailwind-postcss',
    configurePostCss(options) {
      return {
        ...options,
        plugins: [tailwindcss(), ...(options.plugins ?? [])],
      };
    },
  };
};
