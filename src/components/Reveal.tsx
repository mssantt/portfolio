import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

interface RevealProps {
  as?: ElementType
  children: ReactNode
  className?: string
  /** atraso em milissegundos, para entradas em sequência */
  delay?: number
  variant?: 'up' | 'fade'
}

export function Reveal({ as: Tag = 'div', children, className = '', delay = 0, variant = 'up' }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>()
  const style: CSSProperties | undefined = delay ? { transitionDelay: `${delay}ms` } : undefined

  return (
    <Tag
      ref={ref}
      style={style}
      className={`reveal ${variant === 'fade' ? 'reveal-fade' : ''} ${inView ? 'is-in' : ''} ${className}`}
    >
      {children}
    </Tag>
  )
}

/** Título cujas linhas sobem de dentro de uma máscara ao entrar na tela. */
export function MaskTitle({
  lines,
  className = '',
  as: Tag = 'h2',
}: {
  lines: string[]
  className?: string
  as?: ElementType
}) {
  const [ref, inView] = useInView<HTMLElement>()

  return (
    <Tag ref={ref} className={`${inView ? 'is-in' : ''} ${className}`}>
      {lines.map((line, i) => (
        <span key={line} className="mask-line">
          <span style={{ transitionDelay: `${i * 110}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}
