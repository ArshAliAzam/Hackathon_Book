import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'AI/Spec-Driven Docusaurus Book',
  tagline: 'Leveraging AI for Dynamic Content Creation',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://panaversity.github.io', // Placeholder, update with actual GitHub Pages URL
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/hackathon_book/', // Base URL for GitHub Pages deployment

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'panaversity', // Your GitHub org/user name.
  projectName: 'hackathon_book', // Your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/panaversity/hackathon_book/tree/main/frontend/', // Update with actual repo
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/panaversity/hackathon_book/tree/main/frontend/', // Update with actual repo
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'AI/Spec-Driven Book',
      logo: {
        alt: 'AI/Spec-Driven Book Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar', // This is still 'tutorialSidebar' based on sidebars.ts, but will contain our docs
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/signup',
          label: 'Sign Up',
          position: 'right',
        },
        {
          to: '/signin',
          label: 'Sign In',
          position: 'right',
        },
        // Removed Blog link as it's not part of the core project for now
        {
          href: 'https://github.com/panaversity/hackathon_book', // Link to your project's GitHub repo
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introduction',
              to: '/docs/introduction',
            },
            {
              label: 'Chapter 1: SDD Overview',
              to: '/docs/chapter-1-sdd-overview',
            },
            {
              label: 'Chapter 2: Spec-Kit Plus',
              to: '/docs/chapter-2-spec-kit-plus',
            },
            {
              label: 'Chapter 3: Docusaurus Setup',
              to: '/docs/chapter-3-docusaurus-setup',
            },
            {
              label: 'Chapter 4: Writing with Gemini',
              to: '/docs/chapter-4-writing-with-gemini',
            },
            {
              label: 'Chapter 5: Deploying to GitHub Pages',
              to: '/docs/chapter-5-deploying-to-github-pages',
            },
            {
              label: 'Chapter 6: Better-Auth',
              to: '/docs/chapter-6-better-auth',
            },
            {
              label: 'Chapter 7: Personalization',
              to: '/docs/chapter-7-personalization',
            },
            {
              label: 'Chapter 8: Urdu Translation',
              to: '/docs/chapter-8-urdu-translation',
            },
            {
              label: 'Chapter 9: Subagents & Skills',
              to: '/docs/chapter-9-subagents-skills',
            },
            {
              label: 'Chapter 10: Implementation Guide',
              to: '/docs/chapter-10-implementation-guide',
            },
            {
              label: 'Conclusion',
              to: '/docs/conclusion',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Stack Overflow',
              href: 'https://stackoverflow.com/questions/tagged/docusaurus', // Keep default or update
            },
            {
              label: 'Discord',
              href: 'https://discordapp.com/invite/docusaurus', // Keep default or update
            },
            {
              label: 'X',
              href: 'https://x.com/docusaurus', // Keep default or update
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/panaversity/hackathon_book', // Link to your project's GitHub repo
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Panaverse DAO. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
