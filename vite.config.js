import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { GODS } from './src/data/gods.js'
import { ORGANIZATIONS } from './src/data/orgs.js'

// Endereço usado nas tags de prévia. Em produção é o domínio do site; numa
// prévia da Vercel é o endereço daquela prévia, para as imagens existirem lá.
function siteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '')
  if (process.env.VERCEL_ENV === 'production') return 'https://www.filhosdodestino.app'
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'https://www.filhosdodestino.app'
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Gera dist/resultado/{deus|organizacao}/{id}/index.html com as tags Open
 * Graph de cada resultado. O WhatsApp e as redes não rodam JavaScript, então
 * a prévia (título + imagem de public/og) precisa estar no HTML servido. O
 * resto da página é o mesmo app React, que lê a rota e mostra o resultado.
 */
function resultPreviewPages() {
  let outDir = 'dist'
  return {
    name: 'fdd-result-preview-pages',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    writeBundle() {
      const base = siteUrl()
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      const pages = [
        ...GODS.map((g) => ({
          kind: 'deus',
          entity: g,
          title: `Meu parente divino é ${g.nome} | Filhos do Destino`,
          description: `${g.dominio}. Faça o quiz e descubra qual deus é o seu parente divino em Filhos do Destino.`,
        })),
        ...ORGANIZATIONS.map((o) => ({
          kind: 'organizacao',
          entity: o,
          title: `Minha organização é ${o.nome} | Filhos do Destino`,
          description: `${o.foco.replace(/\.$/, '')}. Faça o quiz e descubra de qual organização você faria parte em Filhos do Destino.`,
        })),
      ]

      for (const { kind, entity, title, description } of pages) {
        const slug = String(entity.id).toLowerCase()
        const pageUrl = `${base}/resultado/${kind}/${slug}`
        const imageUrl = `${base}/og/${kind}/${slug}.png`
        const tags = [
          `<meta property="og:type" content="website" />`,
          `<meta property="og:site_name" content="Filhos do Destino" />`,
          `<meta property="og:locale" content="pt_BR" />`,
          `<meta property="og:title" content="${escapeHtml(title)}" />`,
          `<meta property="og:description" content="${escapeHtml(description)}" />`,
          `<meta property="og:url" content="${escapeHtml(pageUrl)}" />`,
          `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
          `<meta property="og:image:type" content="image/png" />`,
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
          `<meta property="og:image:alt" content="${escapeHtml(entity.nome)}" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
          `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
          `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
        ].join('\n    ')

        const html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
          .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${escapeHtml(description)}" />`)
          .replace('</head>', `    ${tags}\n  </head>`)

        const dir = join(outDir, 'resultado', kind, slug)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), html)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), resultPreviewPages()],
})
