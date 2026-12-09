
function LoadingScreen() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F6F7FB] px-4">
      <div className="flex w-full max-w-sm flex-col items-center rounded-2xl border border-slate-200/70 bg-white px-8 py-12 shadow-sm">
        {/* Brand icon */}
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#465580] shadow-lg shadow-[#465580]/20">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
          >
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <path d="M14 17.5h7M17.5 14v7" />
          </svg>
        </div>

        {/* Brand name */}
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-800">
          Biz<span className="text-[#465580]">Track</span>
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Your business, organized.
        </p>

        {/* Loading indicator */}
        <div
          role="status"
          aria-live="polite"
          className="mt-9 flex flex-col items-center gap-4"
        >
          <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-slate-200 border-t-[#465580]" />

          <p className="text-sm font-medium text-slate-600">
            Preparing your workspace...
          </p>
        </div>

        <div className="mt-10 h-1 w-24 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-[#465580]" />
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
