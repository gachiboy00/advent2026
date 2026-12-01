'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, FlaskConical, RotateCcw, Unlock } from 'lucide-react'
import { cn } from '@/lib/utils'

type DevPanelProps = {
  open: boolean
  onToggle: (open: boolean) => void
  unlockAll: boolean
  onUnlockAll: (value: boolean) => void
  mockDay: number | null
  onMockDay: (day: number | null) => void
  onReset: () => void
}

export function DevPanel({
  open,
  onToggle,
  unlockAll,
  onUnlockAll,
  mockDay,
  onMockDay,
  onReset,
}: DevPanelProps) {
  return null
  return (
    <footer className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-10 pb-24 sm:px-6">
      <div className="flex flex-col items-center gap-4 border-t border-white/10 pt-6">
        <p className="text-center text-xs text-muted-foreground">
          Бюро частных расследований «Мандарин и лапки» · Декабрь
        </p>
        <button
          type="button"
          onClick={() => onToggle(!open)}
          aria-expanded={open}
          aria-controls="dev-panel"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[11px] tracking-wider text-muted-foreground uppercase transition hover:border-neon/50 hover:text-neon focus-visible:outline-2 focus-visible:outline-neon"
        >
          <FlaskConical className="size-3.5" aria-hidden="true" />
          Режим детектива (Тестирование)
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.section
              id="dev-panel"
              aria-label="Панель тестирования"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full max-w-2xl overflow-hidden"
            >
              <div className="grid gap-3 rounded-xl border border-neon/25 bg-slate-deep/80 p-4 backdrop-blur sm:grid-cols-3">
                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg bg-night/60 px-3 py-3 text-sm">
                  <span className="flex items-center gap-2">
                    <Unlock className="size-4 text-neon" aria-hidden="true" />
                    Открыть все 31
                  </span>
                  <span className="relative inline-flex">
                    <input
                      type="checkbox"
                      role="switch"
                      checked={unlockAll}
                      onChange={(e) => onUnlockAll(e.target.checked)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-5 w-9 rounded-full bg-white/15 transition peer-checked:bg-neon peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-neon',
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-0.5 left-0.5 size-4 rounded-full bg-foreground transition peer-checked:translate-x-4 peer-checked:bg-night"
                    />
                  </span>
                </label>

                <label className="flex flex-col gap-1.5 rounded-lg bg-night/60 px-3 py-2 text-sm">
                  <span className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CalendarDays className="size-3.5 text-neon" aria-hidden="true" />
                    Симуляция даты
                  </span>
                  <select
                    value={mockDay ?? ''}
                    onChange={(e) => onMockDay(e.target.value ? Number(e.target.value) : null)}
                    className="rounded-md border border-white/10 bg-slate-deep px-2 py-1.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-neon"
                  >
                    <option value="">Реальная дата</option>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                      <option key={d} value={d}>
                        {d} декабря
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  onClick={onReset}
                  className="flex items-center justify-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-3 text-sm text-[#ff9b9e] transition hover:bg-destructive/20 focus-visible:outline-2 focus-visible:outline-destructive"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Сбросить прогресс
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </footer>
  )
}
