import { useFinance } from '../../context/FinanceContext';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as LineTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Tooltip as PieTooltip, Legend
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { cn } from '../../utils/cn';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

export function Charts() {
  const { transactions, theme } = useFinance();

  // Prepare data for Spending pie chart
  const expenses = transactions.filter(t => t.type === 'expense');
  const expensesByCategory = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const pieData = Object.entries(expensesByCategory)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  // Prepare data for Balance Line Chart (accumulated balance over time)
  // Sort transactions by date ascending
  const sortedTransactions = [...transactions]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  let runningBalance = 0;
  const lineDataMap = new Map();

  sortedTransactions.forEach(t => {
    runningBalance += t.type === 'income' ? t.amount : -t.amount;
    const formattedDate = format(parseISO(t.date), 'MMM dd');
    lineDataMap.set(formattedDate, runningBalance); // Overwrite with latest balance on same day
  });

  const lineData = Array.from(lineDataMap.entries()).map(([date, balance]) => ({
    date,
    balance
  }));

  const cardClasses = cn(
    "p-8 rounded-2xl border shadow-sm transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",
    theme === 'dark' ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"
  );

  const textClasses = theme === 'dark' ? "text-gray-100" : "text-gray-900";
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb';
  const axisColor = theme === 'dark' ? '#9ca3af' : '#6b7280';
  const tooltipBg = theme === 'dark' ? '#1f2937' : '#ffffff';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Line Chart */}
      <div className={cardClasses}>
        <h3 className={cn("text-lg font-bold mb-6", textClasses)}>Balance Trend</h3>
        <div className="h-72">
          {lineData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="date" stroke={axisColor} fontSize={12} tickLine={false} />
                <YAxis stroke={axisColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <LineTooltip 
                  contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, borderRadius: '8px' }}
                  itemStyle={{ color: textClasses }}
                />
                <Line type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">No data available</div>
          )}
        </div>
      </div>

      {/* Pie Chart */}
      <div className={cardClasses}>
        <h3 className={cn("text-lg font-bold mb-6", textClasses)}>Expenses by Category</h3>
        <div className="h-72">
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <PieTooltip 
                  contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, borderRadius: '8px' }}
                  itemStyle={{ color: textClasses }}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: textClasses }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">No expenses data available</div>
          )}
        </div>
      </div>

    </div>
  );
}
