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
    profile: defineCollection({
      label: 'Profile',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        firstName: z.string().min(1),
        middleName: z.string().min(1),
        lastName: z.string().min(1),
        role: z.string().min(1),
        location: z.string().min(1),
        age: z.number(),
        gradYear: z.string().min(1),
        school: z.string().min(1),
        goal: z.string().min(1),
        tagline: z.string().min(1),
        github: fields.url(),
        githubHandle: z.string().min(1),
        facebook: fields.url(),
        linkedin: fields.url(),
        jobstreet: fields.url(),
        telegram: fields.url(),
        email: fields.email(),
        heroImage: fields.image(),
        aboutImage: fields.image(),
        resume: fields.url(),
      }),
    }),
    gallery: defineCollection({
      label: 'Project highlights',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        caption: z.string().min(1),
        image: fields.image(),
        status: z.enum(['draft', 'published']).default('published'),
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
        facebook: fields.url().optional(),
        jobstreet: fields.url().optional(),
        telegram: fields.url().optional(),
        resume: fields.url().optional(),
      }),
    }),
  },
})
