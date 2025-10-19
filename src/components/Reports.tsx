import { Card } from "./ui/card";
import { TrendingDown, TrendingUp, Target, Calendar } from "lucide-react";

export function Reports() {
  const currentMonth = "October 2025";
  const income = 25000;
  const expenses = 18500;
  const savings = 6500;
  const savingsRate = ((savings / income) * 100).toFixed(1);

  const categoryBreakdown = [
    { category: "Food & Dining", amount: 6500, icon: "🍔", percentage: 35.1 },
    { category: "Education", amount: 4000, icon: "📚", percentage: 21.6 },
    { category: "Transport", amount: 3000, icon: "🚌", percentage: 16.2 },
    { category: "Entertainment", amount: 2500, icon: "🎬", percentage: 13.5 },
    { category: "Shopping", amount: 2000, icon: "🛍️", percentage: 10.8 },
    { category: "Other", amount: 500, icon: "📦", percentage: 2.7 },
  ];

  const monthlyTrend = [
    { month: "July", income: 24000, expenses: 16000, savings: 8000 },
    { month: "August", income: 24000, expenses: 17000, savings: 7000 },
    { month: "September", income: 25000, expenses: 17500, savings: 7500 },
    { month: "October", income: 25000, expenses: 18500, savings: 6500 },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto pb-24 md:pb-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl mb-1">Financial Report 📄</h1>
        <p className="text-muted-foreground">{currentMonth}</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-primary/10 rounded-[16px]">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <span className="text-sm text-green-500">+4.2%</span>
          </div>
          <p className="text-muted-foreground text-sm mb-1">Total Income</p>
          <h2 className="text-2xl">₹{income.toLocaleString()}</h2>
        </Card>

        <Card className="bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-secondary/10 rounded-[16px]">
              <TrendingDown className="w-6 h-6 text-secondary" />
            </div>
            <span className="text-sm text-secondary">+5.7%</span>
          </div>
          <p className="text-muted-foreground text-sm mb-1">Total Expenses</p>
          <h2 className="text-2xl">₹{expenses.toLocaleString()}</h2>
        </Card>

        <Card className="bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-accent/10 rounded-[16px]">
              <Target className="w-6 h-6 text-accent" />
            </div>
            <span className="text-sm text-green-500">{savingsRate}%</span>
          </div>
          <p className="text-muted-foreground text-sm mb-1">Total Savings</p>
          <h2 className="text-2xl">₹{savings.toLocaleString()}</h2>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card className="bg-card border border-border rounded-[20px] p-6">
        <h3 className="mb-6">Spending by Category</h3>
        <div className="space-y-4">
          {categoryBreakdown.map((item, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-12 h-12 bg-muted rounded-[12px] flex items-center justify-center text-2xl flex-shrink-0">
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span>{item.category}</span>
                  <span className="text-sm text-muted-foreground">
                    ₹{item.amount.toLocaleString()} ({item.percentage}%)
                  </span>
                </div>
                <div className="h-2 bg-muted/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Monthly Trend */}
      <Card className="bg-card border border-border rounded-[20px] p-6">
        <h3 className="mb-6">4-Month Trend</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left pb-3 text-muted-foreground">Month</th>
                <th className="text-right pb-3 text-muted-foreground">Income</th>
                <th className="text-right pb-3 text-muted-foreground">Expenses</th>
                <th className="text-right pb-3 text-muted-foreground">Savings</th>
                <th className="text-right pb-3 text-muted-foreground">Rate</th>
              </tr>
            </thead>
            <tbody>
              {monthlyTrend.map((month, index) => {
                const rate = ((month.savings / month.income) * 100).toFixed(1);
                return (
                  <tr key={index} className="border-b border-border/50">
                    <td className="py-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      {month.month}
                    </td>
                    <td className="text-right py-3">₹{month.income.toLocaleString()}</td>
                    <td className="text-right py-3 text-secondary">₹{month.expenses.toLocaleString()}</td>
                    <td className="text-right py-3 text-primary">₹{month.savings.toLocaleString()}</td>
                    <td className="text-right py-3">{rate}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Key Insights */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-[20px] p-6">
        <h3 className="mb-4">📊 Key Insights</h3>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Your savings decreased by ₹1,000 compared to last month</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Food & Dining is your highest spending category at 35.1%</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>You're maintaining a {savingsRate}% savings rate - aim for 30% for better financial health</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Consider reducing entertainment expenses to boost your savings</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
