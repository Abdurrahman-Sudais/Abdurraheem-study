import { useId } from 'react'
import { cx } from '@/lib/cx'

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

/** The app icon itself: navy tile, white book, gold star. Same artwork as the home-screen icon and brand files. */
export function AppIcon({ size = 32, className }: { size?: number; className?: string }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <radialGradient id={`${id}t`} cx="20%" cy="10%" r="120%">
          <stop offset="0" stopColor="#3B63D6" />
          <stop offset=".7" stopColor="#132A6B" />
        </radialGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#${id}t)`} />
      <rect x=".5" y=".5" width="63" height="63" rx="13.5" fill={`url(#${id}s)`} stroke="#fff" strokeOpacity=".18" />
      <g transform="translate(10.9 12.2) scale(.66)">
        <path d="M7 24c8-1.6 16-.6 23.6 3.2V54C23 50.6 15 49.8 7 51z" fill="#fff" />
        <path d="M57 24c-8-1.6-16-.6-23.6 3.2V54C41 50.6 49 49.8 57 51z" fill="#fff" />
        <path d="M32 4.5L34.53 11.02L41.51 11.41L36.09 15.83L37.88 22.59L32 18.8L26.12 22.59L27.91 15.83L22.49 11.41L29.47 11.02Z" fill="#F6B23C" />
      </g>
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex min-w-0 items-center gap-2', className)}>
      <AppIcon size={34} className="shrink-0 rounded-[9px] shadow-sm" />
      {/* Long names shorten with "…" on very narrow phones instead of pushing the avatar off-screen. */}
      <span className="min-w-0 truncate text-h3">
        <span className="text-ink">Prep</span> <span className="text-primary">Room</span>
      </span>
    </span>
  )
}
