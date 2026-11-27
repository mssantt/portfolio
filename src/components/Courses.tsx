import { useId, useState } from 'react'
import { courses } from '../data'
import { MaskTitle, Reveal } from './Reveal'

const areaStyle: Record<string, string> = {
  Facial: 'bg-blush text-rose',
  Corporal: 'bg-quartz/60 text-wine',
  Regenerativa: 'bg-wine text-paper',
}

export function Courses() {
  const [open, setOpen] = useState(0)
  const baseId = useId()

  return (
    <section id="cursos" className="bg-gradient-to-b from-paper via-blush to-blush py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div className="md:sticky md:top-32 md:self-start">
          <MaskTitle
            lines={['Cursos e', 'especializações']}
            className="font-display text-[clamp(2.6rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.02em] text-ink"
          />
          <Reveal className="mt-6 max-w-sm text-lg leading-relaxed text-ink-soft">
            Além da graduação, busquei formação prática em protocolos faciais, corporais e nas
            terapias regenerativas mais recentes.
          </Reveal>
          <Reveal delay={120} className="mt-8 flex flex-wrap gap-2 text-sm">
            {Object.entries(areaStyle).map(([area, cls]) => (
              <span key={area} className={`rounded-full px-3 py-1 ${cls}`}>
                {area}
              </span>
            ))}
          </Reveal>
        </div>

        <ul className="border-t border-petal/60">
          {courses.map((course, i) => {
            const isOpen = open === i
            const panelId = `${baseId}-painel-${i}`
            const buttonId = `${baseId}-botao-${i}`
            return (
              <Reveal as="li" key={course.title} delay={i * 70} className="border-b border-petal/60">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full cursor-pointer items-center gap-5 py-6 text-left"
                  >
                    <span
                      className={`font-display text-[clamp(1.4rem,2.6vw,2rem)] leading-tight transition-colors duration-300 ${
                        isOpen ? 'text-wine' : 'text-ink group-hover:text-rose'
                      }`}
                    >
                      {course.title}
                    </span>
                    <span className={`ml-auto hidden shrink-0 rounded-full px-3 py-1 text-xs sm:inline ${areaStyle[course.area]}`}>
                      {course.area}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative ml-auto h-9 w-9 shrink-0 rounded-full border transition-all duration-500 sm:ml-0 ${
                        isOpen ? 'rotate-45 border-wine bg-wine text-paper' : 'border-petal text-wine group-hover:border-wine'
                      }`}
                    >
                      <span className="absolute left-1/2 top-1/2 h-px w-3.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                      <span className="absolute left-1/2 top-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-1/2 bg-current" />
                    </span>
                  </button>
                </h3>

                <div id={panelId} role="region" aria-labelledby={buttonId} className="acc-panel" data-open={isOpen}>
                  <div>
                    <div className="pb-8 pr-12">
                      <span className={`mb-3 inline-block rounded-full px-3 py-1 text-xs sm:hidden ${areaStyle[course.area]}`}>
                        {course.area}
                      </span>
                      <p className="max-w-xl leading-relaxed text-ink-soft">{course.text}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {course.topics.map((topic) => (
                          <li key={topic} className="rounded-full border border-petal/70 bg-paper px-3 py-1 text-sm text-ink">
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
