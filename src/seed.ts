import 'dotenv/config'
import { getPayload } from 'payload'
import config from './payload.config'

import {
  heroDefaults,
  featuresDefaults,
  howItWorksDefaults,
  plansDefaults,
  faqsDefaults,
  footerDefaults,
} from './lib/defaults'

// Populates Payload globals + collections with the built-in FlashCut content.
// Run with:  pnpm seed
// Collections are only seeded when empty, so it is safe to re-run.
async function seed() {
  const payload = await getPayload({ config: await config })

  payload.logger.info('Seeding globals…')
  await payload.updateGlobal({ slug: 'hero', data: heroDefaults })
  await payload.updateGlobal({ slug: 'how-it-works', data: howItWorksDefaults })
  await payload.updateGlobal({ slug: 'footer', data: footerDefaults })

  const seedCollection = async (
    collection: 'features' | 'plans' | 'faqs',
    rows: Record<string, unknown>[],
  ) => {
    const { totalDocs } = await payload.count({ collection })
    if (totalDocs > 0) {
      payload.logger.info(`Skipping ${collection} (already has ${totalDocs} docs)`)
      return
    }
    payload.logger.info(`Seeding ${collection}…`)
    for (let i = 0; i < rows.length; i++) {
      await payload.create({
        collection,
        data: { ...rows[i], order: i },
      } as Parameters<typeof payload.create>[0])
    }
  }

  await seedCollection('features', featuresDefaults)
  await seedCollection('plans', plansDefaults)
  await seedCollection('faqs', faqsDefaults)

  payload.logger.info('✅ Seed complete.')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
