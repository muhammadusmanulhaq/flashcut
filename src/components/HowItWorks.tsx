import { Reveal } from './Reveal'

type Step = { emoji?: string | null; title: string; description: string }

type HowData = {
  heading?: string | null
  subheading?: string | null
  steps: Step[]
}

export function HowItWorks({ data }: { data: HowData }) {
  return (
    <section className="section section--alt" id="how">
      <Reveal>
        <p className="eyebrow">How it works</p>
        <h2 className="section__title">{data.heading || 'From video to gist in three taps'}</h2>
        {data.subheading ? <p className="section__lead">{data.subheading}</p> : null}
      </Reveal>
      <div className="steps">
        {data.steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08} className="step">
            <div className="step__num">{i + 1}</div>
            <span className="step__emoji" aria-hidden>{s.emoji || '🎬'}</span>
            <h3 className="step__title">{s.title}</h3>
            <p className="step__desc">{s.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
