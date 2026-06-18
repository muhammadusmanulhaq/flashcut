import { Reveal } from './Reveal'

type Feature = {
  title: string
  description: string
  emoji?: string | null
  span?: string | null
}

export function Features({ items }: { items: Feature[] }) {
  return (
    <section className="section" id="features">
      <Reveal>
        <p className="eyebrow">What it does</p>
        <h2 className="section__title">Everything you need to skip the scrubbing</h2>
      </Reveal>
      <div className="bento">
        {items.map((f, i) => (
          <Reveal
            key={f.title}
            delay={i * 0.05}
            className={`bento__card ${f.span === 'wide' ? 'bento__card--wide' : ''}`}
          >
            <span className="bento__emoji" aria-hidden>{f.emoji || '✨'}</span>
            <h3 className="bento__title">{f.title}</h3>
            <p className="bento__desc">{f.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
