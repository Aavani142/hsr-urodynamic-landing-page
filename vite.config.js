import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { FAQS } from './src/data/faqs.js'

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Adds the FAQs to index.html from the same data the FAQ section renders, so they never drift apart:
 * FAQPage structured data (JSON-LD) in the head, and the questions and answers as plain HTML in a
 * <noscript>, because the visible accordion is rendered by JavaScript and is not in the HTML source.
 */
function faqHtml() {
  return {
    name: 'faq-html',
    transformIndexHtml() {
      const data = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a.join(' ') },
        })),
      }
      return [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(data),
          injectTo: 'head',
        },
        {
          tag: 'noscript',
          children: [
            '<h2>Frequently Asked Questions About Urodynamic Tests</h2>',
            ...FAQS.map(({ q, a }) => `<h3>${escapeHtml(q)}</h3>${a.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`),
          ].join('\n'),
          injectTo: 'body',
        },
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), faqHtml()],
})
