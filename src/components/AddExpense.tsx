import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ArrowLeft, Plus } from "lucide-react";

interface Expense {
    id: string;
    amount: number;
    category: string;
    date: string; // YYYY-MM-DD
    notes: string;
    createdAt: number;
}

interface AddExpenseProps {
  onBack: () => void;
  addExpense: (expenseData: Omit<Expense, 'id' | 'createdAt'>) => void;
  recentExpenses: Expense[];
}

export function AddExpense({ onBack, addExpense, recentExpenses }: AddExpenseProps) {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const categories = [
    { value: "food", label: "🍔 Food & Dining", emoji: "🍔" },
    { value: "transport", label: "🚌 Transport", emoji: "🚌" },
    { value: "education", label: "📚 Education", emoji: "📚" },
    { value: "entertainment", label: "🎬 Entertainment", emoji: "🎬" },
    { value: "shopping", label: "🛍️ Shopping", emoji: "🛍️" },
    { value: "utilities", label: "💡 Utilities", emoji: "💡" },
    { value: "health", label: "⚕️ Health", emoji: "⚕️" },
    { value: "other", label: "📦 Other", emoji: "📦" },
  ];
  
  // Sort recent expenses by date (most recent first) and slice for display
  const displayRecentExpenses = [...recentExpenses]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 5);
    
  const getCategoryEmoji = (value: string) => {
    return categories.find(c => c.value === value)?.emoji || '💰';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    if (!category || !amount || Number(amount) <= 0 || !date) {
        setErrorMessage("Please select a category and enter a valid amount and date.");
        return;
    }
    
    setIsSubmitting(true);
    
    try {
        await addExpense({
            amount: Number(amount),
            category: category,
            date: date,
            notes: notes,
        });
        
        setSuccessMessage(`Expense of ₹${Number(amount).toLocaleString()} added successfully!`);
        setCategory("");
        setAmount("");
        setNotes("");
        // Keep date for convenience, but reset if needed: setDate(new Date().toISOString().split('T')[0]);
        
    } catch (error) {
        setErrorMessage("Failed to add expense. Please try again.");
        console.error("Add Expense Error:", error);
    } finally {
        setIsSubmitting(false);
        setTimeout(() => setSuccessMessage(""), 3000);
        setTimeout(() => setErrorMessage(""), 3000);
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-4xl mx-auto pb-24 md:pb-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="rounded-full hover:bg-muted"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl">Add Expense</h1>
          <p className="text-muted-foreground">Track your spending</p>
        </div>
      </div>

      {/* Expense Form */}
      <Card className="bg-card border border-border rounded-[20px] p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {successMessage && (
              <div className="bg-green-500/10 text-green-500 border border-green-500/50 p-3 rounded-[12px] text-sm text-center">
                  {successMessage}
              </div>
          )}
          {errorMessage && (
              <div className="bg-red-500/10 text-red-500 border border-red-500/50 p-3 rounded-[12px] text-sm text-center">
                  {errorMessage}
              </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory} required>
              <SelectTrigger className="h-12 rounded-[16px] bg-input-background border-border">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border rounded-[16px]">
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value} className="rounded-[12px]">
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount (₹)</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="h-12 rounded-[16px] bg-input-background border-border text-2xl"
              min="0.01"
              step="any"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-12 rounded-[16px] bg-input-background border-border"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add a note about this expense..."
              className="rounded-[16px] bg-input-background border-border min-h-[100px]"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 rounded-[16px] bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-200"
          >
            {isSubmitting ? (
                 <svg className="animate-spin h-5 w-5 text-primary-foreground" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : (
                <><Plus className="w-5 h-5 mr-2" /> Add Expense</>
            )}
          </Button>
        </form>
      </Card>

      {/* Current Week's Expenses */}
      <div>
        <h2 className="mb-4">Recent Expenses</h2>
        <div className="space-y-3">
          {displayRecentExpenses.length === 0 ? (
              <Card className="bg-card border border-border rounded-[16px] p-4 text-center text-muted-foreground">
                  No recent expenses found for this month.
              </Card>
          ) : (
            displayRecentExpenses.map((expense) => (
              <Card
                key={expense.id}
                className="bg-card border border-border rounded-[16px] p-4 hover:shadow-md hover:shadow-primary/5 transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-muted rounded-[12px] flex items-center justify-center text-2xl flex-shrink-0">
                      {getCategoryEmoji(expense.category)}
                    </div>
                    <div>
                      <p className="capitalize">
                          {categories.find(c => c.value === expense.category)?.label.split(' ')[1] || expense.category}
                      </p>
                      <p className="text-sm text-muted-foreground">{new Date(expense.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                    </div>
                  </div>
                  <p className="text-lg text-secondary">-₹{expense.amount.toLocaleString()}</p>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
