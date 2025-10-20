import { Card } from "./ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { TrendingUp, Award, AlertTriangle } from "lucide-react";

interface CategoryData {
  name: string;
  value: number;
  color: string; // The color is now defined by the parent component (App.tsx)
}

interface AnalyticsProps {
    categoryData: CategoryData[];
    totalExpenses: number;
    totalIncome: number;
}

// Mock historical data (cannot be truly dynamic without more data)
const monthlyData = [
  { month: "Jul", spending: 15000, saving: 8000 },
  { month: "Aug", spending: 17000, saving: 7000 },
  { month: "Sep", spending: 16500, saving: 7500 },
];

export function Analytics({ categoryData, totalExpenses, totalIncome }: AnalyticsProps) {
  
  const currentMonthSpending = totalExpenses;
  const currentMonthSaving = totalIncome - totalExpenses;
  
  // Add current month data to mock for chart display
  const today = new Date();
  const currentMonthName = today.toLocaleDateString('en-US', { month: 'short' });
  const chartData = [
    ...monthlyData,
    { month: currentMonthName, spending: currentMonthSpending, saving: currentMonthSaving },
  ];
  
  const totalSpending = categoryData.reduce((sum, item) => sum + item.value, 0);
  const budgetHealth = Math.round(((totalIncome - totalExpenses) / totalIncome) * 100);
  
  const topCategory = categoryData.length > 0 
    ? categoryData.reduce((prev, current) => (prev.value > current.value ? prev : current))
    : null;
    
  const lastMonthSpending = monthlyData[monthlyData.length - 1]?.spending || 0;
  const spendingChange = currentMonthSpending - lastMonthSpending;
  
  const insights = [
    {
      title: "Top Spending Category",
      value: topCategory ? topCategory.name : 'N/A',
      detail: topCategory ? `₹${topCategory.value.toLocaleString()} this month` : 'No expenses yet',
      icon: "🍔",
      color: "primary",
    },
    {
      title: "Spending Trend",
      value: spendingChange > 0 ? `+₹${spendingChange.toLocaleString()}` : `-₹${Math.abs(spendingChange).toLocaleString()}`,
      detail: spendingChange > 0 ? "Higher than last month" : "Lower than last month",
      icon: spendingChange > 0 ? "📈" : "📉",
      color: spendingChange < 0 ? 'green' : spendingChange > 0 ? 'secondary' : 'primary',
    },
    {
      title: "Budget Health",
      value: `${Math.max(0, budgetHealth)}%`,
      detail: budgetHealth >= 70 ? "Excellent standing" : budgetHealth >= 40 ? "Needs attention" : "Warning: Overspent",
      icon: budgetHealth >= 70 ? "✅" : "⚠️",
      color: budgetHealth >= 70 ? 'green' : budgetHealth >= 40 ? 'primary' : 'secondary',
    },
  ];

  const categoryColors = ['#95bedf', '#a46b8d', '#6fa8d4', '#b88aa1', '#8b2725', '#7a9ebf'];

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto pb-24 md:pb-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-1">Analytics & Insights 📊</h1>
        <p className="text-muted-foreground">Understand your spending patterns for {currentMonthName}</p>
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.map((insight, index) => (
          <Card
            key={index}
            className={`border rounded-[20px] p-6 ${
              insight.color === 'green'
                ? 'bg-green-500/5 border-green-500/30'
                : insight.color === 'secondary'
                ? 'bg-red-500/5 border-red-500/30'
                : 'bg-card border-border'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm text-muted-foreground">{insight.title}</p>
              <span className="text-2xl">{insight.icon}</span>
            </div>
            <h2 className="text-2xl mb-1">{insight.value}</h2>
            <p className="text-sm text-muted-foreground">{insight.detail}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <Card className="bg-card border border-border rounded-[20px] p-6">
          <h3 className="mb-6">Category-wise Spending (Total: ₹{totalSpending.toLocaleString()})</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              {totalSpending > 0 ? (
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={categoryColors[index % categoryColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0a1117',
                      border: '1px solid rgba(149, 190, 223, 0.15)',
                      borderRadius: '12px',
                      color: '#e7f0f8',
                    }}
                    formatter={(value: number) => `₹${value.toLocaleString()}`}
                  />
                </PieChart>
              ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground">No spending data for this month.</div>
              )}
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {categoryData.map((category, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: categoryColors[index % categoryColors.length] }}
                />
                <span className="text-muted-foreground">{category.name}</span>
                <span className="ml-auto">₹{category.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Bar Chart */}
        <Card className="bg-card border border-border rounded-[20px] p-6">
          <h3 className="mb-6">Monthly Comparison</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis
                  dataKey="month"
                  stroke="#8a9bad"
                  style={{ fontSize: '12px' }}
                />
                <YAxis
                  stroke="#8a9bad"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0a1117',
                    border: '1px solid rgba(149, 190, 223, 0.15)',
                    borderRadius: '12px',
                    color: '#e7f0f8',
                  }}
                  formatter={(value: number) => `₹${value.toLocaleString()}`}
                />
                <Legend
                  wrapperStyle={{ fontSize: '12px' }}
                  iconType="circle"
                />
                <Bar dataKey="spending" fill="#8b2725" radius={[8, 8, 0, 0]} name="Spending" />
                <Bar dataKey="saving" fill="#95bedf" radius={[8, 8, 0, 0]} name="Saving" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-sm text-muted-foreground">
            <p>💡 Your spending {spendingChange > 0 ? `increased by ₹${spendingChange.toLocaleString()}` : `decreased by ₹${Math.abs(spendingChange).toLocaleString()}`} from last month</p>
          </div>
        </Card>
      </div>

      {/* Budget Health Score Badge */}
      <Card className={`border rounded-[20px] p-6 ${
        budgetHealth >= 70
          ? 'bg-green-500/5 border-green-500/30'
          : budgetHealth >= 40
          ? 'bg-yellow-500/5 border-yellow-500/30'
          : 'bg-red-500/5 border-red-500/30'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`p-4 rounded-[16px] ${
              budgetHealth >= 70
                ? 'bg-green-500/10'
                : budgetHealth >= 40
                ? 'bg-yellow-500/10'
                : 'bg-red-500/10'
            }`}>
              <Award className={`w-8 h-8 ${
                budgetHealth >= 70
                  ? 'text-green-500'
                  : budgetHealth >= 40
                  ? 'text-yellow-500'
                  : 'text-red-500'
              }`} />
            </div>
            <div>
              <h3 className="mb-1">Budget Health Score</h3>
              <p className="text-muted-foreground">
                {budgetHealth >= 70
                  ? 'Excellent financial management! Keep it up! 🎉'
                  : budgetHealth >= 40
                  ? 'Good, but there\'s room for improvement'
                  : 'Warning: Your spending is high'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-5xl ${
              budgetHealth >= 70
                ? 'text-green-500'
                : budgetHealth >= 40
                ? 'text-yellow-500'
                : 'text-red-500'
            }`}>
              {Math.max(0, budgetHealth)}
            </div>
            <div className={`px-3 py-1 rounded-full text-sm mt-2 inline-block ${
              budgetHealth >= 70
                ? 'bg-green-500/10 text-green-500'
                : budgetHealth >= 40
                ? 'bg-yellow-500/10 text-yellow-500'
                : 'bg-red-500/10 text-red-500'
            }`}>
              {budgetHealth >= 70 ? 'Excellent' : budgetHealth >= 40 ? 'Good' : 'Warning'}
            </div>
          </div>
        </div>
      </Card>

      {/* Spending Breakdown */}
      <Card className="bg-card border border-border rounded-[20px] p-6">
        <h3 className="mb-4">Detailed Breakdown</h3>
        <div className="space-y-3">
          {categoryData.map((category, index) => {
            const percentage = (category.value / totalSpending) * 100;
            return (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">{category.name}</span>
                  <span className="text-sm text-muted-foreground">
                    ₹{category.value.toLocaleString()} ({percentage.toFixed(1)}%)
                  </span>
                </div>
                <div className="h-2 bg-muted/50 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: categoryColors[index % categoryColors.length],
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
