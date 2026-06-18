import { Reveal } from './Reveal'

type HeroData = {
  badge?: string | null
  headline: string
  highlight?: string | null
  subheadline: string
  primaryCtaLabel?: string | null
  primaryCtaHref?: string | null
  secondaryCtaLabel?: string | null
  secondaryCtaHref?: string | null
}

// Splits the headline so the `highlight` phrase can be color-accented.
function renderHeadline(headline: string, highlight?: string | null) {
  if (!highlight || !headline.includes(highlight)) return headline
  const [before, after] = headline.split(highlight)
  return (
    <>
      {before}
      <span className="hero__highlight">{highlight}</span>
      {after}
    </>
  )
}

export function Hero({ data }: { data: HeroData }) {
  return (
    <section className="hero" id="top">
      <div className="hero__blob hero__blob--1" aria-hidden />
      <div className="hero__blob hero__blob--2" aria-hidden />
      <div className="hero__blob hero__blob--3" aria-hidden />
      <Reveal className="hero__inner">
        {data.badge ? <span className="hero__badge">{data.badge}</span> : null}
        <h1 className="hero__title">{renderHeadline(data.headline, data.highlight)}</h1>
        <p className="hero__sub">{data.subheadline}</p>
        <div className="hero__ctas">
          <a href={data.primaryCtaHref || '#waitlist'} className="btn">
            {data.primaryCtaLabel || 'Join the waitlist'}
          </a>
          <a href={data.secondaryCtaHref || '#demo'} className="btn btn--ghost">
            {data.secondaryCtaLabel || 'Try the live demo'}
          </a>
        </div>
      </Reveal>
    </section>
  )
}
