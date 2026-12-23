import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const editRepo = process.env.EDIT_REPO || 'meshrheinland/website';
const editBranch = process.env.EDIT_BRANCH || 'main';

const config: Config = {
  title: 'Mesh Rheinland',
  tagline: 'Meshtastic und MeshCore Community im Rheinland',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: process.env.DOCUSAURUS_URL || 'https://www.meshrheinland.de',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'meshrheinland',
  projectName: 'website',

  trailingSlash: false,
  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'de',
    locales: ['de'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: `https://github.com/${editRepo}/tree/${editBranch}/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: ['@docusaurus/theme-mermaid'],

  plugins: [
    [
      '@docusaurus/plugin-content-blog',
      {
        id: 'news',
        routeBasePath: 'news',
        path: './news',
        blogTitle: 'News',
        blogDescription: 'Neuigkeiten aus der Mesh Rheinland Community',
        blogSidebarTitle: 'Aktuelle Beiträge',
        blogSidebarCount: 5,
        feedOptions: {
          type: 'all',
          title: 'Mesh Rheinland News',
          description: 'Neuigkeiten aus der Mesh Rheinland Community',
        },
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            from: '/meshtastic',
            to: '/meshtastic/intro',
          },
          {
            from: '/meshcore',
            to: '/meshcore/intro',
          },
          {
            from: '/hardware',
            to: '/hardware/intro',
          },
          {
            from: '/notfunk',
            to: '/notfunk/naechste-uebung',
          },
          {
            from: '/meshcore/packet-structure',
            to: '/meshcore/paketstruktur',
          },
          {
            from: '/naechste-notfunk-uebung',
            to: '/notfunk/naechste-uebung',
          },
        ],
      },
    ],
  ],

  markdown: {
    mermaid: true,
  },

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Mesh Rheinland',
      logo: {
        alt: 'Mesh Rheinland Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          to: '/meshtastic/intro',
          label: 'Meshtastic',
          position: 'left',
        },
        {
          to: '/meshcore/intro',
          label: 'MeshCore',
          position: 'left',
        },
        {
          to: '/hardware/intro',
          label: 'Hardware',
          position: 'left',
        },
        {
          to: '/notfunk/naechste-uebung',
          label: 'Notfunk',
          position: 'left',
        },
        {
          to: '/news',
          label: 'Neuigkeiten',
          position: 'left',
        },
        {
          href: 'https://github.com/meshrheinland/website/',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Meshtastic',
          items: [
            {
              label: 'Web-Flasher',
              href: 'https://flasher.meshtastic.org',
            },
            {
              label: 'Web-Client',
              href: 'https://client.meshtastic.org',
            },
            {
              label: 'Mesh Rheinland Karte',
              href: 'https://map.meshrheinland.de',
            },
            {
              label: 'WhatsApp Community',
              href: 'https://chat.whatsapp.com/KA9PjvctofoGZnTIKB8oRw',
            },
          ],
        },
        {
          title: 'MeshCore',
          items: [
            {
              label: 'Web-Flasher',
              href: 'https://flasher.meshcore.io',
            },
            {
              label: 'Live-Karte',
              href: 'https://corescope.meshrheinland.de/#/live',
            },
            {
              label: 'Traffic-Analyzer',
              href: 'https://corescope.meshrheinland.de/#/packets',
            },
            {
              label: 'WhatsApp Community',
              href: 'https://chat.whatsapp.com/KA9PjvctofoGZnTIKB8oRw',
            },
          ],
        },
        {
          title: 'Rechtliches',
          items: [
            {
              label: 'Impressum',
              to: '/impressum',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Mesh Rheinland Community. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
