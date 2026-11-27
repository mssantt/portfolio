import { useEffect, useRef, useState } from 'react'

/**
 * Progresso (0 a 1) de um elemento atravessando a tela.
 * Começa quando o topo do elemento passa `start` (fração da altura da janela)
 * e termina quando a base dele passa `end`.
 */
export function useScrollProgress<T extends HTMLElement>(start = 0.85, end = 0.5) {
  const ref = useRef<T>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const distance = vh * start - vh * end + rect.height
      const value = (vh * start - rect.top) / distance
      setProgress(Math.min(1, Math.max(0, value)))
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [start, end])

  return [ref, progress] as const
}

/** Progresso de leitura da página inteira (0 a 1). */
export function usePageProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return progress
}
