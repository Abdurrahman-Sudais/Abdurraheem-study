import { cx } from '@/lib/cx'
import { STUDENT_NAME } from '@/lib/brand'

/** Logo/Mark: open book (primary) with a star (accent). Uses theme colours, so it adapts to dark mode. */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={className}>
      <path d="M7 24c8-1.6 16-.6 23.6 3.2V54C23 50.6 15 49.8 7 51z" className="fill-primary" />
      <path d="M57 24c-8-1.6-16-.6-23.6 3.2V54C41 50.6 49 49.8 57 51z" className="fill-primary" />
      <path
        d="M32 4.5L34.53 11.02L41.51 11.41L36.09 15.83L37.88 22.59L32 18.8L26.12 22.59L27.91 15.83L22.49 11.41L29.47 11.02Z"
        className="fill-rose"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex min-w-0 items-center gap-2', className)}>
      <LogoMark size={32} className="shrink-0" />
      {/* Long names shorten with "…" on very narrow phones instead of pushing the avatar off-screen. */}
      <span className="min-w-0 truncate text-h3">
        <span className="text-primary">{STUDENT_NAME}’s</span> <span className="text-ink">Prep Room</span>
      </span>
    </span>
  )
}
