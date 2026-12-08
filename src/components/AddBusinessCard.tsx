
type AddBusinessCardProps = {
  onClick: () => void;
};

function AddBusinessCard({ onClick }: AddBusinessCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-full w-full cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#7D8AAF] hover:bg-[#F8F9FC] hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#465580]/20"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF0F7] text-[#465580] transition-all duration-300 group-hover:bg-[#39466F] group-hover:text-white">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>

      <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-800 transition-colors group-hover:text-[#39466F]">
        Add Business
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        Add another business to manage its finances.
      </p>

      <span className="mt-5 text-xs font-semibold text-[#53618A] transition-colors group-hover:text-[#303D63]">
        Create a new business →
      </span>
    </button>
  );
}

export default AddBusinessCard;
