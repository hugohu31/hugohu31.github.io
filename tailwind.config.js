/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx,md,mdx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  corePlugins: {
    // 关闭 preflight，避免与 Docusaurus / Infima 的基础样式冲突
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        page: 'var(--page-bg)',
        card: 'var(--card-bg)',
        ink: 'var(--deep-text)',
        btn: 'var(--btn-content)',
        'btn-bg': 'var(--btn-regular-bg)',
        'btn-bg-hover': 'var(--btn-regular-bg-hover)',
        'btn-bg-active': 'var(--btn-regular-bg-active)',
        'plain-hover': 'var(--btn-plain-bg-hover)',
        'plain-active': 'var(--btn-plain-bg-active)',
        line: 'var(--line-color)',
        divider: 'var(--meta-divider)',
        'code-bg': 'var(--inline-code-bg)',
        'code-text': 'var(--inline-code-color)',
      },
      borderRadius: {
        large: 'var(--radius-large)',
      },
      maxWidth: {
        page: 'var(--page-width)',
      },
      fontFamily: {
        sans: [
          'Roboto',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'PingFang SC',
          'Microsoft YaHei',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
