import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Grammaria Codex',
  description: 'The official, curated encyclopedia of the world of Grammaria.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    siteTitle: 'GRAMMARIA CODEX',

    nav: [
      { text: 'Explore', link: '/world/' },
      { text: 'Locations', link: '/world/locations/' },
      { text: 'Characters', link: '/characters/' },
      { text: 'Creatures', link: '/creatures/' },
      { text: 'Items', link: '/items/' },
      { text: 'Game', link: '/game/' }
    ],

    sidebar: {
      '/world/': [
        {
          text: 'The World',
          items: [
            { text: 'Overview', link: '/world/' },
            { text: 'Locations', link: '/world/locations/' },
            { text: 'Comma Fields', link: '/world/locations/comma-fields' },
            { text: 'Fragment Hollow', link: '/world/locations/fragment-hollow' },
            { text: 'Interrogation Temple', link: '/world/locations/interrogation-temple' }
          ]
        }
      ],
      '/characters/': [
        { text: 'Characters', items: [{ text: 'Overview', link: '/characters/' }] }
      ],
      '/creatures/': [
        { text: 'Creatures', items: [{ text: 'Overview', link: '/creatures/' }] }
      ],
      '/items/': [
        { text: 'Items', items: [{ text: 'Overview', link: '/items/' }] }
      ],
      '/game/': [
        { text: 'The Game', items: [{ text: 'Overview', link: '/game/' }] }
      ]
    },

    search: {
      provider: 'local'
    },

    editLink: {
      pattern: 'https://github.com/CrzLe0723/Grammaria-Wiki/edit/main/docs/:path',
      text: 'Suggest an edit on GitHub'
    },

    docFooter: {
      prev: 'Previous article',
      next: 'Next article'
    },

    outline: {
      label: 'On this page',
      level: [2, 3]
    },

    lastUpdated: {
      text: 'Last updated'
    }
  }
})
