import { journey } from '../data'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { MaskTitle, Reveal } from './Reveal'

export function Journey() {
  const [listRef, progress] = useScrollProgress<HTMLOListElement>(0.65, 0.65)

  return (
    <section id="trajetoria" className="mx-auto grid max-w-6xl gap-14 px-6 py-28 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:py-36">
      <div className="md:sticky md:top-32 md:self-start">
        <MaskTitle
          lines={['Trajetória']}
          className="font-display text-[clamp(2.6rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.02em] text-ink"
        />
        <Reveal className="mt-6 max-w-sm text-lg leading-relaxed text-ink-soft">
          Ainda não trabalhei em cabine, mas cada experiência me preparou para o dia a dia de uma
          clínica de estética.
        </Reveal>
      </div>

      <ol ref={listRef} className="relative pl-10 md:pl-14">
        {/* linha que se preenche conforme a rolagem */}
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-quartz md:left-[11px]" />
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-2 w-px origin-top bg-gradient-to-b from-petal to-wine md:left-[11px]"
          style={{ height: 'calc(100% - 1rem)', transform: `scaleY(${progress})` }}
        />

        {journey.map((step, i) => {
          const reached = progress * journey.length > i + 0.15
          return (
            <li key={step.title} className="relative pb-16 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute -left-10 top-3 h-[15px] w-[15px] rounded-full border-2 transition-colors duration-500 md:-left-14 md:h-[23px] md:w-[23px] ${
                  reached ? 'border-wine bg-wine' : 'border-petal bg-paper'
                }`}
              />
              <Reveal>
                <p className="font-display text-6xl leading-none text-petal md:text-7xl">{step.year}</p>
                <h3 className="mt-3 text-2xl font-medium text-ink">{step.title}</h3>
                <p className="mt-1 text-sm text-rose">
                  {step.place}, {step.period}
                </p>
                <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">{step.text}</p>

                {step.gain && (
                  <div className="mt-6 max-w-xl rounded-2xl bg-blush p-5">
                    <p className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-wine">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z" />
                        <path d="M5 19 13 11" />
                      </svg>
                      Como isso agrega à estética
                    </p>
                    <p className="leading-relaxed text-ink">{step.gain}</p>
                  </div>
                )}
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
