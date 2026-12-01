import { Cat, KeyRound, Package, Ticket, Trophy, type LucideProps } from 'lucide-react'
import type { AdventDayType } from '@/lib/advent-data'

const ICONS = {
  cipher: KeyRound,
  coupon: Ticket,
  cache: Package,
  mem: Cat,
  final: Trophy,
} as const

export function TypeIcon({ type, ...props }: { type: AdventDayType } & LucideProps) {
  const Icon = ICONS[type]
  return <Icon aria-hidden="true" {...props} />
}
