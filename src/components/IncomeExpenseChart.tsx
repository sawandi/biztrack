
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

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
      <p className="mb-3 text-sm font-semibold text-slate-700">
        Day {label}
      </p>

      {payload.map((item) => (
        <div
          key={item.name}
          className="mb-2 flex items-center justify-between gap-6 last:mb-0"
        >
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-slate-500">
              {item.name}
            </span>
          </div>

          <span className="text-sm font-semibold text-slate-800">
            Rs. {Number(item.value).toLocaleString('en-LK')}
          </span>
        </div>
      ))}
    </div>
  );
}

function IncomeExpenseChart({ data }: IncomeExpenseChartProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-800">
            Income vs Expenses
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Daily financial activity for this month
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-600">
              Income
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
            <span className="text-xs font-medium text-slate-600">
              Expenses
            </span>
          </div>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 15, left: 10, bottom: 5 }}
          >
            <CartesianGrid
              stroke="#E9EDF3"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#94A3B8' }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#94A3B8' }}
              tickFormatter={(value) =>
                value >= 1000
                  ? `${(value / 1000).toFixed(0)}K`
                  : value
              }
              width={55}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: '#CBD5E1',
                strokeDasharray: '4 4',
              }}
            />

            <Legend content={() => null} />

            <Line
              type="monotone"
              dataKey="income"
              name="Income"
              stroke="#10B981"
              strokeWidth={3}
              dot={{
                r: 3,
                fill: '#10B981',
                stroke: '#FFFFFF',
                strokeWidth: 2,
              }}
              activeDot={{
                r: 6,
                fill: '#10B981',
                stroke: '#D1FAE5',
                strokeWidth: 4,
              }}
            />

            <Line
              type="monotone"
              dataKey="expenses"
              name="Expenses"
              stroke="#E05268"
              strokeWidth={3}
              dot={{
                r: 3,
                fill: '#E05268',
                stroke: '#FFFFFF',
                strokeWidth: 2,
              }}
              activeDot={{
                r: 6,
                fill: '#E05268',
                stroke: '#FFE4E6',
                strokeWidth: 4,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default IncomeExpenseChart;
