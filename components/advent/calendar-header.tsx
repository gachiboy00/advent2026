import { FolderSearch, PawPrint, Search } from 'lucide-react'

type CalendarHeaderProps = {
  openedCount: number
  total: number
  currentDay: number
  isMocked: boolean
}

export function CalendarHeader({ openedCount, total, currentDay, isMocked }: CalendarHeaderProps) {
  const percent = Math.round((openedCount / total) * 100)

  return (
    <header className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-12 pb-8 sm:px-6 sm:pt-16">
      <PawPrint
        aria-hidden="true"
        className="absolute top-8 right-10 size-6 rotate-[25deg] text-amber-glow/15"
      />
      <PawPrint
        aria-hidden="true"
        className="absolute top-20 right-20 size-5 rotate-[10deg] text-amber-glow/10"
      />
      <PawPrint
        aria-hidden="true"
        className="absolute top-4 left-4 hidden size-5 -rotate-12 text-neon/10 sm:block"
      />

      <div className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-glow/30 bg-amber-glow/5 px-3 py-1 text-[11px] tracking-[0.25em] text-amber-glow uppercase">
          <FolderSearch className="size-3.5" aria-hidden="true" />
          Адвент-расследование
        </span>

        <h1 className="mt-5 font-serif text-4xl leading-[1.05] font-black text-balance sm:text-6xl md:text-7xl">
          Дело о пропавшем{' '}
          <span className="relative inline-flex items-center gap-2 text-amber-glow [text-shadow:0_0_30px_rgb(244_185_66/0.45)]">
            декабре
            <Search
              aria-hidden="true"
              className="size-8 -rotate-12 text-neon drop-shadow-[0_0_10px_rgb(111_255_233/0.6)] sm:size-12"
            />
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
          31 улика, 31 дверь. Открывай по одной в день, разгадывай шифры, ищи тайники и не забудь
          вовремя предъявить купоны.
        </p>

        <div className="mt-8 w-full max-w-md">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Раскрыто дел:{' '}
              <span className="font-semibold text-foreground">
                {openedCount} / {total}
              </span>
            </span>
            <span>
              {currentDay > 0 ? (
                <>
                  Сегодня: <span className="font-semibold text-neon">{currentDay} декабря</span>
                  {isMocked && <span className="ml-1 text-amber-glow">(симуляция)</span>}
                </>
              ) : (
                'Расследование начнётся 1 декабря'
              )}
            </span>
          </div>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-valuenow={openedCount}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-label="Прогресс расследования"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-glow to-neon transition-[width] duration-700"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  )
}
