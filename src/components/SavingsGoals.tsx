import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Target, Plus, CheckCircle2 } from "lucide-react";

export function SavingsGoals() {
  const [isOpen, setIsOpen] = useState(false);
  const [goalName, setGoalName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");

  const [goals, setGoals] = useState([
    {
      id: 1,
      name: "New Laptop",
      target: 50000,
      current: 32000,
      icon: "💻",
      completed: false,
    },
    {
      id: 2,
      name: "Emergency Fund",
      target: 20000,
      current: 15000,
      icon: "🆘",
      completed: false,
    },
    {
      id: 3,
      name: "Summer Trip",
      target: 15000,
      current: 15000,
      icon: "✈️",
      completed: true,
    },
    {
      id: 4,
      name: "New Phone",
      target: 30000,
      current: 8000,
      icon: "📱",
      completed: false,
    },
  ]);

  const handleAddGoal = () => {
    if (goalName && targetAmount) {
      const newGoal = {
        id: goals.length + 1,
        name: goalName,
        target: parseInt(targetAmount),
        current: 0,
        icon: "🎯",
        completed: false,
      };
      setGoals([...goals, newGoal]);
      setGoalName("");
      setTargetAmount("");
      setIsOpen(false);
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto pb-24 md:pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-1">Savings Goals 🎯</h1>
          <p className="text-muted-foreground">Track your financial targets</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-[16px] bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
              <Plus className="w-5 h-5 mr-2" />
              Add Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border rounded-[20px]">
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="goalName">Goal Name</Label>
                <Input
                  id="goalName"
                  value={goalName}
                  onChange={(e) => setGoalName(e.target.value)}
                  placeholder="e.g., New Laptop"
                  className="h-12 rounded-[16px] bg-input-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetAmount">Target Amount (₹)</Label>
                <Input
                  id="targetAmount"
                  type="number"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  placeholder="0.00"
                  className="h-12 rounded-[16px] bg-input-background border-border"
                />
              </div>
              <Button
                onClick={handleAddGoal}
                className="w-full h-12 rounded-[16px] bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Create Goal
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Goals Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/10 rounded-[12px]">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <p className="text-muted-foreground">Total Goals</p>
          </div>
          <p className="text-3xl">{goals.length}</p>
        </Card>

        <Card className="bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-500/10 rounded-[12px]">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-muted-foreground">Completed</p>
          </div>
          <p className="text-3xl">{goals.filter(g => g.completed).length}</p>
        </Card>

        <Card className="bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-accent/10 rounded-[12px]">
              <span className="text-xl">💰</span>
            </div>
            <p className="text-muted-foreground">Total Target</p>
          </div>
          <p className="text-3xl">₹{goals.reduce((sum, g) => sum + g.target, 0).toLocaleString()}</p>
        </Card>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((goal) => {
          const progress = (goal.current / goal.target) * 100;
          return (
            <Card
              key={goal.id}
              className={`border rounded-[20px] p-6 hover:shadow-lg transition-all duration-200 ${
                goal.completed
                  ? 'bg-green-500/5 border-green-500/30 hover:shadow-green-500/10'
                  : 'bg-card border-border hover:shadow-primary/5'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-14 h-14 rounded-[16px] flex items-center justify-center text-2xl ${
                    goal.completed ? 'bg-green-500/10' : 'bg-muted'
                  }`}>
                    {goal.completed ? '✅' : goal.icon}
                  </div>
                  <div>
                    <h3 className="mb-1">{goal.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      ₹{goal.current.toLocaleString()} / ₹{goal.target.toLocaleString()}
                    </p>
                  </div>
                </div>
                {goal.completed && (
                  <div className="px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-sm">
                    Complete
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className={goal.completed ? 'text-green-500' : 'text-primary'}>
                    {Math.round(progress)}%
                  </span>
                </div>
                <div className="h-3 bg-muted/50 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      goal.completed ? 'bg-green-500' : 'bg-primary'
                    }`}
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
                {!goal.completed && (
                  <p className="text-sm text-muted-foreground">
                    ₹{(goal.target - goal.current).toLocaleString()} remaining
                  </p>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Motivational Card */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-[20px] p-6">
        <div className="text-center">
          <div className="text-4xl mb-3">🎉</div>
          <h3 className="mb-2">Keep Going!</h3>
          <p className="text-muted-foreground">
            You're doing great! Stay consistent with your savings to achieve your goals faster.
          </p>
        </div>
      </Card>
    </div>
  );
}
