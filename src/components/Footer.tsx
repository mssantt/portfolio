import { profile } from '../data'

export function Footer() {
  return (
    <footer className="border-t border-quartz bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-ink-soft">
        <p>
          <span className="font-display text-lg italic text-wine">MS</span>
          <span className="ml-3">{profile.fullName}</span>
        </p>
        <a href="#inicio" className="text-wine no-underline hover:underline">
          Voltar ao topo
        </a>
      </div>
    </footer>
  )
}
