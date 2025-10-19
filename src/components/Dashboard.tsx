import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { 
  Wallet, 
  TrendingDown, 
  TrendingUp, 
  Target, 
  Lightbulb, 
  Plus,
  AlertCircle
} from "lucide-react";

interface DashboardProps {
  onAddExpense: () => void;
}

export function Dashboard({ onAddExpense }: DashboardProps) {
  const income = 25000;
  const expenses = 18500;
  const balance = income - expenses;
  const budgetHealth = Math.round(((balance / income) * 100));
  const savingsGoal = 10000;
  const currentSavings = 6500;
  const savingsProgress = (currentSavings / savingsGoal) * 100;
  const spendingPercentage = (expenses / income) * 100;

  const tips = [
    "Track every expense, no matter how small! 📝",
    "Set aside 20% of your income for savings 🎯",
    "Cook at home to save up to ₹5000/month 🍳",
    "Use student discounts whenever possible 🎓",
  ];

  const randomTip = tips[Math.floor(Math.random() * tips.length)];

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto pb-24 md:pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-1">Welcome back! 👋</h1>
          <p className="text-muted-foreground">Here's your financial overview</p>
        </div>
      </div>

      {/* Motivational Banner */}
      <Card className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-[20px] p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 text-8xl">😄</div>
        <p className="relative z-10">
          Save now, smile later 😄
        </p>
      </Card>

      {/* Alert Banner */}
      {spendingPercentage > 75 && (
        <Card className="bg-secondary/10 border border-secondary/30 rounded-[20px] p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-secondary">
              You've spent {spendingPercentage.toFixed(0)}% of your monthly income. Consider reducing expenses.
            </p>
          </div>
        </Card>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border border-border rounded-[20px] p-6 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-primary/10 rounded-[16px]">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-muted-foreground text-sm mb-1">Total Income</p>
          <h2 className="text-2xl">₹{income.toLocaleString()}</h2>
        </Card>

        <Card className="bg-card border border-border rounded-[20px] p-6 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-secondary/10 rounded-[16px]">
              <TrendingDown className="w-6 h-6 text-secondary" />
            </div>
          </div>
          <p className="text-muted-foreground text-sm mb-1">Total Expenses</p>
          <h2 className="text-2xl">₹{expenses.toLocaleString()}</h2>
        </Card>

        <Card className="bg-card border border-border rounded-[20px] p-6 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-accent/10 rounded-[16px]">
              <Target className="w-6 h-6 text-accent" />
            </div>
          </div>
          <p className="text-muted-foreground text-sm mb-1">Balance Left</p>
          <h2 className="text-2xl">₹{balance.toLocaleString()}</h2>
        </Card>
      </div>

      {/* Budget Health & Savings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Budget Health Score</h3>
            <div className={`px-3 py-1 rounded-full text-sm ${
              budgetHealth >= 70 ? 'bg-green-500/10 text-green-500' :
              budgetHealth >= 40 ? 'bg-yellow-500/10 text-yellow-500' :
              'bg-red-500/10 text-red-500'
            }`}>
              {budgetHealth >= 70 ? 'Excellent' : budgetHealth >= 40 ? 'Good' : 'Warning'}
            </div>
          </div>
          <div className="flex items-center justify-center py-8">
            <div className="relative">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-muted/20"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 70}`}
                  strokeDashoffset={`${2 * Math.PI * 70 * (1 - budgetHealth / 100)}`}
                  className={
                    budgetHealth >= 70 ? 'text-green-500' :
                    budgetHealth >= 40 ? 'text-yellow-500' :
                    'text-red-500'
                  }
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl">{budgetHealth}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Savings Progress</h3>
            <span className="text-sm text-muted-foreground">
              ₹{currentSavings.toLocaleString()} / ₹{savingsGoal.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-center py-8">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-muted/20"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 70}`}
                  strokeDashoffset={`${2 * Math.PI * 70 * (1 - savingsProgress / 100)}`}
                  className="text-primary"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl">{Math.round(savingsProgress)}%</span>
                <span className="text-xs text-muted-foreground mt-1">Complete</span>
              </div>
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            ₹{(savingsGoal - currentSavings).toLocaleString()} more to reach your goal! 🎯
          </p>
        </Card>
      </div>

      {/* Financial Tip */}
      <Card className="bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 rounded-[20px] p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-accent/20 rounded-[16px] flex-shrink-0">
            <Lightbulb className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h3 className="mb-2">💡 Financial Tip of the Day</h3>
            <p className="text-muted-foreground">{randomTip}</p>
          </div>
        </div>
      </Card>

      {/* Floating Add Button */}
      <Button
        onClick={onAddExpense}
        className="fixed bottom-20 md:bottom-6 right-6 w-14 h-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-200 hover:scale-110 z-50"
      >
        <Plus className="w-6 h-6" />
      </Button>
    </div>
  );
}
