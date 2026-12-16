const {themes} = require('prism-react-renderer');
const project = require('../docs.config.js');
const logo = project.logo ?? 'img/docs-kit.svg';

/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: project.title,
  tagline: project.description ?? '',
  url: `http://127.0.0.1:${process.env.DOCS_PORT || 3000}`,
  baseUrl: '/',
  staticDirectories: ['static', '../docs/_static'],
  favicon: project.favicon ?? logo,
  noIndex: true,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    format: 'detect',
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },
  presets: [
    ['classic', {
      docs: {
        path: '../docs',
        routeBasePath: '/',
        sidebarPath: require.resolve('./sidebars.js'),
      },
      blog: false,
      pages: false,
      sitemap: false,
      theme: {customCss: require.resolve('./src/css/custom.css')},
    }],
  ],
  themes: ['@docusaurus/theme-mermaid'],
  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    docs: {sidebar: {autoCollapseCategories: false}},
    navbar: {
      title: project.title,
      logo: {alt: '', src: logo},
      items: project.navbar ?? [],
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.vsDark,
      additionalLanguages: ['bash', 'cpp', 'solidity'],
    },
    mermaid: {theme: {light: 'neutral', dark: 'dark'}},
  },
};
