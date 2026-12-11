// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'DevDay 2026 — Transmutation',
  tagline: 'Slides, ressources et contenus partagés par les speakers de l’édition 2026',
  favicon: 'img/favicon.svg',

  future: {v4: true},

  url: 'https://2026.devday.be',
  baseUrl: '/',
  organizationName: 'DevDayBe',
  projectName: 'edition-2026',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'ignore', // les ancres #speaker-id sont rendues par un composant React, invisibles au vérificateur
  markdown: {hooks: {onBrokenMarkdownLinks: 'warn'}},

  i18n: {defaultLocale: 'fr', locales: ['fr']},

  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
  ],
  stylesheets: ['https://fonts.googleapis.com/css2?family=Sora:wght@300..800&display=swap'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: 'docs',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  // Mesure d'audience : même conteneur Google Tag Manager que devday.be (filtrer par hostname dans GA4)
  plugins: [['@docusaurus/plugin-google-tag-manager', {containerId: 'GTM-54B8FDBD'}]],
  clientModules: ['./src/clientModules/analytics.js'],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['fr', 'en'],
        docsRouteBasePath: '/docs',
        indexBlog: false,
        indexPages: true,
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 10,
        searchBarShortcutHint: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {defaultMode: 'dark', disableSwitch: false, respectPrefersColorScheme: false},
      navbar: {
        logo: {
          alt: 'DevDay',
          src: 'img/brand/logo-light.svg',
          srcDark: 'img/brand/logo-dark.svg',
          height: 28,
        },
        items: [
          {to: '/docs/talks', label: 'Talks', position: 'left'},
          {to: '/docs/agenda', label: 'Agenda', position: 'left'},
          {to: '/docs/speakers', label: 'Speakers', position: 'left'},
          {to: '/docs/sponsors', label: 'Sponsors', position: 'left'},
          {to: '/docs/presse', label: 'Presse', position: 'left'},
          {to: '/docs/organisateurs', label: 'Organisateurs', position: 'left'},
          {to: '/docs/contribuer', label: 'Déposer vos slides', position: 'right', className: 'navbar__cta'},
          {href: 'https://github.com/DevDayBe/edition-2026', label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Édition 2026',
            items: [
              {label: 'Talks', to: '/docs/talks'},
              {label: 'Agenda', to: '/docs/agenda'},
              {label: 'Speakers', to: '/docs/speakers'},
              {label: 'Déposer vos slides', to: '/docs/contribuer'},
            ],
          },
          {
            title: 'DevDay',
            items: [
              {label: 'devday.be', href: 'https://www.devday.be'},
              {label: 'Sponsors', to: '/docs/sponsors'},
              {label: 'Organisateurs', to: '/docs/organisateurs'},
              {label: 'Devenir partenaire 2027', href: 'https://www.devday.be/devenir-sponsor'},
            ],
          },
          {
            title: 'Suivez-nous',
            items: [
              {label: 'LinkedIn', href: 'https://www.linkedin.com/company/devday-be'},
              {label: 'Instagram', href: 'https://www.instagram.com/devdaybe/'},
              {label: 'X', href: 'https://twitter.com/devdaybe'},
              {label: 'GitHub', href: 'https://github.com/DevDayBe'},
            ],
          },
        ],
        copyright: `DevDay 2026 — Transmutation · Make it gold · Jeudi 3 décembre 2026, Palais des Congrès de Mons. Rendez-vous le jeudi 25 novembre 2027. © ${new Date().getFullYear()} DevDay.`,
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
