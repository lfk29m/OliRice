import { useHead } from '@unhead/vue'
import site from './content/site.json'

const { seo } = site

const absolute = (path) => new URL(path, seo.siteUrl).href

function toE164(tel) {
  const digits = tel.replace(/^tel:/, '').replace(/\D/g, '')
  return digits.startsWith('0') ? `+886${digits.slice(1)}` : `+${digits}`
}

function buildJsonLd() {
  const { business } = seo
  const phone = site.contact.items.find((i) => i.url.startsWith('tel:'))
  const sameAs = site.contact.items.filter((i) => i.url.startsWith('http')).map((i) => i.url)
  const address = Object.fromEntries(Object.entries(business.address).filter(([, v]) => v))

  return {
    '@context': 'https://schema.org',
    '@type': business.type,
    name: site.shopName,
    description: seo.description,
    url: seo.siteUrl,
    image: absolute(seo.ogImage),
    servesCuisine: business.servesCuisine,
    areaServed: business.areaServed,
    priceRange: business.priceRange,
    ...(phone && { telephone: toE164(phone.url) }),
    ...(Object.keys(address).length && {
      address: { '@type': 'PostalAddress', addressCountry: 'TW', ...address }
    }),
    ...(sameAs.length && { sameAs })
  }
}

export function useSeo() {
  useHead({
    title: seo.title,
    htmlAttrs: { lang: 'zh-Hant-TW' },
    link: [{ rel: 'canonical', href: seo.siteUrl }],
    meta: [
      { name: 'description', content: seo.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'zh_TW' },
      { property: 'og:site_name', content: site.shopName },
      { property: 'og:title', content: seo.title },
      { property: 'og:description', content: seo.description },
      { property: 'og:url', content: seo.siteUrl },
      { property: 'og:image', content: absolute(seo.ogImage) },
      { name: 'twitter:card', content: 'summary_large_image' }
    ],
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(buildJsonLd()) }]
  })
}
