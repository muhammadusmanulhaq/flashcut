import { getPayload } from 'payload'
import config from '@/payload.config'
import './styles.css'

import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { Demo } from '@/components/Demo'
import { Features } from '@/components/Features'
import { HowItWorks } from '@/components/HowItWorks'
import { Pricing } from '@/components/Pricing'
import { Faq } from '@/components/Faq'
import { Waitlist } from '@/components/Waitlist'
import { Footer } from '@/components/Footer'

import {
  heroDefaults,
  featuresDefaults,
  howItWorksDefaults,
  plansDefaults,
  faqsDefaults,
  footerDefaults,
} from '@/lib/defaults'

// Rendered per-request so a build doesn't require a live database.
export const dynamic = 'force-dynamic'

async function loadContent() {
  try {
    const payload = await getPayload({ config: await config })
    const [hero, how, footer, features, plans, faqs] = await Promise.all([
      payload.findGlobal({ slug: 'hero' }).catch(() => null),
      payload.findGlobal({ slug: 'how-it-works' }).catch(() => null),
      payload.findGlobal({ slug: 'footer' }).catch(() => null),
      payload.find({ collection: 'features', sort: 'order', limit: 50 }).catch(() => null),
      payload.find({ collection: 'plans', sort: 'order', limit: 20 }).catch(() => null),
      payload.find({ collection: 'faqs', sort: 'order', limit: 50 }).catch(() => null),
    ])
    return {
      hero,
      how,
      footer,
      features: features?.docs ?? [],
      plans: plans?.docs ?? [],
      faqs: faqs?.docs ?? [],
    }
  } catch {
    return null
  }
}

export default async function HomePage() {
  const data = await loadContent()

  // Use Payload data when present, otherwise fall back to built-in defaults.
  const hero = data?.hero?.headline ? data.hero : heroDefaults
  const how = data?.how?.steps?.length ? data.how : howItWorksDefaults
  const footer = data?.footer?.copyright ? data.footer : footerDefaults
  const features = data?.features?.length ? data.features : featuresDefaults
  const plans = data?.plans?.length ? data.plans : plansDefaults
  const faqs = data?.faqs?.length ? data.faqs : faqsDefaults

  return (
    <>
      <Nav />
      <main>
        <Hero data={hero as never} />
        <Demo />
        <Features items={features as never} />
        <HowItWorks data={how as never} />
        <Pricing plans={plans as never} />
        <Faq items={faqs as never} />
        <Waitlist />
      </main>
      <Footer data={footer as never} />
    </>
  )
}
