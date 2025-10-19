import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { Dashboard } from "./components/Dashboard";
import { AddExpense } from "./components/AddExpense";
import { SavingsGoals } from "./components/SavingsGoals";
import { Analytics } from "./components/Analytics";
import { Reports } from "./components/Reports";
import { Settings } from "./components/Settings";
import { Navigation } from "./components/Navigation";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage("dashboard");
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main className="md:ml-64">
        {currentPage === "dashboard" && (
          <Dashboard onAddExpense={() => setCurrentPage("add-expense")} />
        )}
        {currentPage === "add-expense" && (
          <AddExpense onBack={() => setCurrentPage("dashboard")} />
        )}
        {currentPage === "goals" && <SavingsGoals />}
        {currentPage === "analytics" && <Analytics />}
        {currentPage === "reports" && <Reports />}
        {currentPage === "settings" && <Settings onLogout={handleLogout} />}
      </main>
    </div>
  );
}
