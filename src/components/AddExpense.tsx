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

interface AddExpenseProps {
  onBack: () => void;
}

export function AddExpense({ onBack }: AddExpenseProps) {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState("");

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

  const recentExpenses = [
    { category: "Food & Dining", amount: 350, date: "Oct 14", emoji: "🍔" },
    { category: "Transport", amount: 120, date: "Oct 14", emoji: "🚌" },
    { category: "Entertainment", amount: 500, date: "Oct 13", emoji: "🎬" },
    { category: "Shopping", amount: 1200, date: "Oct 12", emoji: "🛍️" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock expense addition
    alert(`Expense added: ₹${amount} for ${category}`);
    setCategory("");
    setAmount("");
    setNotes("");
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
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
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
            className="w-full h-12 rounded-[16px] bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-200"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Expense
          </Button>
        </form>
      </Card>

      {/* Current Week's Expenses */}
      <div>
        <h2 className="mb-4">This Week's Expenses</h2>
        <div className="space-y-3">
          {recentExpenses.map((expense, index) => (
            <Card
              key={index}
              className="bg-card border border-border rounded-[16px] p-4 hover:shadow-md hover:shadow-primary/5 transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-muted rounded-[12px] flex items-center justify-center text-2xl flex-shrink-0">
                    {expense.emoji}
                  </div>
                  <div>
                    <p>{expense.category}</p>
                    <p className="text-sm text-muted-foreground">{expense.date}</p>
                  </div>
                </div>
                <p className="text-lg text-secondary">-₹{expense.amount}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
