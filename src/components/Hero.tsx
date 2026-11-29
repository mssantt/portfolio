import { profile, treatments } from '../data'

function RotatingSeal() {
  return (
    <div className="absolute -bottom-6 -left-8 h-32 w-32 rounded-full bg-paper p-1.5 shadow-[0_12px_40px_-12px_rgba(110,38,67,0.35)] md:-left-12 md:h-36 md:w-36">
      <svg viewBox="0 0 120 120" className="spin-slow h-full w-full text-rose" aria-hidden="true">
        <defs>
          <path id="seal-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-current font-sans text-[10.2px] font-medium uppercase tracking-[0.2em]">
          <textPath href="#seal-circle" textLength="286">
            Estética ✦ Cosmética ✦ Autoestima ✦
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center text-2xl text-wine">✦</span>
    </div>
  )
}

function Marquee() {
  const items = [...treatments, ...treatments]
  return (
    <div aria-hidden="true" className="marquee relative overflow-hidden border-y border-quartz bg-blush py-4">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl italic text-wine md:text-3xl">
            {item}
            <span className="text-base not-italic text-petal">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="inicio" className="relative">
      <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-6 pb-16 pt-32 md:grid-cols-[1.25fr_0.75fr] md:pt-28">
        <div>
          <p className="load-fade mb-6 inline-flex items-center gap-3 rounded-full border border-quartz bg-paper px-4 py-1.5 text-sm text-ink-soft">
            <span className="pulse relative h-2 w-2 rounded-full bg-rose text-rose" />
            Aberta a oportunidades em clínicas de estética
          </p>

          <h1 className="load-in font-display text-[clamp(3.6rem,11vw,8.5rem)] font-normal leading-[0.9] tracking-[-0.03em] text-ink">
            <span className="mask-line">
              <span>Milleny</span>
            </span>
            <span className="mask-line">
              <span className="pl-[0.6em] italic text-rose">Santos</span>
            </span>
          </h1>

          <p
            className="load-fade mt-8 max-w-lg text-lg leading-relaxed text-ink-soft"
            style={{ animationDelay: '0.35s' }}
          >
            Estudante de Estética e Cosmética na Faculdade Cespu Europa, com cursos em limpeza de
            pele, peelings, drenagem linfática e estética regenerativa.
          </p>

          <div
            className="load-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            style={{ animationDelay: '0.5s' }}
          >
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-wine px-7 py-4 font-medium text-paper no-underline shadow-[0_14px_30px_-12px_rgba(110,38,67,0.6)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-rose"
            >
              Conversar no WhatsApp
            </a>
            <a
              href="#cursos"
              className="border-b border-petal pb-1 font-medium text-wine no-underline transition-colors hover:border-wine"
            >
              Conhecer meus cursos
            </a>
          </div>
        </div>

        {/* Arco com monograma: elemento-assinatura */}
        <figure className="relative mx-auto w-[min(78%,20rem)] md:w-full md:max-w-[22rem]" aria-hidden="true">
          <div className="arch-in rounded-t-full rounded-b-3xl border border-petal p-2.5">
            <div className="relative flex aspect-[3/4.1] flex-col items-center justify-center overflow-hidden rounded-t-full rounded-b-2xl bg-[radial-gradient(120%_70%_at_50%_0%,#fff_0%,transparent_60%),linear-gradient(180deg,var(--color-blush)_0%,var(--color-quartz)_65%,var(--color-petal)_100%)]">
              <span className="font-display text-[clamp(6rem,14vw,9.5rem)] italic leading-none text-rose">MS</span>
              <span className="mt-3 text-sm tracking-wide text-wine">Estética &amp; Cosmética</span>
            </div>
          </div>
          <RotatingSeal />
        </figure>
      </div>

      <Marquee />
    </section>
  )
}
