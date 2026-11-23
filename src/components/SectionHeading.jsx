import { cn } from '../lib/utils'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'md:flex-col md:items-center md:text-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="h-section mt-3 text-[var(--text)]">{title}</h2>
        {description && <p className="lede mt-4 text-[15px]">{description}</p>}
      </div>
      {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
    </div>
  )
}
