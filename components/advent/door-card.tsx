'use client'

import { motion, useAnimationControls, useReducedMotion } from 'framer-motion'
import { Check, Lock, Search } from 'lucide-react'
import type { AdventDay } from '@/lib/advent-data'
import { TYPE_LABELS } from '@/lib/advent-data'
import { cn } from '@/lib/utils'
import { TypeIcon } from './type-icon'

export type DoorStatus = 'locked' | 'available' | 'opened'

type DoorCardProps = {
  item: AdventDay
  status: DoorStatus
  isToday: boolean
  onOpen: (day: number) => void
  onLocked: () => void
}

export function DoorCard({ item, status, isToday, onOpen, onLocked }: DoorCardProps) {
  const controls = useAnimationControls()
  const reduceMotion = useReducedMotion()
  const isOpened = status === 'opened'

  const handleClick = () => {
    if (status === 'locked') {
      if (!reduceMotion) {
        controls.start({
          x: [0, -9, 9, -7, 7, -3, 3, 0],
          transition: { duration: 0.5, ease: 'easeInOut' },
        })
      }
      onLocked()
      return
    }
    onOpen(item.day)
  }

  const statusLabel =
    status === 'locked' ? 'закрыто' : status === 'opened' ? 'раскрыто' : 'доступно'

  return (
    <motion.button
      type="button"
      animate={controls}
      onClick={handleClick}
      aria-label={`День ${item.day}, ${statusLabel}${isOpened ? `: ${item.title}` : ''}`}
      className={cn(
        'group relative aspect-[4/5] w-full rounded-xl text-left [perspective:900px]',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-glow',
        status === 'locked' && 'cursor-not-allowed',
      )}
    >
      {/* Interior revealed behind the door */}
      <div
        className={cn(
          'absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border p-3 text-center',
          'border-amber-glow/40 bg-[radial-gradient(circle_at_50%_40%,rgb(244_185_66/0.22),transparent_70%)] bg-night transition-opacity duration-300',
          isOpened ? 'opacity-100' : 'opacity-0',
        )}
        aria-hidden={!isOpened}
      >
        <span className="relative flex size-11 items-center justify-center rounded-full bg-amber-glow/15 text-amber-glow">
          <TypeIcon type={item.type} className="size-6" />
          <span className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-neon text-night">
            <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
        </span>
        <span className="text-[10px] tracking-[0.2em] text-neon uppercase">
          {TYPE_LABELS[item.type]}
        </span>
        <span className="line-clamp-2 text-xs leading-snug text-foreground/80">
          {item.title.replace(/^Дело № \d+:\s*/, '')}
        </span>
      </div>

      {/* The door */}
      <motion.div
        initial={false}
        animate={{ rotateY: isOpened ? -78 : 0 }}
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 70, damping: 14 }}
        style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
        className={cn(
          'absolute inset-0 flex flex-col justify-between rounded-xl border p-3 transition-colors',
          'bg-[linear-gradient(160deg,#25335a_0%,#1c2541_55%,#141c36_100%)]',
          status === 'locked' && 'border-white/5 bg-[linear-gradient(160deg,#18213d_0%,#131a31_100%)] *:opacity-50',
          status === 'available' && 'door-available border-amber-glow/70',
          status === 'opened' && 'pointer-events-none border-amber-glow/30 shadow-2xl',
        )}
      >
        <div className="flex items-start justify-between">
          <span className="rounded-sm border border-amber-glow/30 px-1.5 py-0.5 text-[9px] tracking-[0.18em] text-amber-glow/80 uppercase">
            Улика
          </span>
          {status === 'locked' ? (
            <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
          ) : (
            <Search
              className="size-4 text-amber-glow transition-transform group-hover:scale-125 group-hover:-rotate-12"
              aria-hidden="true"
            />
          )}
        </div>

        <span
          className={cn(
            'font-serif text-5xl leading-none font-black sm:text-6xl',
            status === 'available'
              ? 'text-amber-glow [text-shadow:0_0_18px_rgb(244_185_66/0.55)]'
              : 'text-foreground/70',
          )}
        >
          {item.day}
        </span>

        <div className="flex items-center justify-between">
          <span className="text-[10px] tracking-wider text-muted-foreground uppercase">
            декабря
          </span>
          {isToday && status !== 'locked' && (
            <span className="rounded-full bg-neon px-2 py-0.5 text-[9px] font-semibold tracking-wider text-night uppercase">
              Сегодня
            </span>
          )}
        </div>

        {/* Door knob */}
        <span
          aria-hidden="true"
          className="absolute top-1/2 right-2 size-1.5 -translate-y-1/2 rounded-full bg-amber-glow/60"
        />
      </motion.div>
    </motion.button>
  )
}
