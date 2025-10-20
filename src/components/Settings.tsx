import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { LogOut, User, DollarSign, Loader2 } from "lucide-react";

interface SettingsProps {
    onLogout: () => void;
    userId: string;
    monthlyIncome: number;
    updateIncome: (newIncome: number) => void;
}

export function Settings({ onLogout, userId, monthlyIncome, updateIncome }: SettingsProps) {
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
                        <User className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl">Account Information</h3>
                </div>
                <div className="space-y-2">
                    <Label className="text-muted-foreground">User ID (for support/collaboration)</Label>
                    <div className="bg-muted/50 p-3 rounded-[12px] break-all text-sm font-mono">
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
