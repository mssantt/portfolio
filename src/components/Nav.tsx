import { useEffect, useState } from 'react'
import { nav, profile } from '../data'
import { useActiveSection } from '../hooks/useActiveSection'
import { usePageProgress } from '../hooks/useScrollProgress'

const sectionIds = ['inicio', ...nav.map((item) => item.id)]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)
  const progress = usePageProgress()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      {/* progresso de leitura */}
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px]">
        <div
          className="h-full origin-left bg-gradient-to-r from-petal via-rose to-wine"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className="fixed inset-x-0 top-3 z-50 px-4">
        <nav
          aria-label="Principal"
          className={`mx-auto flex items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? 'max-w-3xl border border-quartz bg-paper/80 py-2 pl-5 pr-2 shadow-[0_10px_40px_-12px_rgba(110,38,67,0.25)] backdrop-blur-lg'
              : 'max-w-6xl border border-transparent py-3 pl-2 pr-0'
          }`}
        >
          <a
            href="#inicio"
            className="font-display text-2xl italic text-wine no-underline"
            aria-label="Milleny Santos, voltar ao início"
          >
            MS
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative block rounded-full px-4 py-2 text-sm no-underline transition-colors duration-300 ${
                      isActive ? 'bg-blush text-wine' : 'text-ink-soft hover:text-wine'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-wine px-5 py-2.5 text-sm font-medium text-paper no-underline transition-colors hover:bg-rose md:inline-block"
          >
            Falar comigo
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu-celular"
            className="rounded-full border border-quartz bg-paper/80 px-5 py-2 text-sm font-medium text-wine backdrop-blur md:hidden"
          >
            Menu
          </button>
        </nav>
      </header>

      {/* Menu de tela cheia no celular */}
      <div
        id="menu-celular"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-open={open}
        className={`fixed inset-0 z-[70] flex flex-col bg-blush px-6 pb-10 pt-5 transition-[opacity,visibility] duration-400 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl italic text-wine">MS</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full border border-petal px-5 py-2 text-sm font-medium text-wine"
          >
            Fechar
          </button>
        </div>

        <ul className="mt-auto flex flex-col gap-2">
          {nav.map((item, i) => (
            <li key={item.id} className="overlay-link" style={{ transitionDelay: open ? `${80 + i * 60}ms` : '0ms' }}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="block font-display text-5xl leading-tight text-ink no-underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div
          className="overlay-link mt-10 border-t border-quartz pt-6 text-sm text-ink-soft"
          style={{ transitionDelay: open ? '420ms' : '0ms' }}
        >
          <p>{profile.phoneDisplay}</p>
          <p>{profile.email}</p>
        </div>
      </div>
    </>
  )
}
