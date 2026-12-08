import { asset } from '../../lib/asset'
import { cn } from '../../lib/cn'

interface LogoTileProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
}

/** Logos are made for light backgrounds, so the tile stays white in both themes. */
export function LogoTile({ src, alt, className, imgClassName }: LogoTileProps) {
  return (
    <span
      className={cn(
        'no-print flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04)]',
        className,
      )}
    >
      <img src={asset(src)} alt={alt} loading="lazy" decoding="async" className={cn('h-full w-full min-h-0 min-w-0 object-contain', imgClassName)} />
    </span>
  )
}
