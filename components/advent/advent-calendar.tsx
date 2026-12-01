'use client'

import confetti from 'canvas-confetti'
import { useCallback, useEffect, useRef, useState } from 'react'
import { adventDays } from '@/lib/advent-data'
import { useAdventProgress } from '@/lib/use-advent-progress'
import { CalendarHeader } from './calendar-header'
import { CaseModal } from './case-modal'
import { DevPanel } from './dev-panel'
import { DoorCard, type DoorStatus } from './door-card'
import { Snowfall } from './snowfall'
import { Toast, type ToastMessage } from './toast'

function celebrate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const colors = ['#f4b942', '#6fffe9', '#e8eef7', '#c4382f']
  confetti({ particleCount: 110, spread: 75, origin: { y: 0.65 }, colors, zIndex: 200 })
  setTimeout(() => {
    confetti({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0 }, colors, zIndex: 200 })
    confetti({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1 }, colors, zIndex: 200 })
  }, 180)
}

export function AdventCalendar() {
  const progress = useAdventProgress()
  const [activeDay, setActiveDay] = useState<number | null>(null)
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const showToast = useCallback((text: string) => {
    clearTimeout(toastTimer.current)
    setToast({ id: Date.now(), text })
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const getStatus = (day: number): DoorStatus => {
    if (!progress.hydrated) return 'locked'
    if (progress.opened.includes(day)) return 'opened'
    if (progress.unlockAll || day <= progress.currentDay) return 'available'
    return 'locked'
  }

  const handleOpen = (day: number) => {
    if (!progress.opened.includes(day)) {
      progress.openDay(day)
      celebrate()
    }
    setActiveDay(day)
  }

  const handleActivateCoupon = (day: number) => {
    progress.activateCoupon(day)
    showToast('Купон активирован! Предъяви его исполнителю')
  }

  const handleReset = () => {
    progress.resetProgress()
    setActiveDay(null)
    showToast('Прогресс сброшен. Начинаем расследование заново')
  }

  const closeModal = useCallback(() => setActiveDay(null), [])
  const activeItem = adventDays.find((d) => d.day === activeDay) ?? null

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-[radial-gradient(ellipse_at_top,#1c2541_0%,#0b132b_60%)]">
      <Snowfall />

      <CalendarHeader
        openedCount={progress.opened.length}
        total={adventDays.length}
        currentDay={progress.currentDay}
        isMocked={progress.isMocked}
      />

      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="sr-only">Двери календаря</h2>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-3 sm:grid-cols-[repeat(auto-fill,minmax(140px,1fr))] sm:gap-5">
          {adventDays.map((item) => (
            <li key={item.day}>
              <DoorCard
                item={item}
                status={getStatus(item.day)}
                isToday={progress.hydrated && item.day === progress.currentDay}
                onOpen={handleOpen}
                onLocked={() => showToast('Рано! До этой улики еще нужно дожить ☕')}
              />
            </li>
          ))}
        </ul>
      </main>

      <DevPanel
        open={progress.devMode}
        onToggle={progress.setDevMode}
        unlockAll={progress.unlockAll}
        onUnlockAll={progress.setUnlockAll}
        mockDay={progress.mockDay}
        onMockDay={progress.setMockDay}
        onReset={handleReset}
      />

      <CaseModal
        item={activeItem}
        couponUsed={activeDay !== null && progress.usedCoupons.includes(activeDay)}
        onActivateCoupon={handleActivateCoupon}
        onClose={closeModal}
      />

      <Toast toast={toast} />
    </div>
  )
}
