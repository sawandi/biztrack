type SummaryCardProps = {
  title: string;
  amount: number;
  type: "income" | "expense" | "profit";
  profitChangePercentage?: number | null;
  showComparison?: boolean;
  isProfitUnchanged?: boolean;
  isProfitImproved?: boolean;
};

function SummaryCard({
  title,
  amount,
  type,
  profitChangePercentage,
  showComparison,
  isProfitUnchanged,
  isProfitImproved,
}: SummaryCardProps) {
  const formattedAmount = new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    minimumFractionDigits: 2,
  }).format(amount);

  const isLoss = type === "profit" && amount < 0;

  const cardStyles = {
    income: {
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      amountColor: "text-emerald-700",
      label: "INCOME",
      description: "Total earnings this month",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      ),
    },

    expense: {
      iconBg: "bg-rose-50",
      iconColor: "text-rose-600",
      amountColor: "text-rose-700",
      label: "EXPENSES",
      description: "Total spending this month",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M3 7l6 6 4-4 8 8" />
          <path d="M15 17h6v-6" />
        </svg>
      ),
    },

    profit: {
      iconBg: isLoss ? "bg-rose-100/20" : "bg-white/15",
      iconColor: isLoss ? "text-rose-100" : "text-white",
      amountColor: isLoss ? "text-rose-100" : "text-white",
      label: isLoss ? "NET LOSS" : "NET PROFIT",
      description: isLoss
        ? "Expenses exceeded income"
        : "Earnings after expenses",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 10h18M7 15h3" />
        </svg>
      ),
    },
  };

  const style = cardStyles[type];

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        type === "profit"
          ? "border-[#64739B] bg-gradient-to-br from-[#303D63] via-[#465580] to-[#66749A] shadow-md shadow-[#39466F]/20"
          : "border-slate-200/80 bg-white shadow-sm"
      }`}
    >
      {type !== "profit" && (
        <div
          className={`absolute left-0 top-0 h-1 w-full ${
            type === "income" ? "bg-emerald-400" : "bg-rose-400"
          }`}
        />
      )}

      <div className="flex items-start justify-between">
        <div>
          <p
            className={`text-sm font-medium ${
              type === "profit" ? "text-slate-100" : "text-slate-600"
            }`}
          >
            {title}
          </p>

          <p
            className={`mt-1 text-[11px] font-semibold tracking-[0.12em] ${
              type === "profit" ? "text-indigo-200" : "text-slate-400"
            }`}
          >
            {style.label}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.iconBg} ${style.iconColor}`}
        >
          {style.icon}
        </div>
      </div>

      <div className="mt-7 flex items-center gap-2">
        {type === "profit" && (
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              isLoss
                ? "bg-red-500/20 text-red-300"
                : "bg-emerald-100/20 text-emerald-300"
            }`}
          >
            {isLoss ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            )}
          </div>
        )}

        <h3
          className={`min-w-0 whitespace-nowrap text-xl font-bold tracking-tight sm:text-2xl ${
            type === "profit"
              ? isLoss
                ? "text-red-300"
                : "text-emerald-200"
              : style.amountColor
          }`}
        >
          {formattedAmount}
        </h3>
      </div>

      <p
        className={`mt-2 text-xs ${
          type === "profit" ? "text-indigo-100/80" : "text-slate-500"
        }`}
      >
        {style.description}
      </p>

      {type === "profit" && showComparison && (
        <div className="mt-4">
          {isProfitUnchanged ? (
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-semibold text-indigo-100">
              <span className="h-[2px] w-3.5 rounded-full bg-current" />
              No change vs previous month
            </div>
          ) : profitChangePercentage == null ? (
            <p className="text-xs text-indigo-100/80">
              Percentage comparison unavailable
            </p>
          ) : (
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                isProfitImproved
                  ? "bg-emerald-400/15 text-emerald-200"
                  : "bg-rose-400/15 text-rose-200"
              }`}
            >
              {isProfitImproved ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M3 17L10 10L14 14L21 6" />
                  <path d="M14 6H21V13" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M3 7L10 14L14 10L21 18" />
                  <path d="M14 18H21V11" />
                </svg>
              )}

              {`${Math.abs(profitChangePercentage).toFixed(1)}% vs previous month`}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default SummaryCard;
