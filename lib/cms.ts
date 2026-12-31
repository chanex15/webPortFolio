import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getPublishedProjects() {
  const entries = await cms.getEntries('projects')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry, index) => {
      const url = entry.data.url

      return {
        index: String(index + 1).padStart(2, '0'),
        name: entry.title,
        category: entry.data.category,
        url,
        domain: new URL(url).hostname,
        image: entry.data.image ?? '',
        blurb: entry.data.description ?? '',
        tags: entry.data.tags,
      }
    })
}
