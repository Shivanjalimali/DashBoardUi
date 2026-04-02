import { SummaryCards } from './SummaryCards';
import { Charts } from './Charts';
import { useFinance } from '../../context/FinanceContext';

export function Dashboard() {
  const { theme } = useFinance();

  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className={theme === 'dark' ? "text-gray-400 mt-2" : "text-gray-500 mt-2"}>
          Welcome back. Here's what's happening with your finances today.
        </p>
      </div>

      <SummaryCards />
      <Charts />
    </div>
  );
}
