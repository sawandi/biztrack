
type BusinessCardProps = {
  name: string
  description: string
  onClick?: () => void
  isSelected?: boolean
}

function BusinessCard({
  name,
  description,
  onClick,
  isSelected = false,
}: BusinessCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={`group relative w-full cursor-pointer overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#465580]/20 ${
        isSelected
          ? 'border-[#53618A] bg-gradient-to-br from-[#F0F2F9] via-white to-[#E8ECF6] shadow-md shadow-[#39466F]/10'
          : 'border-slate-200/80 bg-white shadow-sm hover:border-[#AAB5D0]'
      }`}
    >
      {/* Selected card accent */}
      {isSelected && (
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#39466F] via-[#66749A] to-[#A5AED0]" />
      )}

      <div className="flex items-start justify-between gap-4">
        {/* Business icon */}
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
            isSelected
              ? 'bg-[#39466F] text-white'
              : 'bg-slate-100 text-slate-500 group-hover:bg-[#EEF0F7] group-hover:text-[#465580]'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <rect x="3" y="7" width="18" height="14" rx="2" />
            <path d="M8 21V11h8v10M3 11h18M9 4h6M12 4v3" />
          </svg>
        </div>

        {/* Selected indicator */}
        {isSelected && (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#39466F] text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="m5 12 4 4L19 6" />
            </svg>
          </div>
        )}
      </div>

      <div className="mt-5">
        <h3
          className={`text-lg font-bold tracking-tight ${
            isSelected ? 'text-[#303D63]' : 'text-slate-800'
          }`}
        >
          {name}
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>

      <div
        className={`mt-5 flex items-center gap-2 text-xs font-semibold transition-colors ${
          isSelected
            ? 'text-[#465580]'
            : 'text-slate-400 group-hover:text-[#465580]'
        }`}
      >
        {isSelected ? 'Currently selected' : 'View business'}

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </button>
  )
}

export default BusinessCard
