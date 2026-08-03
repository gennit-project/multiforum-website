import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const textSection = z.object({
  title: z.string(),
  description: z.string()
})

const listSection = z.object({
  eyebrow: z.string(),
  title: z.string(),
  intro: z.string(),
  points: z.array(z.string())
})

export default defineContentConfig({
  collections: {
    landing: defineCollection({
      type: 'page',
      source: 'index.md',
      schema: z.object({
        hero: z.object({
          eyebrow: z.string(),
          title: z.string(),
          description: z.string()
        }),
        crossposting: listSection,
        downloads: textSection,
        wiki: textSection,
        calendar: textSection,
        moderation: listSection,
        plugins: textSection
      })
    })
  }
})
