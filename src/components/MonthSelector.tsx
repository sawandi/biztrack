
type MonthSelectorProps = {
  selectedMonth: string
  onPreviousMonth: () => void
  onNextMonth: () => void
}

function MonthSelector({
  selectedMonth,
  onPreviousMonth,
  onNextMonth,
}: MonthSelectorProps) {
  const formattedMonth = new Date(
    `${selectedMonth}-01T12:00:00`,
  ).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const now = new Date()
  const currentMonth = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
  ].join('-')

  const isCurrentMonth = selectedMonth === currentMonth
  const isFutureMonth = selectedMonth >= currentMonth

  return (
    <div className="flex w-full items-center justify-between gap-3">
      {/* Month information */}
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9ECF5] text-[#53618A]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        </div>

        <div>
          <div className="text-sm font-semibold text-[#303D63]">
            {formattedMonth}
          </div>

          {isCurrentMonth && (
            <span className="mt-0.5 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
              Current
            </span>
          )}
        </div>
      </div>

      {/* Navigation arrows */}
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onPreviousMonth}
          aria-label="Previous month"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#53618A] transition hover:bg-[#E9ECF5] cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={onNextMonth}
          aria-label="Next month"
          disabled={isFutureMonth}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#53618A] transition hover:bg-[#E9ECF5] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default MonthSelector
