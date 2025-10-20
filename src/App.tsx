declare const __app_id: string;
declare const __initial_auth_token: string;

import React, { useState, useEffect, useMemo, useCallback, Fragment, ReactNode } from "react";
import { initializeApp } from "firebase/app";

import { getAuth, signInWithCustomToken, signInAnonymously, signOut, onAuthStateChanged, User, AuthError, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, collection, query, onSnapshot, doc, setDoc, addDoc, serverTimestamp, setLogLevel } from "firebase/firestore";
import { Home, TrendingUp, Target, BarChart3, FileText, Settings as SettingsIcon, ArrowLeft, Plus, Wallet, TrendingDown, Award, AlertCircle, Lightbulb, User as UserIcon, DollarSign, LogOut, Loader2, CheckCircle2, AlertTriangle, Calendar } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";




// ------------------------------------------------------------------
// FIREBASE CONFIGURATION & INITIALIZATION
// Using the user-provided configuration for 'finmate-7aadc'
// ------------------------------------------------------------------

// ✅ Firestore debug logs for local testing
setLogLevel('debug');

const firebaseConfig = {
    apiKey: "AIzaSyAYMGhevXnibj3Fobmh7N_H0QK8Xr5Wd4Q",
    authDomain: "finmate-7aadc.firebaseapp.com",
    projectId: "finmate-7aadc",
    storageBucket: "finmate-7aadc.firebasestorage.app",
    messagingSenderId: "159787162771",
    appId: "1:159787162771:web:18f5c10f5b76cf0e25c166",
    measurementId: "G-FNYT12JZJ9"
};

// Canvas provided variables (Used for unique storage path and auth token)
const appId = typeof __app_id !== 'undefined' ? __app_id : firebaseConfig.projectId;
const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : '';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);


// --- INTERFACES ---

interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
  notes: string;
  createdAt: number; // timestamp
}

interface Goal {
  id: string;
  name: string;
  target: number;
  current: number; 
  icon: string;
  completed: boolean;
}

interface UserProfile {
  monthlyIncome: number;
}

interface MonthlyData {
    monthlyIncome: number;
    totalExpenses: number;
    totalSavings: number;
    balance: number;
    spendingPercentage: number;
    categoryData: { name: string; value: number; color: string }[];
    totalGoalTarget: number;
    totalGoalCurrent: number;
    monthlyExpenses: Expense[];
}

// --- MOCK UI COMPONENTS (SHADCN/UI REPLACEMENTS) ---
// These are simplified components to resolve the missing file imports.

const Card = ({ className = "", children }: { className?: string, children: ReactNode }) => (
    <div className={`rounded-xl border bg-card text-card-foreground shadow-sm ${className}`}>
        {children}
    </div>
);

const Button = ({ onClick, children, className = "", variant, size, type = "button", disabled = false, ...props }: { onClick?: (e?: any) => void, children: ReactNode, className?: string, variant?: 'default' | 'outline' | 'ghost' | 'destructive', size?: 'default' | 'icon', type?: 'button' | 'submit', disabled?: boolean }) => {
    let baseStyle = "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2";
    if (variant === 'outline') baseStyle = "border border-input bg-background hover:bg-accent hover:text-accent-foreground";
    if (variant === 'ghost') baseStyle = "hover:bg-accent hover:text-accent-foreground";
    if (variant === 'destructive') baseStyle = "bg-red-500 text-white hover:bg-red-600";
    if (size === 'icon') baseStyle = "h-9 w-9";

    return (
        <button 
            type={type} 
            onClick={onClick} 
            className={`${baseStyle} ${className}`} 
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};

const Input = ({ className = "", type = "text", value, onChange, placeholder, ...props }: { className?: string, type?: string, value: string | number, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder?: string, [key: string]: any }) => (
    <input
        type={type}
        className={`flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...props}
    />
);

const Label = ({ htmlFor, children, className = "" }: { htmlFor: string, children: ReactNode, className?: string }) => (
    <label htmlFor={htmlFor} className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}>
        {children}
    </label>
);

const Textarea = ({ className = "", value, onChange, placeholder, ...props }: { className?: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void, placeholder?: string, [key: string]: any }) => (
    <textarea
        className={`flex min-h-[60px] w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...props}
    />
);

// Simple mock for Select functionality
const SelectItem = ({ value, children, className="" }: { value: string, children: ReactNode, className?: string }) => (
    <option value={value} className={`p-2 hover:bg-accent ${className}`}>{children}</option>
);
const SelectTrigger = ({ children, className="" }: { children: ReactNode, className?: string }) => <>{children}</>;
const SelectValue = ({ placeholder }: { placeholder: string }) => <>{placeholder}</>;
const SelectContent = ({ children, className="" }: { children: ReactNode, className?: string }) => <>{children}</>;

const Select = ({ value, onValueChange, children }: { value: string, onValueChange: (value: string) => void, children: ReactNode }) => (
    <select
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className="flex h-12 w-full rounded-lg border border-input bg-input-background px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
    >
        {children}
    </select>
);

const Progress = ({ value, className = "" }: { value: number, className?: string }) => (
    <div className={`relative h-2 w-full overflow-hidden rounded-full bg-muted ${className}`}>
        <div
            style={{ width: `${Math.min(100, value)}%` }}
            className="h-full bg-primary transition-all"
        />
    </div>
);

// Simple Dialog mock (needs external state management)
const Dialog = ({ open, onOpenChange, children }: { open: boolean, onOpenChange: (open: boolean) => void, children: ReactNode }) => {
    if (!open) return <>{children}</>;
    // Find DialogTrigger children to attach the close functionality
    const childrenArray = React.Children.toArray(children);
    const trigger = childrenArray.find(child => (child as any).type === DialogTrigger);
    
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => onOpenChange(false)}>
            <div className="max-w-md w-full" onClick={(e) => e.stopPropagation()}>
                {childrenArray.map((child, index) => {
                    if ((child as any).type === DialogContent) return <Fragment key={index}>{child}</Fragment>;
                    return null;
                })}
            </div>
            {trigger}
        </div>
    );
};
const DialogTrigger = ({ asChild = true, children }: { asChild?: boolean, children: ReactNode }) => <>{children}</>;
const DialogContent = ({ children, className="" }: { children: ReactNode, className?: string }) => (
    <Card className={`rounded-xl border bg-card p-6 shadow-lg ${className}`}>
        {children}
    </Card>
);
const DialogHeader = ({ children }: { children: ReactNode }) => <div className="space-y-1.5 text-center sm:text-left">{children}</div>;
const DialogTitle = ({ children }: { children: ReactNode }) => <h4 className="text-lg font-semibold leading-none tracking-tight">{children}</h4>;


// --- APPLICATION COMPONENTS (MERGED) ---

// Nav categories list (reused by AddExpense and App for category name mapping)
const navCategories = [
    { value: "food", label: "🍔 Food & Dining", emoji: "🍔" },
    { value: "transport", label: "🚌 Transport", emoji: "🚌" },
    { value: "education", label: "📚 Education", emoji: "📚" },
    { value: "entertainment", label: "🎬 Entertainment", emoji: "🎬" },
    { value: "shopping", label: "🛍️ Shopping", emoji: "🛍️" },
    { value: "utilities", label: "💡 Utilities", emoji: "💡" },
    { value: "health", label: "⚕️ Health", emoji: "⚕️" },
    { value: "other", label: "📦 Other", emoji: "📦" },
];

// 1. Navigation
function Navigation({ currentPage, onNavigate }: { currentPage: string, onNavigate: (page: string) => void }) {
    const navItems = [
        { id: "dashboard", label: "Home", icon: Home },
        { id: "add-expense", label: "Add", icon: TrendingUp },
        { id: "goals", label: "Goals", icon: Target },
        { id: "analytics", label: "Analytics", icon: BarChart3 },
        { id: "reports", label: "Reports", icon: FileText },
        { id: "settings", label: "Settings", icon: SettingsIcon },
    ];

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-card border-r border-border flex-col p-4">
                {/* Logo */}
                <div className="mb-8 p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-[12px] flex items-center justify-center">
                            <span className="text-2xl">💸</span>
                        </div>
                        <div>
                            <h2 className="text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                FinMate
                            </h2>
                            <p className="text-xs text-muted-foreground">Budget Tracker</p>
                        </div>
                    </div>
                </div>

                {/* Navigation Items */}
                <nav className="flex-1 space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentPage === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => onNavigate(item.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-[12px] transition-all duration-200 ${
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                                }`}
                            >
                                <Icon className="w-5 h-5" />
                                <span>{item.label}</span>
                            </button>
                        );
                    })}
                </nav>
            </aside>

            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
                <div className="grid grid-cols-6 gap-1 p-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentPage === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => onNavigate(item.id)}
                                className={`flex flex-col items-center gap-1 py-2 px-1 rounded-[12px] transition-all duration-200 ${
                                    isActive
                                        ? "text-primary"
                                        : "text-muted-foreground"
                                }`}
                            >
                                <Icon className="w-5 h-5" />
                                <span className="text-xs">{item.label}</span>
                            </button>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}

// 2. LoginScreen
function LoginScreen({ onLogin, onAnonLogin }: { onLogin: (email: string, password: string, isSignUp: boolean) => Promise<string>, onAnonLogin: () => void }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSignUp, setIsSignUp] = useState(false);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            setError("Please fill in both email and password.");
            return;
        }
        setError("");
        setIsLoading(true);

        const authError = await onLogin(email, password, isSignUp);
        if (authError) {
            // Basic user-friendly error mapping
            if (authError.includes("auth/wrong-password")) {
                setError("Invalid email or password.");
            } else if (authError.includes("auth/user-not-found")) {
                setError("No account found with this email.");
            } else if (authError.includes("auth/email-already-in-use")) {
                setError("This email is already registered. Try signing in.");
                setIsSignUp(false);
            } else {
                setError(authError);
            }
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen w-full bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-card border border-border rounded-[24px] p-8 shadow-2xl">
                    {/* Logo and Branding */}
                    <div className="text-center mb-8">
                        <div className="inline-block bg-primary/10 p-4 rounded-[20px] mb-4">
                            <span className="text-4xl">💸</span>
                        </div>
                        <h1 className="text-3xl mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            FinMate
                        </h1>
                        <p className="text-muted-foreground">Smart Student Budget Tracker</p>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="bg-red-500/10 text-red-500 border border-red-500/50 p-3 rounded-[12px] text-sm text-center">
                                {error}
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="student@university.edu"
                                className="bg-input-background border-border rounded-[16px] h-12"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                className="bg-input-background border-border rounded-[16px] h-12"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 rounded-[16px] bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 shadow-lg shadow-primary/20"
                        >
                            {isLoading ? (
                                <svg className="animate-spin h-5 w-5 text-primary-foreground" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : isSignUp ? 'Sign Up' : 'Sign In'}
                        </Button>
                    </form>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-border"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="bg-card px-4 text-muted-foreground">or</span>
                        </div>
                    </div>

                    <Button
                        variant="outline"
                        className="w-full h-12 rounded-[16px] border-border hover:bg-muted/50 transition-all duration-200 mb-4"
                        onClick={() => onAnonLogin()}
                    >
                        Continue as Guest
                    </Button>

                    <p className="text-center text-sm text-muted-foreground mt-6">
                        {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                        <button
                            onClick={() => {
                                setIsSignUp(!isSignUp);
                                setError("");
                            }}
                            className="text-primary hover:text-primary/80"
                        >
                            {isSignUp ? 'Sign In' : 'Sign up'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}

// 3. Dashboard
function Dashboard({ onAddExpense, data }: { onAddExpense: () => void, data: MonthlyData }) {

    const {
        monthlyIncome: income,
        totalExpenses: expenses,
        balance,
        spendingPercentage,
        totalGoalTarget: savingsGoal,
        totalGoalCurrent: currentSavings
    } = data;

    const budgetHealth = income > 0 ? Math.round((balance / income) * 100) : 0;
    const savingsProgress = savingsGoal > 0 ? (currentSavings / savingsGoal) * 100 : 0;

    const tips = [
        "Track every expense, no matter how small! 📝",
        "Set aside 20% of your income for savings 🎯",
        "Cook at home to save up to ₹5000/month 🍳",
        "Use student discounts whenever possible 🎓",
        "Review your subscriptions and cancel any you don't use ✂️",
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
                <span className="hidden md:block text-sm text-muted-foreground">
                    User ID: {auth?.currentUser?.uid || 'Guest'}
                </span>
            </div>

            {/* Motivational Banner */}
            <Card className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-[20px] p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10 text-8xl">😄</div>
                <p className="relative z-10">
                    Save now, smile later 😄
                </p>
            </Card>

            {/* Alert Banner */}
            {expenses > income && (
                <Card className="bg-red-500/10 border border-red-500/30 rounded-[20px] p-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-red-500">
                            You've overspent your monthly income! Your expenses (₹{expenses.toLocaleString()}) exceed your income (₹{income.toLocaleString()}).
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
                    <h2 className={`text-2xl ${balance < 0 ? 'text-red-500' : 'text-primary'}`}>
                        ₹{Math.abs(balance).toLocaleString()} {balance < 0 ? '(Overspent)' : ''}
                    </h2>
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
                                    strokeDashoffset={`${2 * Math.PI * 70 * (1 - Math.max(0, budgetHealth) / 100)}`}
                                    className={
                                        budgetHealth >= 70 ? 'text-green-500' :
                                            budgetHealth >= 40 ? 'text-yellow-500' :
                                                'text-red-500'
                                    }
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-4xl">{Math.max(0, budgetHealth)}</span>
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
                                    strokeDashoffset={`${2 * Math.PI * 70 * (1 - Math.min(100, savingsProgress) / 100)}`}
                                    className="text-primary"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl">{Math.round(Math.min(100, savingsProgress))} %</span>
                                <span className="text-xs text-muted-foreground mt-1">Complete</span>
                            </div>
                        </div>
                    </div>
                    {savingsGoal > 0 ? (
                        <p className="text-center text-sm text-muted-foreground">
                            ₹{(savingsGoal - currentSavings).toLocaleString()} more to reach your goal! 🎯
                        </p>
                    ) : (
                        <p className="text-center text-sm text-muted-foreground">
                            Set a goal to start tracking your savings progress!
                        </p>
                    )}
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

// 4. AddExpense
function AddExpense({ onBack, addExpense, recentExpenses }: { onBack: () => void, addExpense: (expenseData: Omit<Expense, 'id' | 'createdAt'>) => void, recentExpenses: Expense[] }) {
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [notes, setNotes] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const categories = navCategories; // Reusing categories list

    // Sort recent expenses by date (most recent first) and slice for display
    const displayRecentExpenses = [...recentExpenses]
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 5);

    const getCategoryEmoji = (value: string) => {
        return categories.find(c => c.value === value)?.emoji || '💰';
    };
    
    const getCategoryLabel = (value: string) => {
        const cat = categories.find(c => c.value === value);
        return cat?.label.split(' ')[1] || cat?.value || 'Other';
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
                                                {getCategoryLabel(expense.category)}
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

// 5. SavingsGoals
function SavingsGoals({ goals, addGoal, currentSavings }: { goals: Goal[], addGoal: (goalData: Omit<Goal, 'id' | 'current' | 'completed'>) => void, currentSavings: number }) {
    const [isOpen, setIsOpen] = useState(false);
    const [goalName, setGoalName] = useState("");
    const [targetAmount, setTargetAmount] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const totalTarget = goals.reduce((sum, g) => sum + g.target, 0);
    const totalCompleted = goals.filter(g => g.completed).length;

    const handleAddGoal = async () => {
        setErrorMessage("");
        if (!goalName || !targetAmount || parseInt(targetAmount) <= 0) {
            setErrorMessage("Please enter a valid name and target amount.");
            return;
        }

        setIsSubmitting(true);

        try {
            await addGoal({
                name: goalName,
                target: parseInt(targetAmount),
                icon: "🎯", // Default icon
            });

            setGoalName("");
            setTargetAmount("");
            setIsOpen(false);

        } catch (error) {
            setErrorMessage("Failed to create goal. Please try again.");
            console.error("Add Goal Error:", error);
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setErrorMessage(""), 3000);
        }
    };

    // NOTE: In a real app, 'current' amount should be tracked by dedicated savings transactions.
    // We update the progress display here based on stored 'current' value.
    const updatedGoals = goals.map(goal => {
        const progress = (goal.current / goal.target) * 100;
        const completed = progress >= 100;
        return { ...goal, completed: completed, progress: progress };
    });

    return (
        <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto pb-24 md:pb-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl mb-1">Savings Goals 🎯</h1>
                    <p className="text-muted-foreground">Track your financial targets. Current Monthly Savings: ₹{currentSavings.toLocaleString()}</p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogTrigger asChild>
    <Button className="rounded-[16px] bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
      <Plus className="w-5 h-5 mr-2" />
      Add Goal
    </Button>
  </DialogTrigger>

  {/* Always render DialogContent */}
  <DialogContent className="bg-card border-border rounded-[20px]">
    <DialogHeader>
      <DialogTitle>Create New Goal</DialogTitle>
    </DialogHeader>

    {errorMessage && (
      <div className="bg-red-500/10 text-red-500 border border-red-500/50 p-3 rounded-[12px] text-sm text-center">
        {errorMessage}
      </div>
    )}

    <div className="space-y-4 mt-4">
      <div className="space-y-2">
        <Label htmlFor="goalName">Goal Name</Label>
        <Input
          id="goalName"
          value={goalName}
          onChange={(e) => setGoalName(e.target.value)}
          placeholder="e.g., New Laptop"
          className="h-12 rounded-[16px] bg-input-background border-border"
          required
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
          min="1"
          step="1"
          required
        />
      </div>
      <Button
        onClick={handleAddGoal}
        disabled={isSubmitting}
        className="w-full h-12 rounded-[16px] bg-primary hover:bg-primary/90 text-primary-foreground"
      >
        {isSubmitting ? 'Adding...' : 'Create Goal'}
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
                    <p className="text-3xl">{totalCompleted}</p>
                </Card>

                <Card className="bg-card border border-border rounded-[20px] p-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-accent/10 rounded-[12px]">
                            <span className="text-xl">💰</span>
                        </div>
                        <p className="text-muted-foreground">Total Target</p>
                    </div>
                    <p className="text-3xl">₹{totalTarget.toLocaleString()}</p>
                </Card>
            </div>

            {/* Goals Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {updatedGoals.length === 0 ? (
                    <Card className="col-span-1 md:col-span-2 text-center border border-dashed rounded-[20px] p-8 text-muted-foreground">
                        <Target className="w-8 h-8 mx-auto mb-2" />
                        No savings goals created yet. Click 'Add Goal' to start saving!
                    </Card>
                ) : (
                    updatedGoals.map((goal) => {
                        const progress = goal.progress || 0;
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
                    })
                )}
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

// 6. Analytics
function Analytics({ categoryData, totalExpenses, totalIncome }: { categoryData: { name: string; value: number; color: string }[], totalExpenses: number, totalIncome: number }) {

    // Mock historical data (cannot be truly dynamic without more data)
    const monthlyData = [
        { month: "Jul", spending: 15000, saving: 8000 },
        { month: "Aug", spending: 17000, saving: 7000 },
        { month: "Sep", spending: 16500, saving: 7500 },
    ];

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
    const budgetHealth = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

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

// 7. Reports
function Reports({ data }: { data: MonthlyData }) {
    const today = new Date();
    const currentMonth = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const { monthlyIncome: income, totalExpenses: expenses, totalSavings: savings, categoryData } = data;

    const savingsRate = income > 0 ? ((savings / income) * 100).toFixed(1) : '0.0';

    const totalSpending = categoryData.reduce((sum, c) => sum + c.value, 0);

    const categoryBreakdown = categoryData.map(c => ({
        category: c.name,
        amount: c.value,
        icon: c.name.startsWith('Food') ? '🍔' : c.name.startsWith('Transport') ? '🚌' : c.name.startsWith('Education') ? '📚' : c.name.startsWith('Entertainment') ? '🎬' : c.name.startsWith('Shopping') ? '🛍️' : '📦',
        percentage: totalSpending > 0 ? (c.value / totalSpending * 100).toFixed(1) : '0.0',
    }));

    // Mock historical data (for the trend table)
    const mockMonthlyTrend = [
        { month: "July", income: 24000, expenses: 16000, savings: 8000 },
        { month: "August", income: 24000, expenses: 17000, savings: 7000 },
        { month: "September", income: 25000, expenses: 17500, savings: 7500 },
    ];
    
    const monthlyTrend = [
        ...mockMonthlyTrend,
        { month: new Date().toLocaleDateString('en-US', { month: 'long' }), income: income, expenses: expenses, savings: savings },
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
                        <span className="text-sm text-green-500">Income</span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-1">Total Income</p>
                    <h2 className="text-2xl">₹{income.toLocaleString()}</h2>
                </Card>

                <Card className="bg-card border border-border rounded-[20px] p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-secondary/10 rounded-[16px]">
                            <TrendingDown className="w-6 h-6 text-secondary" />
                        </div>
                        <span className="text-sm text-secondary">Expenses</span>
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
                    {categoryBreakdown.length === 0 ? (
                        <p className="text-center text-muted-foreground">No spending data for this month to generate a breakdown.</p>
                    ) : (
                        categoryBreakdown.map((item, index) => (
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
                        ))
                    )}
                </div>
            </Card>

            {/* Monthly Trend */}
            <Card className="bg-card border border-border rounded-[20px] p-6">
                <h3 className="mb-6">4-Month Trend (Mock Historical)</h3>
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
                                const rate = month.income > 0 ? ((month.savings / month.income) * 100).toFixed(1) : '0.0';
                                const isCurrentMonth = index === monthlyTrend.length - 1;
                                return (
                                    <tr key={index} className={`border-b border-border/50 ${isCurrentMonth ? 'font-bold bg-primary/5' : ''}`}>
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
                        <span>Your current savings rate is {savingsRate}%. Target a rate of 30% for improved financial security.</span>
                    </li>
                    {categoryBreakdown.length > 0 && categoryBreakdown[0].category && (
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            <span>{categoryBreakdown[0].category} is your highest spending category at {categoryBreakdown[0].percentage}% of total expenses.</span>
                        </li>
                    )}
                    <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Reviewing your expenses in high-cost categories can help boost your savings.</span>
                    </li>
                </ul>
            </Card>
        </div>
    );
}

// 8. Settings
function Settings({ onLogout, userId, monthlyIncome, updateIncome }: { onLogout: () => void, userId: string, monthlyIncome: number, updateIncome: (newIncome: number) => void }) {
    const [income, setIncome] = useState(String(monthlyIncome));
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'success' | 'error' | null>(null);

    const handleIncomeSave = async () => {
        setSaveStatus(null);
        const newIncome = Number(income);
        if (isNaN(newIncome) || newIncome < 0) {
            setSaveStatus('error');
            return;
        }

        setIsSaving(true);
        try {
            await updateIncome(newIncome);
            setSaveStatus('success');
        } catch (e) {
            setSaveStatus('error');
            console.error(e);
        } finally {
            setIsSaving(false);
            setTimeout(() => setSaveStatus(null), 3000);
        }
    };

    return (
        <div className="p-4 md:p-6 space-y-6 max-w-4xl mx-auto pb-24 md:pb-6">
            <h1 className="text-3xl mb-1">Settings ⚙️</h1>
            <p className="text-muted-foreground">Manage your profile and preferences.</p>

            {/* User Info */}
            <Card className="bg-card border border-border rounded-[20px] p-6 space-y-4">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-[16px]">
                        <UserIcon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl">Account Information</h3>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="userIdDisplay" className="text-muted-foreground">User ID (for support/collaboration)</Label>
                    <div id="userIdDisplay" className="bg-muted/50 p-3 rounded-[12px] break-all text-sm font-mono">
                        {userId}
                    </div>
                </div>
            </Card>

            {/* Income Settings */}
            <Card className="bg-card border border-border rounded-[20px] p-6 space-y-4">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-accent/10 rounded-[16px]">
                        <DollarSign className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-xl">Financial Settings</h3>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="monthlyIncome">Monthly Income (₹)</Label>
                    <Input
                        id="monthlyIncome"
                        type="number"
                        value={income}
                        onChange={(e) => setIncome(e.target.value)}
                        placeholder="e.g., 25000"
                        className="h-12 rounded-[16px] bg-input-background border-border"
                        min="0"
                    />
                </div>

                <Button
                    onClick={handleIncomeSave}
                    disabled={isSaving || Number(income) === monthlyIncome}
                    className={`w-full h-12 rounded-[16px] transition-all duration-200 ${
                        saveStatus === 'success' ? 'bg-green-500 hover:bg-green-600' :
                            saveStatus === 'error' ? 'bg-red-500 hover:bg-red-600' :
                                'bg-primary hover:bg-primary/90'
                        }`}
                >
                    {isSaving ? (
                        <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Saving...</>
                    ) : saveStatus === 'success' ? (
                        'Income Saved! 🎉'
                    ) : saveStatus === 'error' ? (
                        'Save Failed 😢'
                    ) : (
                        'Save Monthly Income'
                    )}
                </Button>
            </Card>

            {/* Logout */}
            <Card className="bg-card border border-border rounded-[20px] p-6">
                <Button
                    onClick={onLogout}
                    variant="destructive"
                    className="w-full h-12 rounded-[16px] bg-secondary/80 hover:bg-secondary text-white shadow-lg shadow-secondary/30 transition-all duration-200"
                >
                    <LogOut className="w-5 h-5 mr-2" />
                    Sign Out
                </Button>
            </Card>
        </div>
    );
}


// --- MAIN APP COMPONENT ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [profile, setProfile] = useState<UserProfile>({ monthlyIncome: 25000 }); // Default Income

  const userId = user?.uid || 'anonymous';
  const isLoggedIn = !!user;

  // 1. INITIAL AUTHENTICATION AND LISTENER
  useEffect(() => {
    const signInUser = async () => {
      try {
        if (initialAuthToken) {
          // Sign in using the provided Canvas custom token
          await signInWithCustomToken(auth, initialAuthToken);
        } else {
          // If no custom token, sign in anonymously for persistent guest data
          await signInAnonymously(auth);
        }
      } catch (error) {
        console.error("Firebase Auth Error on startup:", error);
      }
    };

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
    });

    if (!isAuthReady) {
      signInUser();
    }

    return () => unsubscribe();
  }, [isAuthReady]);

  // 2. FIRESTORE DATA FETCHING (EXPENSES, GOALS, PROFILE)
  useEffect(() => {
    // Reset state if user logs out or is null
    if (!user) {
      setExpenses([]);
      setGoals([]);
      setProfile({ monthlyIncome: 25000 });
      return;
    }

    // --- Expenses Listener ---
    const expensesCollectionRef = collection(db, `artifacts/${appId}/users/${userId}/expenses`);
    const expensesQuery = query(expensesCollectionRef);
    
    const unsubscribeExpenses = onSnapshot(expensesQuery, (snapshot) => {
      const fetchedExpenses = snapshot.docs.map(doc => ({
        id: doc.id,
        amount: doc.data().amount,
        category: doc.data().category,
        date: doc.data().date,
        notes: doc.data().notes,
        createdAt: doc.data().createdAt || Date.now(),
      } as Expense));
      setExpenses(fetchedExpenses);
    }, (error) => {
      console.error("Error fetching expenses:", error);
    });
    
    // --- Goals Listener ---
    const goalsCollectionRef = collection(db, `artifacts/${appId}/users/${userId}/goals`);
    const unsubscribeGoals = onSnapshot(goalsCollectionRef, (snapshot) => {
      const fetchedGoals = snapshot.docs.map(doc => ({
        id: doc.id,
        name: doc.data().name,
        target: doc.data().target,
        current: doc.data().current || 0,
        icon: doc.data().icon || '🎯',
        completed: doc.data().completed || false,
      } as Goal));
      setGoals(fetchedGoals);
    }, (error) => {
      console.error("Error fetching goals:", error);
    });

    // --- Profile Listener (for Income) ---
    const profileDocRef = doc(db, `artifacts/${appId}/users/${userId}/profile`, 'settings');
    const unsubscribeProfile = onSnapshot(profileDocRef, (docSnapshot) => {
        if (docSnapshot.exists()) {
            setProfile(docSnapshot.data() as UserProfile);
        } else {
            // Set default profile if none exists
            setDoc(profileDocRef, { monthlyIncome: 25000 });
        }
    }, (error) => {
        console.error("Error fetching profile:", error);
    });

    return () => {
      unsubscribeExpenses();
      unsubscribeGoals();
      unsubscribeProfile();
    };
  }, [user, userId]); // Re-run when user changes

  // 3. AUTH FUNCTIONS (Passed to LoginScreen)
  const handleAuth = useCallback(async (email: string, password: string, isSignUp: boolean) => {
    let errorMessage = '';
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error) {
      const firebaseError = error as AuthError;
      errorMessage = firebaseError.message;
    }
    return errorMessage;
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setCurrentPage("dashboard");
  };

  // 4. CRUD FUNCTIONS (Passed to Child Components)

  // Expense CRUD
  const addExpense = useCallback(async (expenseData: Omit<Expense, 'id' | 'createdAt'>) => {
    if (!user) return;
    try {
      await addDoc(collection(db, `artifacts/${appId}/users/${userId}/expenses`), {
        ...expenseData,
        amount: Number(expenseData.amount),
        createdAt: Date.now(),
      });
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  }, [user, userId]);

  // Goal CRUD
  const addGoal = useCallback(async (goalData: Omit<Goal, 'id' | 'current' | 'completed'>) => {
    if (!user) return;
    try {
      await addDoc(collection(db, `artifacts/${appId}/users/${userId}/goals`), {
        ...goalData,
        target: Number(goalData.target),
        current: 0,
        completed: false,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error adding goal:", error);
    }
  }, [user, userId]);
  
  const updateProfileIncome = useCallback(async (newIncome: number) => {
      if (!user) return;
      try {
          const profileDocRef = doc(db, `artifacts/${appId}/users/${userId}/profile`, 'settings');
          await setDoc(profileDocRef, { monthlyIncome: newIncome }, { merge: true });
          setProfile(prev => ({...prev, monthlyIncome: newIncome}));
      } catch (error) {
          console.error("Error updating income:", error);
      }
  }, [user, userId]);

  // 5. MEMOIZED MONTHLY DATA CALCULATION (for Dashboard, Reports, Analytics)
  const monthlyData = useMemo(() => {
    const today = new Date();
    const currentMonthStr = today.toISOString().slice(0, 7); // YYYY-MM
    
    // Filter expenses for the current month
    const monthlyExpenses = expenses.filter(e => e.date.startsWith(currentMonthStr));
    const totalExpenses = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);
    const monthlyIncome = profile.monthlyIncome;
    const balance = monthlyIncome - totalExpenses;
    const totalSavings = balance > 0 ? balance : 0;
    const spendingPercentage = (totalExpenses / monthlyIncome) * 100;

    // Aggregate expenses by category
    const categoryMap = monthlyExpenses.reduce((map, e) => {
      map.set(e.category, (map.get(e.category) || 0) + e.amount);
      return map;
    }, new Map<string, number>());
    
    const categoryData = Array.from(categoryMap.entries()).map(([category, amount]) => {
        const categoryLabel = (
          navCategories.find(c => c.value === category)?.label || category
        );
        return {
            name: categoryLabel.split(' ')[1] || categoryLabel, // Just the name part
            value: amount,
            color: '#95bedf', // Placeholder color, can be refined later
        };
    });

    const totalGoalTarget = goals.reduce((sum, g) => sum + g.target, 0);
    const totalGoalCurrent = goals.reduce((sum, g) => sum + g.current, 0);


    return {
      monthlyIncome,
      totalExpenses,
      totalSavings,
      balance,
      spendingPercentage,
      categoryData,
      totalGoalTarget,
      totalGoalCurrent,
      monthlyExpenses, // full list for AddExpense
    };
  }, [expenses, goals, profile]);

  if (!isAuthReady) {
    return (
      <div className="min-h-screen w-full bg-background text-foreground flex items-center justify-center">
        <div className="p-4 rounded-xl bg-card border border-border flex items-center gap-3">
          <svg className="animate-spin h-5 w-5 text-primary" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading Finance Mate...
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleAuth} onAnonLogin={() => signInAnonymously(auth)} />;
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="md:ml-64">
        {currentPage === "dashboard" && (
          <Dashboard
            onAddExpense={() => setCurrentPage("add-expense")}
            data={monthlyData}
          />
        )}
        {currentPage === "add-expense" && (
          <AddExpense
            onBack={() => setCurrentPage("dashboard")}
            addExpense={addExpense}
            recentExpenses={monthlyData.monthlyExpenses}
          />
        )}
        {currentPage === "goals" && (
          <SavingsGoals 
            goals={goals} 
            addGoal={addGoal} 
            currentSavings={monthlyData.totalSavings}
          />
        )}
        {currentPage === "analytics" && (
          <Analytics 
            categoryData={monthlyData.categoryData} 
            totalExpenses={monthlyData.totalExpenses}
            totalIncome={monthlyData.monthlyIncome}
          />
        )}
        {currentPage === "reports" && (
          <Reports 
            data={monthlyData}
          />
        )}
        {currentPage === "settings" && (
          <Settings 
            onLogout={handleLogout}
            userId={userId}
            monthlyIncome={profile.monthlyIncome}
            updateIncome={updateProfileIncome}
          />
        )}
      </main>
    </div>
  );
}
