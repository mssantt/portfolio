import { facts, manifesto } from '../data'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { Reveal } from './Reveal'

/** Frase que "acende" palavra por palavra conforme a página rola. */
function ScrollLitText({ text }: { text: string }) {
  const [ref, progress] = useScrollProgress<HTMLParagraphElement>(0.9, 0.45)
  const words = text.split(' ')
  const lit = progress * words.length

  return (
    <p
      ref={ref}
      aria-label={text}
      className="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.18] tracking-[-0.01em] text-ink"
    >
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="transition-opacity duration-300 motion-reduce:!opacity-100"
          style={{ opacity: i < lit ? 1 : 0.16 }}
        >
          {word}{' '}
        </span>
      ))}
    </p>
  )
}

export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-6 py-28 md:py-36">
      <Reveal as="h2" className="mb-10 text-base font-medium text-rose">
        Sobre mim
      </Reveal>

      <ScrollLitText text={manifesto} />

      <div className="mt-20 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
        <Reveal className="space-y-5 text-lg leading-relaxed text-ink-soft">
          <p>
            Tenho 22 anos e moro em Jaboatão dos Guararapes. Antes da graduação, passei pela
            recepção de um hospital, de uma clínica de fisioterapia e por vendas. Foi nesses lugares
            que aprendi o que um bom atendimento exige: escuta, organização e respeito ao tempo de
            cada pessoa.
          </p>
          <p>
            Hoje estudo para aplicar técnicas faciais e corporais com segurança, sempre com foco no
            bem-estar e na autoestima de quem confia no meu trabalho.
          </p>
        </Reveal>

        <dl className="divide-y divide-quartz border-y border-quartz">
          {facts.map((fact, i) => (
            <Reveal key={fact.label} delay={i * 90} className="grid grid-cols-[8rem_1fr] gap-4 py-4">
              <dt className="text-sm text-ink-soft">{fact.label}</dt>
              <dd className="font-medium text-ink">{fact.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
