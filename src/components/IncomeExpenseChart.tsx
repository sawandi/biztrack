import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

type ChartData = {
  day: string;
  income: number;
  expenses: number;
};

type IncomeExpenseChartProps = {
  data: ChartData[];
};

function IncomeExpenseChart({ data }: IncomeExpenseChartProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-800">
          Income vs Expenses
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Daily financial activity for this month
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="day" tick={{ fontSize: 12 }} />

            <YAxis
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `Rs. ${value}`}
            />

            <Tooltip
              formatter={(value) =>
                `Rs. ${Number(value).toLocaleString('en-LK')}`
              }
              labelFormatter={(label) => `Day ${label}`}
            />

            <Legend />

            <Line
              type="monotone"
              dataKey="income"
              name="Income"
              stroke="#10b981"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="expenses"
              name="Expenses"
              stroke="#ef4444"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default IncomeExpenseChart;