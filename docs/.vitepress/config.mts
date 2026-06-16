import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "ZAGARO Portfolio Starter",
  description: "VitePress使用した簡単な静的サイト",
  base: '/zgr-webapp-try-test/',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'ホーム', link: '/' },
      { text: '自己紹介', link: '/self-introduction' },
      { text: '記述例', link: '/markdown-examples' }
    ],

    sidebar: [
      {
        text: 'はじめに',
        items: [
          { text: '自己紹介', link: '/self-introduction' }
        ]
      },
      {
        text: '記述例',
        items: [
          { text: 'Markdownの使い方', link: '/markdown-examples' },
          { text: 'Runtime APIの使い方(今回は不使用)', link: '/api-examples' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/uos-zagaro-eng' }
    ]
  }
})
