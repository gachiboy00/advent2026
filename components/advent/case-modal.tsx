'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Gift, Lightbulb, Ticket, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { AdventDay } from '@/lib/advent-data'
import { TYPE_LABELS } from '@/lib/advent-data'
import { cn } from '@/lib/utils'
import { TypeIcon } from './type-icon'

type CaseModalProps = {
  item: AdventDay | null
  couponUsed: boolean
  onActivateCoupon: (day: number) => void
  onClose: () => void
}

export function CaseModal({ item, couponUsed, onActivateCoupon, onClose }: CaseModalProps) {
  return (
    <AnimatePresence>
      {item && (
        <CaseModalContent
          key={item.day}
          item={item}
          couponUsed={couponUsed}
          onActivateCoupon={onActivateCoupon}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  )
}

function CaseModalContent({
  item,
  couponUsed,
  onActivateCoupon,
  onClose,
}: CaseModalProps & { item: AdventDay }) {
  const [hintOpen, setHintOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = `case-title-${item.day}`

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        type="button"
        aria-label="Закрыть папку с делом"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-night/90"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ y: 40, rotateX: 12, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, rotateX: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        className="relative w-full max-w-xl"
      >
        {/* Folder tab */}
        <div className="ml-6 inline-flex items-center gap-2 rounded-t-lg bg-[#d9c69a] px-4 pt-2 pb-1.5 text-xs font-semibold tracking-[0.18em] text-paper-ink uppercase">
          Папка с делом № {String(item.day).padStart(2, '0')}
        </div>

        <div className="paper-texture relative max-h-[82vh] overflow-y-auto rounded-xl rounded-tl-none p-6 text-paper-ink shadow-[0_30px_80px_rgb(0_0_0/0.6)] sm:p-8">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="absolute top-4 right-4 rounded-full p-1.5 text-paper-ink/70 transition hover:bg-paper-ink/10 hover:text-paper-ink focus-visible:outline-2 focus-visible:outline-stamp"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 right-6 rotate-[-12deg] rounded border-[3px] border-stamp/70 px-3 py-1 text-xs font-bold tracking-[0.25em] text-stamp/70 uppercase sm:top-16"
          >
            Совершенно секретно
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-ink px-3 py-1 text-xs font-semibold tracking-wider text-paper uppercase">
              <TypeIcon type={item.type} className="size-3.5" />
              {TYPE_LABELS[item.type]}
            </span>
            <span className="text-xs tracking-wider text-paper-ink/60 uppercase">
              {item.day} декабря
            </span>
          </div>

          <h2
            id={titleId}
            className="mt-5 pr-10 font-serif text-3xl leading-tight font-bold text-balance sm:text-4xl"
          >
            {item.title}
          </h2>

          <div className="my-5 h-px bg-[repeating-linear-gradient(90deg,rgb(42_33_24/0.4)_0_6px,transparent_6px_12px)]" />

          <p className="text-[15px] leading-relaxed whitespace-pre-line">{item.description}</p>

          <div className="mt-6 flex items-start gap-3 rounded-lg border border-paper-ink/20 bg-white/40 p-4">
            <Gift className="mt-0.5 size-5 shrink-0 text-stamp" aria-hidden="true" />
            <div>
              <p className="text-[11px] tracking-[0.18em] text-paper-ink/60 uppercase">
                Вещественное доказательство
              </p>
              <p className="mt-1 font-serif text-lg font-bold">{item.reward}</p>
            </div>
          </div>

          {item.type === 'coupon' && (
            <div className="mt-4">
              {couponUsed ? (
                <div className="flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-stamp/60 py-3 text-sm font-bold tracking-[0.2em] text-stamp uppercase">
                  <Ticket className="size-4" aria-hidden="true" />
                  Купон погашен
                </div>
              ) : (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onActivateCoupon(item.day)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-stamp py-3 text-sm font-semibold text-white shadow-md transition hover:bg-stamp/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stamp"
                >
                  <Ticket className="size-4" aria-hidden="true" />
                  Активировать купон
                </motion.button>
              )}
            </div>
          )}

          <div className="mt-4">
            <button
              type="button"
              onClick={() => setHintOpen((v) => !v)}
              aria-expanded={hintOpen}
              aria-controls={`hint-${item.day}`}
              className="flex w-full items-center justify-between rounded-lg border border-paper-ink/25 px-4 py-3 text-sm font-semibold transition hover:bg-paper-ink/5 focus-visible:outline-2 focus-visible:outline-stamp"
            >
              <span className="flex items-center gap-2">
                <Lightbulb className="size-4 text-[#b07a10]" aria-hidden="true" />
                {hintOpen ? 'Спрятать подсказку' : 'Взять подсказку'}
              </span>
              <ChevronDown
                className={cn('size-4 transition-transform', hintOpen && 'rotate-180')}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {hintOpen && (
                <motion.div
                  id={`hint-${item.day}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="mt-2 rounded-lg bg-[#f7d77a]/50 px-4 py-3 text-sm leading-relaxed">
                    {item.hint}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
