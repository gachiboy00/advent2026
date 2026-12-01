'use client'

import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'advent-missing-december:v1'

type StoredState = {
  opened: number[]
  usedCoupons: number[]
  devMode: boolean
  unlockAll: boolean
  mockDay: number | null
}

const DEFAULT_STATE: StoredState = {
  opened: [],
  usedCoupons: [],
  devMode: false,
  unlockAll: false,
  mockDay: null,
}

function readStored(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as Partial<StoredState>
    return {
      opened: Array.isArray(parsed.opened) ? parsed.opened.filter(Number.isInteger) : [],
      usedCoupons: Array.isArray(parsed.usedCoupons)
        ? parsed.usedCoupons.filter(Number.isInteger)
        : [],
      devMode: Boolean(parsed.devMode),
      unlockAll: Boolean(parsed.unlockAll),
      mockDay:
        typeof parsed.mockDay === 'number' && parsed.mockDay >= 1 && parsed.mockDay <= 31
          ? parsed.mockDay
          : null,
    }
  } catch {
    return DEFAULT_STATE
  }
}

/** Day of December today, 0 before December. */
function getRealDecemberDay(now = new Date()): number {
  return now.getMonth() === 11 ? now.getDate() : 0
}

export function useAdventProgress() {
  const [state, setState] = useState<StoredState>(DEFAULT_STATE)
  const [realDay, setRealDay] = useState(0)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setState(readStored())
    setRealDay(getRealDecemberDay())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state, hydrated])

  const openDay = useCallback((day: number) => {
    setState((prev) =>
      prev.opened.includes(day) ? prev : { ...prev, opened: [...prev.opened, day] },
    )
  }, [])

  const activateCoupon = useCallback((day: number) => {
    setState((prev) =>
      prev.usedCoupons.includes(day)
        ? prev
        : { ...prev, usedCoupons: [...prev.usedCoupons, day] },
    )
  }, [])

  const setDevMode = useCallback((devMode: boolean) => {
    setState((prev) => ({ ...prev, devMode }))
  }, [])

  const setUnlockAll = useCallback((unlockAll: boolean) => {
    setState((prev) => ({ ...prev, unlockAll }))
  }, [])

  const setMockDay = useCallback((mockDay: number | null) => {
    setState((prev) => ({ ...prev, mockDay }))
  }, [])

  const resetProgress = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY)
    setState((prev) => ({ ...DEFAULT_STATE, devMode: prev.devMode }))
  }, [])

  const currentDay = state.mockDay ?? realDay

  return {
    hydrated,
    currentDay,
    isMocked: state.mockDay !== null,
    opened: state.opened,
    usedCoupons: state.usedCoupons,
    devMode: state.devMode,
    unlockAll: state.unlockAll,
    mockDay: state.mockDay,
    openDay,
    activateCoupon,
    setDevMode,
    setUnlockAll,
    setMockDay,
    resetProgress,
  }
}
