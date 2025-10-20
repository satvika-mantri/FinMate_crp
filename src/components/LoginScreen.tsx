import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface LoginScreenProps {
  onLogin: (email: string, password: string, isSignUp: boolean) => Promise<string>;
  onAnonLogin: () => void;
}

export function LoginScreen({ onLogin, onAnonLogin }: LoginScreenProps) {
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
