import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'
import { profile } from '@/lib/portfolio-data'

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

export async function getProfile() {
  const entry = await cms.getEntry('profile', 'profile')
  return entry?.data ?? profile
}

export async function getPublishedGallery() {
  const entries = await cms.getEntries('gallery')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({
      title: entry.data.title,
      caption: entry.data.caption,
      image: entry.data.image,
      order: entry.data.order,
    }))
}
