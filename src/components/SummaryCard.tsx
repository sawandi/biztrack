
type SummaryCardProps = {
  title: string;
  amount: number;
  type: 'income' | 'expense' | 'profit';
};

function SummaryCard({ title, amount, type }: SummaryCardProps) {
  const formattedAmount = new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    minimumFractionDigits: 2,
  }).format(amount);

  const isLoss = type === 'profit' && amount < 0;

  const cardStyles = {
    income: {
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      amountColor: 'text-emerald-700',
      label: 'INCOME',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          className="h-6 w-6">
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      ),
    },
    expense: {
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-600',
      amountColor: 'text-rose-700',
      label: 'EXPENSES',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          className="h-6 w-6">
          <path d="M3 7l6 6 4-4 8 8" />
          <path d="M15 17h6v-6" />
        </svg>
      ),
    },
    profit: {
      iconBg: isLoss ? 'bg-rose-50' : 'bg-indigo-50',
      iconColor: isLoss ? 'text-rose-600' : 'text-indigo-600',
      amountColor: isLoss ? 'text-rose-700' : 'text-indigo-700',
      label: isLoss ? 'NET LOSS' : 'NET PROFIT',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          className="h-6 w-6">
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
        type === 'profit'
          ? 'border-[#172D4D] bg-[#172D4D] shadow-md'
          : 'border-slate-200/80 bg-white shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className={`text-sm font-medium ${
            type === 'profit' ? 'text-slate-300' : 'text-slate-500'
          }`}>
            {title}
          </p>

          <p className={`mt-1 text-[11px] font-semibold tracking-[0.12em] ${
            type === 'profit' ? 'text-slate-400' : 'text-slate-400'
          }`}>
            {style.label}
          </p>
        </div>

        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
          type === 'profit'
            ? 'bg-[#254765] text-[#72D6C0]'
            : `${style.iconBg} ${style.iconColor}`
        }`}>
          {style.icon}
        </div>
      </div>

      <h3 className={`mt-7 break-words text-2xl font-bold tracking-tight ${
        type === 'profit' ? 'text-white' : style.amountColor
      }`}>
        {formattedAmount}
      </h3>

    </article>
  );
}

export default SummaryCard;
