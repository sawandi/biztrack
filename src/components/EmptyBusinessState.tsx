
type EmptyBusinessStateProps = {
  onAddBusiness: () => void;
};

function EmptyBusinessState({
  onAddBusiness,
}: EmptyBusinessStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF0F7] text-[#465580]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7"
        >
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 21V11h8v10M3 11h18M9 4h6M12 4v3" />
        </svg>
      </div>

      <h3 className="mt-5 text-lg font-semibold text-slate-800">
        No businesses yet
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Add your first business to start tracking your income and expenses.
      </p>

      <button
        type="button"
        onClick={onAddBusiness}
        className="mt-5 cursor-pointer rounded-xl bg-gradient-to-r from-[#303D63] to-[#53618A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:from-[#263252] hover:to-[#465580] hover:shadow-md"
      >
        + Add Your First Business
      </button>
    </div>
  );
}

export default EmptyBusinessState;
