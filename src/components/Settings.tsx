import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { User, Wallet, Bell, Moon, Sun, LogOut, Save } from "lucide-react";

interface SettingsProps {
  onLogout: () => void;
}

export function Settings({ onLogout }: SettingsProps) {
  const [monthlyIncome, setMonthlyIncome] = useState("25000");
  const [savingsGoal, setSavingsGoal] = useState("10000");
  const [darkMode, setDarkMode] = useState(true);
  const [budgetAlerts, setBudgetAlerts] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);

  const handleSave = () => {
    alert("Settings saved successfully! ✅");
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-4xl mx-auto pb-24 md:pb-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-1">Settings ⚙️</h1>
        <p className="text-muted-foreground">Manage your preferences</p>
      </div>

      {/* Profile Section */}
      <Card className="bg-card border border-border rounded-[20px] p-6">
        <div className="flex items-center gap-3 mb-6">
          <User className="w-5 h-5 text-primary" />
          <h3>Profile Information</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-3xl">
              👤
            </div>
            <div>
              <p className="text-lg">Student User</p>
              <p className="text-sm text-muted-foreground">student@university.edu</p>
              <Button variant="link" className="h-auto p-0 text-primary">
                Change Photo
              </Button>
            </div>
          </div>
          <Separator className="bg-border" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                defaultValue="Student User"
                className="h-12 rounded-[16px] bg-input-background border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                defaultValue="student@university.edu"
                className="h-12 rounded-[16px] bg-input-background border-border"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Financial Settings */}
      <Card className="bg-card border border-border rounded-[20px] p-6">
        <div className="flex items-center gap-3 mb-6">
          <Wallet className="w-5 h-5 text-primary" />
          <h3>Financial Settings</h3>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="income">Monthly Income (₹)</Label>
            <Input
              id="income"
              type="number"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(e.target.value)}
              className="h-12 rounded-[16px] bg-input-background border-border"
            />
            <p className="text-sm text-muted-foreground">
              Your regular monthly income from all sources
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="goal">Monthly Savings Goal (₹)</Label>
            <Input
              id="goal"
              type="number"
              value={savingsGoal}
              onChange={(e) => setSavingsGoal(e.target.value)}
              className="h-12 rounded-[16px] bg-input-background border-border"
            />
            <p className="text-sm text-muted-foreground">
              Target amount you want to save each month
            </p>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="bg-card border border-border rounded-[20px] p-6">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-primary" />
          <h3>Notifications</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <p>Budget Alerts</p>
              <p className="text-sm text-muted-foreground">
                Get notified when spending exceeds 75% of income
              </p>
            </div>
            <Switch
              checked={budgetAlerts}
              onCheckedChange={setBudgetAlerts}
            />
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <p>Email Notifications</p>
              <p className="text-sm text-muted-foreground">
                Receive monthly financial reports via email
              </p>
            </div>
            <Switch
              checked={emailNotifications}
              onCheckedChange={setEmailNotifications}
            />
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <p>Savings Reminders</p>
              <p className="text-sm text-muted-foreground">
                Daily reminders to track expenses
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>

      {/* Appearance */}
      <Card className="bg-card border border-border rounded-[20px] p-6">
        <div className="flex items-center gap-3 mb-6">
          {darkMode ? (
            <Moon className="w-5 h-5 text-primary" />
          ) : (
            <Sun className="w-5 h-5 text-primary" />
          )}
          <h3>Appearance</h3>
        </div>
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <p>Dark Mode</p>
            <p className="text-sm text-muted-foreground">
              Currently {darkMode ? 'enabled' : 'disabled'}
            </p>
          </div>
          <Switch
            checked={darkMode}
            onCheckedChange={setDarkMode}
          />
        </div>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          onClick={handleSave}
          className="flex-1 h-12 rounded-[16px] bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
        >
          <Save className="w-5 h-5 mr-2" />
          Save Changes
        </Button>
        <Button
          onClick={onLogout}
          variant="outline"
          className="flex-1 h-12 rounded-[16px] border-secondary text-secondary hover:bg-secondary/10"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </Button>
      </div>

      {/* App Info */}
      <Card className="bg-muted/30 border border-border rounded-[20px] p-6">
        <div className="text-center space-y-2">
          <div className="text-3xl mb-2">💸</div>
          <h3>FinMate</h3>
          <p className="text-sm text-muted-foreground">Smart Student Budget Tracker</p>
          <p className="text-xs text-muted-foreground">Version 1.0.0</p>
        </div>
      </Card>
    </div>
  );
}
