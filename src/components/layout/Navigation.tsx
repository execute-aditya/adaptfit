import React from "react";
import { useApp } from "@/context/AppContext";
import { AppView } from "@/types/app";
import {
  LayoutDashboard,
  Zap,
  BookOpen,
  TrendingUp,
  Heart,
  Settings,
  LogOut,
  LucideIcon,
} from "lucide-react";

interface NavItem {
  view: AppView;
  label: string;
  icon: LucideIcon;
  ariaLabel: string;
}

const NAV_ITEMS: NavItem[] = [
  { view: "dashboard", label: "Dashboard", icon: LayoutDashboard, ariaLabel: "Go to Dashboard" },
  { view: "ai-workout", label: "AI Workout", icon: Zap, ariaLabel: "Generate AI Workout" },
  { view: "exercise-library", label: "Exercise Library", icon: BookOpen, ariaLabel: "Browse Exercise Library" },
  { view: "progress", label: "Progress", icon: TrendingUp, ariaLabel: "View Progress Tracker" },
  { view: "motivation", label: "Motivation", icon: Heart, ariaLabel: "Open Motivation Feed" },
  { view: "settings", label: "Settings", icon: Settings, ariaLabel: "Open Settings" },
];

export default function Navigation() {
  const { currentView, setCurrentView, user, setUser } = useApp();

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <nav
        className="hidden lg:flex flex-col w-64 min-h-screen fixed left-0 top-0 z-40 py-8 px-4"
        style={{ backgroundColor: "#1A6B5A" }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="px-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
              ♿
            </div>
            <div>
              <div className="font-display text-xl font-semibold" style={{ color: "#F5F0E8" }}>
                AdaptFit
              </div>
              <div className="text-xs" style={{ color: "rgba(245,240,232,0.6)" }}>
                {user?.name || "Guest"}
              </div>
            </div>
          </div>
        </div>

        {/* Nav Items */}
        <ul className="flex-1 space-y-1" role="list">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.view;
            return (
              <li key={item.view}>
                <button
                  onClick={() => setCurrentView(item.view)}
                  aria-label={item.ariaLabel}
                  aria-current={isActive ? "page" : undefined}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                  style={{
                    backgroundColor: isActive ? "rgba(240,165,0,0.2)" : "transparent",
                    color: isActive ? "#F0A500" : "rgba(245,240,232,0.75)",
                    borderLeft: isActive ? "3px solid #F0A500" : "3px solid transparent",
                  }}
                >
                  <Icon size={20} className="flex-shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
          style={{ color: "rgba(245,240,232,0.5)" }}
          aria-label="Sign out"
        >
          <LogOut size={20} aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </nav>

      {/* Mobile Bottom Tab Bar */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-2 pb-safe pt-2"
        style={{
          backgroundColor: "#1A6B5A",
          boxShadow: "0 -4px 16px rgba(0,0,0,0.15)",
          paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))",
        }}
        aria-label="Main navigation"
      >
        {NAV_ITEMS.slice(0, 5).map(item => {
          const Icon = item.icon;
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              aria-label={item.ariaLabel}
              aria-current={isActive ? "page" : undefined}
              className="flex flex-col items-center gap-1 p-2 rounded-xl min-w-[56px] min-h-[44px] transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              style={{ color: isActive ? "#F0A500" : "rgba(245,240,232,0.65)" }}
            >
              <Icon size={22} aria-hidden="true" />
              <span className="text-xs font-medium">{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
