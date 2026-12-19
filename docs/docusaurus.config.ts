import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const siteUrl = 'https://haft.kashifkhan.dev';
const siteDescription = 'Haft is a fast, open-source Spring Boot CLI for Java developers. Scaffold projects, generate CRUD resources, and manage dependencies from your terminal.';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Haft',
  url: siteUrl,
  logo: `${siteUrl}/img/icon-512.png`,
  description: siteDescription,
  sameAs: ['https://github.com/KashifKhn/haft', 'https://github.com/KashifKhn'],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Haft',
  url: siteUrl,
  description: siteDescription,
  publisher: {'@type': 'Organization', name: 'Haft', url: siteUrl},
};

const config: Config = {
  title: 'Haft',
  tagline: 'The Spring Boot CLI that Spring forgot to build',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: siteUrl,
  baseUrl: '/',

  organizationName: 'KashifKhn',
  projectName: 'haft',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  scripts: [
    {
      src: 'https://cloud.umami.is/script.js',
      defer: true,
      'data-website-id': 'bd96a9a7-e568-40f2-ab08-cce8b92e7a31',
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/KashifKhn/haft/tree/main/docs/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'google-site-verification',
        content: 'GsnVvhnHNdZC3YMYInZxanh97DATIV3-Ooup2YHYcS8',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#1e1b4b',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/img/apple-touch-icon.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'manifest',
        href: '/site.webmanifest',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://cloud.umami.is',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'dns-prefetch',
        href: 'https://cloud.umami.is',
      },
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify(organizationSchema),
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify(websiteSchema),
    },
  ],

  themeConfig: {
    image: 'img/haft-social-card.jpg',
    metadata: [
      {name: 'keywords', content: 'haft, spring boot, cli, java, spring, scaffolding, code generator, spring initializr'},
      {name: 'description', content: siteDescription},
      {name: 'robots', content: 'index, follow, max-image-preview:large'},
      {property: 'og:site_name', content: 'Haft'},
      {property: 'og:title', content: 'Haft — The Spring Boot CLI for Java Developers'},
      {property: 'og:description', content: siteDescription},
      {property: 'og:type', content: 'website'},
      {property: 'og:url', content: siteUrl},
      {property: 'og:image', content: `${siteUrl}/img/haft-social-card.jpg`},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'twitter:title', content: 'Haft — The Spring Boot CLI for Java Developers'},
      {name: 'twitter:description', content: siteDescription},
      {name: 'twitter:image', content: `${siteUrl}/img/haft-social-card.jpg`},
    ],
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Haft',
      logo: {
        alt: 'Haft logo',
        src: 'img/logo-light.webp',
        srcDark: 'img/logo-dark.webp',
        width: 58,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          type: 'dropdown',
          label: 'Integrations',
          position: 'left',
          items: [
            {
              label: 'Neovim',
              to: '/docs/integrations/neovim',
            },
            {
              label: 'VS Code',
              to: '/docs/integrations/vscode',
            },
            {
              label: 'IntelliJ IDEA',
              to: '/docs/integrations/intellij',
            },
          ],
        },
        {
          href: 'https://github.com/KashifKhn/haft',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Getting Started',
              to: '/docs/getting-started',
            },
            {
              label: 'Installation',
              to: '/docs/installation',
            },
            {
              label: 'Commands',
              to: '/docs/commands/init',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub Discussions',
              href: 'https://github.com/KashifKhn/haft/discussions',
            },
            {
              label: 'Issues',
              href: 'https://github.com/KashifKhn/haft/issues',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/KashifKhn/haft',
            },
            {
              label: 'Contributing',
              href: 'https://github.com/KashifKhn/haft/blob/main/CONTRIBUTING.md',
            },
            {
              label: 'About',
              to: '/about',
            },
            {
              label: 'Contact',
              to: '/contact',
            },
            {
              label: 'Privacy',
              to: '/privacy',
            },
            {
              label: 'Terms',
              to: '/terms',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Haft. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'java', 'go', 'yaml', 'json', 'lua', 'vim'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
