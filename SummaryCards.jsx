import { useFinance } from '../../context/FinanceContext';
import { ArrowDownRight, ArrowUpRight, DollarSign } from 'lucide-react';
import { cn } from '../../utils/cn';

export function SummaryCards() {
  const { transactions, theme } = useFinance();

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expenses;

  const cards = [
    {
      title: 'Total Balance',
      amount: balance,
      icon: DollarSign,
      colorClass: 'text-primary',
      bgClass: theme === 'dark' ? 'bg-blue-500/10' : 'bg-blue-50'
    },
    {
      title: 'Total Income',
      amount: income,
      icon: ArrowUpRight,
      colorClass: 'text-emerald-500',
      bgClass: theme === 'dark' ? 'bg-emerald-500/10' : 'bg-emerald-50'
    },
    {
      title: 'Total Expenses',
      amount: expenses,
      icon: ArrowDownRight,
      colorClass: 'text-rose-500',
      bgClass: theme === 'dark' ? 'bg-rose-500/10' : 'bg-rose-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div 
            key={card.title} 
            className={cn(
              "p-8 rounded-2xl border shadow-sm transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg hover:scale-[1.02]",
              theme === 'dark' ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100",
            )}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className={cn("text-sm font-medium mb-1", theme === 'dark' ? "text-gray-400" : "text-gray-500")}>
                  {card.title}
                </p>
                <h3 className="text-3xl font-bold">
                  ${card.amount.toLocaleString()}
                </h3>
              </div>
              <div className={cn("p-3 rounded-full", card.bgClass)}>
                <Icon className={cn("h-6 w-6", card.colorClass)} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
