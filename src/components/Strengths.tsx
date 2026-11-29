import type { ReactNode } from 'react'
import type { StrengthIcon } from '../data'
import { strengths, traits } from '../data'
import { MaskTitle, Reveal } from './Reveal'

const icons: Record<StrengthIcon, ReactNode> = {
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <path d="M12 8.5 13.2 10.8 15.5 12l-2.3 1.2L12 15.5l-1.2-2.3L8.5 12l2.3-1.2L12 8.5Z" />
    </>
  ),
  heart: (
    <path d="M12 20s-7.5-4.6-7.5-10.1A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8.5 14h2.5" />
    </>
  ),
}

export function Strengths() {
  return (
    <section id="diferenciais" className="relative overflow-hidden bg-wine py-28 text-paper md:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-rose/40 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <MaskTitle
          lines={['O que levo para', 'a sua clínica']}
          className="max-w-3xl font-display text-[clamp(2.6rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.02em]"
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 90} className="bg-wine p-8">
              <svg
                viewBox="0 0 24 24"
                className="mb-8 h-9 w-9 text-petal"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {icons[item.icon]}
              </svg>
              <h3 className="font-display text-2xl">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/75">{item.text}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-14 flex flex-col gap-4 md:flex-row md:items-baseline md:gap-8">
          <h3 className="shrink-0 text-sm text-petal">Também possuo</h3>
          <ul className="flex flex-col gap-y-2 font-display text-2xl italic text-paper/90 md:flex-row md:flex-wrap md:gap-x-5 md:text-3xl">
            {traits.map((trait, i) => (
              <li key={trait} className="flex items-baseline gap-5">
                {trait.toLowerCase()}
                {i < traits.length - 1 && (
                  <span aria-hidden="true" className="hidden text-base not-italic text-petal md:inline">
                    ✦
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
