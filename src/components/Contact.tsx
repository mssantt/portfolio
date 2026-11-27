import { useEffect, useState } from 'react'
import { profile } from '../data'
import { MaskTitle, Reveal } from './Reveal'

export function Contact() {
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setToast('E-mail copiado')
    } catch {
      setToast(`Não foi possível copiar. O e-mail é ${profile.email}`)
    }
  }

  const rows = [
    {
      label: 'WhatsApp',
      value: profile.phoneDisplay,
      action: (
        <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className={actionClass}>
          Enviar mensagem
        </a>
      ),
    },
    {
      label: 'E-mail',
      value: profile.email,
      action: (
        <button type="button" onClick={copyEmail} className={actionClass}>
          Copiar e-mail
        </button>
      ),
    },
    {
      label: 'Instagram',
      value: profile.instagram,
      action: (
        <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" className={actionClass}>
          Abrir perfil
        </a>
      ),
    },
  ]

  return (
    <section id="contato" className="bg-blush">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-28 md:grid-cols-[1.1fr_0.9fr] md:gap-20 md:py-36">
        <div>
          <MaskTitle
            lines={['Vamos', 'conversar?']}
            className="font-display text-[clamp(3.4rem,9vw,7rem)] font-normal leading-[0.92] tracking-[-0.03em] text-ink"
          />
          <Reveal className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
            Estou disponível para estágio ou vaga em clínicas, spas e espaços de estética na região de
            Jaboatão e Recife. Se você tem uma oportunidade, adoraria conhecer sua equipe.
          </Reveal>
          <Reveal delay={120} className="mt-10">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-wine px-8 py-4 text-lg font-medium text-paper no-underline shadow-[0_14px_30px_-12px_rgba(110,38,67,0.6)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-rose"
            >
              Conversar no WhatsApp
            </a>
          </Reveal>
        </div>

        <ul className="self-end border-t border-petal/70">
          {rows.map((row, i) => (
            <Reveal
              as="li"
              key={row.label}
              delay={i * 90}
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-petal/70 py-6"
            >
              <div>
                <p className="text-sm text-ink-soft">{row.label}</p>
                <p className="break-all text-lg font-medium text-ink">{row.value}</p>
              </div>
              {row.action}
            </Reveal>
          ))}
          <Reveal as="li" className="pt-6 text-sm text-ink-soft">
            {profile.city}
          </Reveal>
        </ul>
      </div>

      <div aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[80]">
        {toast && (
          <p className="toast -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-5 py-3 text-sm text-paper shadow-lg">
            {toast}
          </p>
        )}
      </div>
    </section>
  )
}

const actionClass =
  'cursor-pointer rounded-full border border-wine/30 bg-paper px-4 py-2 text-sm font-medium text-wine no-underline transition-colors duration-300 hover:border-wine hover:bg-wine hover:text-paper'
