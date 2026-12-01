'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Coffee } from 'lucide-react'

export type ToastMessage = { id: number; text: string }

export function Toast({ toast }: { toast: ToastMessage | null }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="flex items-center gap-3 rounded-full border border-amber-glow/40 bg-slate-deep/95 px-5 py-3 text-sm text-foreground shadow-[0_10px_40px_rgb(0_0_0/0.5)] backdrop-blur"
          >
            <Coffee className="size-4 shrink-0 text-amber-glow" aria-hidden="true" />
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
