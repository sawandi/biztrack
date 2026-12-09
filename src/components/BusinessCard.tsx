
type BusinessCardProps = {
  name: string;
  description: string;
  onClick?: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isSelected?: boolean;
};

function BusinessCard({
  name,
  description,
  onClick,
  onEdit,
  onDelete,
  isSelected = false,
}: BusinessCardProps) {
  return (
    <div
      className={`group relative w-full overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        isSelected
          ? "border-[#53618A] bg-gradient-to-br from-[#F0F2F9] via-white to-[#E8ECF6] shadow-md shadow-[#39466F]/10"
          : "border-slate-200/80 bg-white shadow-sm hover:border-[#AAB5D0]"
      }`}
    >
      {isSelected && (
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#39466F] via-[#66749A] to-[#A5AED0]" />
      )}

      <div className="flex items-start justify-between gap-4">
        {/* Business icon */}
        <button
          type="button"
          onClick={onClick}
          aria-pressed={isSelected}
          aria-label={`View ${name}`}
          className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors hover:bg-[#EEF0F7] hover:text-[#465580]"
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
        </button>

        <div className="flex items-center gap-2">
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

          {/* Edit button */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onEdit();
            }}
            aria-label={`Edit ${name}`}
            title="Edit business"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-600"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
            </svg>
          </button>

          {/* Delete button */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onDelete();
            }}
            aria-label={`Delete ${name}`}
            title="Delete business"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M3 6h18" />
              <path d="M8 6V4h8v2" />
              <path d="m19 6-1 14H6L5 6" />
              <path d="M10 11v5M14 11v5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Business details */}
      <button
        type="button"
        onClick={onClick}
        className="mt-5 block w-full cursor-pointer text-left"
      >
        <h3
          className={`text-lg font-bold tracking-tight ${
            isSelected ? "text-[#303D63]" : "text-slate-800"
          }`}
        >
          {name}
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          {description}
        </p>

        <div
          className={`mt-5 flex items-center gap-2 text-xs font-semibold transition-colors ${
            isSelected
              ? "text-[#465580]"
              : "text-slate-400 group-hover:text-[#465580]"
          }`}
        >
          {isSelected ? "Currently selected" : "View business"}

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
    </div>
  );
}

export default BusinessCard;
