import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { UserProfile } from "@/types/app";
import { DEFAULT_BADGES } from "@/data/fitnessData";

export default function AuthScreen() {
  const { setUser } = useApp();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (mode === "signup" && !name) {
      setError("Please enter your name.");
      return;
    }
    setLoading(true);
    // Simulate auth
    await new Promise(r => setTimeout(r, 800));
    const user: UserProfile = {
      id: Math.random().toString(36).slice(2),
      name: name || email.split("@")[0],
      email,
      onboardingComplete: false,
      highContrast: false,
      notificationsEnabled: true,
    };
    setUser(user);
    setLoading(false);
  };

  const handleGoogle = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const user: UserProfile = {
      id: Math.random().toString(36).slice(2),
      name: "Alex Johnson",
      email: "alex@example.com",
      onboardingComplete: false,
      highContrast: false,
      notificationsEnabled: true,
    };
    setUser(user);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4" style={{ backgroundColor: "#1A6B5A" }}>
            <span className="text-3xl">♿</span>
          </div>
          <h1 className="font-display text-4xl font-semibold mb-2" style={{ color: "#2C3A47" }}>
            AdaptFit
          </h1>
          <p className="text-base" style={{ color: "#2C3A47", opacity: 0.65 }}>
            Fitness built for every body.
          </p>
        </div>

        {/* Card */}
        <div className="card-soft p-8">
          {/* Tabs */}
          <div className="flex rounded-xl p-1 mb-8" style={{ backgroundColor: "#F5F0E8" }}>
            {(["signin", "signup"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setMode(tab)}
                className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                style={{
                  backgroundColor: mode === tab ? "#1A6B5A" : "transparent",
                  color: mode === tab ? "#F5F0E8" : "#2C3A47",
                }}
                aria-pressed={mode === tab}
              >
                {tab === "signin" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {mode === "signup" && (
              <div className="mb-5">
                <label htmlFor="name" className="block text-sm font-semibold mb-2" style={{ color: "#2C3A47" }}>
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3.5 rounded-xl border text-base transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                  style={{ backgroundColor: "#FDFAF4", borderColor: "#D4C9B8", color: "#2C3A47" }}
                  autoComplete="name"
                  aria-required="true"
                />
              </div>
            )}
            <div className="mb-5">
              <label htmlFor="email" className="block text-sm font-semibold mb-2" style={{ color: "#2C3A47" }}>
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3.5 rounded-xl border text-base transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                style={{ backgroundColor: "#FDFAF4", borderColor: "#D4C9B8", color: "#2C3A47" }}
                autoComplete="email"
                aria-required="true"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="password" className="block text-sm font-semibold mb-2" style={{ color: "#2C3A47" }}>
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3.5 rounded-xl border text-base transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                style={{ backgroundColor: "#FDFAF4", borderColor: "#D4C9B8", color: "#2C3A47" }}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                aria-required="true"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 px-4 py-3 rounded-xl text-sm font-medium"
                style={{ backgroundColor: "#FEE2E2", color: "#991B1B" }}
              >
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl text-base font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 disabled:opacity-60"
              style={{ backgroundColor: "#1A6B5A", color: "#F5F0E8" }}
            >
              {loading ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" style={{ borderColor: "#D4C9B8" }} />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 text-sm" style={{ backgroundColor: "#FDFAF4", color: "#2C3A47", opacity: 0.6 }}>
                or continue with
              </span>
            </div>
          </div>

          <button
            onClick={handleGoogle}
            disabled={loading}
            className="w-full py-4 rounded-xl border text-base font-semibold transition-all duration-200 flex items-center justify-center gap-3 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 disabled:opacity-60"
            style={{ backgroundColor: "#FDFAF4", borderColor: "#D4C9B8", color: "#2C3A47" }}
            aria-label="Sign in with Google"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-xs mt-6" style={{ color: "#2C3A47", opacity: 0.5 }}>
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>

        <p className="text-center text-sm mt-6" style={{ color: "#2C3A47", opacity: 0.5 }}>
          Built with ♿ accessibility in mind
        </p>
      </div>
    </div>
  );
}
