import { z } from 'zod'
import {
  defaultSchema,
  defineCollection,
  defineConfig,
  fields,
} from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects',
      schema: defaultSchema.extend({
        category: z.enum(['pure-code', 'wordpress', 'system-admin']).default('pure-code'),
        url: fields.url(),
        order: z.number().default(0),
      }),
    }),
    contact: defineCollection({
      label: 'Contact details',
      body: false,
      titleField: 'label',
      schema: z.object({
        label: z.string().default('Contact details'),
        email: fields.email().optional(),
        location: z.string().optional(),
        github: fields.url().optional(),
        linkedin: fields.url().optional(),
        website: fields.url().optional(),
      }),
    }),
  },
})
