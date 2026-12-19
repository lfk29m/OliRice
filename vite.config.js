import { readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const { seo } = JSON.parse(readFileSync(new URL('./src/content/site.json', import.meta.url), 'utf8'))

function writeCrawlerFiles() {
  const siteUrl = seo.siteUrl.replace(/\/$/, '')
  const lastmod = new Date().toISOString().slice(0, 10)
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${lastmod}</lastmod>
  </url>
</urlset>
`
  const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`
  writeFileSync('dist/sitemap.xml', sitemap)
  writeFileSync('dist/robots.txt', robots)
}

export default defineConfig({
  plugins: [vue()],
  ssgOptions: {
    onFinished: writeCrawlerFiles
  }
})
