import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { publicPageAt, publicPages, siteOrigin } from './src/data/publicPages.ts'
import type { PublicPage } from './src/data/publicPages.ts'

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] ?? character,
)

function withPageMetadata(html: string, page: PublicPage) {
  const title = escapeHtml(`${page.title} | SoftStreak`)
  const description = escapeHtml(page.description)
  const canonical = escapeHtml(siteOrigin + page.path)
  const metadata = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
  ].join('\n    ')

  const withoutHomeMetadata = html
    .replace(/<title>[^<]*<\/title>/, '')
    .replace(/^\s*<meta (?:name|property)="(?:title|description|keywords|og:[^"]+|twitter:[^"]+)"[^>]*>\s*$/gm, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  return withoutHomeMetadata.replace('</head>', () => `  ${metadata}\n  </head>`)
}

function publicDetailPages(): Plugin {
  return {
    name: 'softstreak-detail-pages',
    transformIndexHtml(html, context) {
      const path = (context.originalUrl ?? '').split('?')[0]
      const page = publicPageAt(path)
      return page ? withPageMetadata(html, page) : html
    },
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        const page = publicPageAt((request.url ?? '').split('?')[0])
        if (page) request.url = `${page.path}/index.html`
        next()
      })
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const template = bundle['who-we-serve/index.html']
        if (!template || template.type !== 'asset' || typeof template.source !== 'string') {
          this.error('The shared public page template was not generated.')
        }
        for (const page of publicPages) {
          this.emitFile({
            type: 'asset',
            fileName: `${page.path.slice(1)}/index.html`,
            source: withPageMetadata(template.source, page),
          })
        }
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), publicDetailPages()],
  build: {
    rolldownOptions: {
      input: ['index.html', 'who-we-serve/index.html'],
    },
  },
})
