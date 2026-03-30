import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { AppState, AppView, UserProfile, WorkoutLog } from "@/types/app";
import { DEFAULT_BADGES } from "@/data/fitnessData";

interface AppContextType extends AppState {
  setCurrentView: (view: AppView) => void;
  setUser: (user: UserProfile | null) => void;
  logWorkout: (log: WorkoutLog) => void;
  toggleHighContrast: () => void;
  unlockBadge: (badgeId: string) => void;
  currentWorkoutPlanId: string | null;
  setCurrentWorkoutPlanId: (id: string | null) => void;
}

const defaultState: AppState = {
  user: null,
  currentView: "auth",
  workoutLogs: [],
  badges: DEFAULT_BADGES,
  currentStreak: 0,
  highContrast: false,
};

const AppContext = createContext<AppContextType>({
  ...defaultState,
  setCurrentView: () => {},
  setUser: () => {},
  logWorkout: () => {},
  toggleHighContrast: () => {},
  unlockBadge: () => {},
  currentWorkoutPlanId: null,
  setCurrentWorkoutPlanId: () => {},
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    // Try to load persisted state
    try {
      const saved = localStorage.getItem("adaptiveFitnessState");
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...defaultState, ...parsed };
      }
    } catch {}
    return defaultState;
  });
  const [currentWorkoutPlanId, setCurrentWorkoutPlanId] = useState<string | null>(null);

  const setCurrentView = useCallback((view: AppView) => {
    setState(prev => ({ ...prev, currentView: view }));
  }, []);

  const setUser = useCallback((user: UserProfile | null) => {
    setState(prev => {
      const newState = {
        ...prev,
        user,
        currentView: (user
          ? user.onboardingComplete
            ? "dashboard"
            : "onboarding"
          : "auth") as AppView,
      };
      try {
        localStorage.setItem("adaptiveFitnessState", JSON.stringify(newState));
      } catch {}
      return newState;
    });
  }, []);

  const logWorkout = useCallback((log: WorkoutLog) => {
    setState(prev => {
      const newLogs = [log, ...prev.workoutLogs];
      
      // Calculate streak
      const today = new Date().toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      const todayLog = newLogs.find(l => new Date(l.date).toDateString() === today);
      const yesterdayLog = newLogs.find(l => new Date(l.date).toDateString() === yesterday);
      
      let streak = prev.currentStreak;
      if (todayLog && yesterdayLog) {
        streak = prev.currentStreak + 1;
      } else if (todayLog) {
        streak = Math.max(1, prev.currentStreak);
      }

      const updatedBadges = prev.badges.map(badge => {
        if (badge.earned) return badge;
        if (badge.id === "badge-1" && newLogs.length >= 1) {
          return { ...badge, earned: true, earnedDate: new Date().toISOString() };
        }
        if (badge.id === "badge-4" && newLogs.length >= 5) {
          return { ...badge, earned: true, earnedDate: new Date().toISOString() };
        }
        if (badge.id === "badge-5" && newLogs.length >= 30) {
          return { ...badge, earned: true, earnedDate: new Date().toISOString() };
        }
        if (badge.id === "badge-2" && streak >= 3) {
          return { ...badge, earned: true, earnedDate: new Date().toISOString() };
        }
        if (badge.id === "badge-3" && streak >= 7) {
          return { ...badge, earned: true, earnedDate: new Date().toISOString() };
        }
        return badge;
      });

      const newState = { ...prev, workoutLogs: newLogs, badges: updatedBadges, currentStreak: streak };
      try {
        localStorage.setItem("adaptiveFitnessState", JSON.stringify(newState));
      } catch {}
      return newState;
    });
  }, []);

  const toggleHighContrast = useCallback(() => {
    setState(prev => {
      const newState = { ...prev, highContrast: !prev.highContrast };
      try {
        localStorage.setItem("adaptiveFitnessState", JSON.stringify(newState));
      } catch {}
      if (newState.highContrast) {
        document.documentElement.classList.add("high-contrast");
      } else {
        document.documentElement.classList.remove("high-contrast");
      }
      return newState;
    });
  }, []);

  const unlockBadge = useCallback((badgeId: string) => {
    setState(prev => {
      const newState = {
        ...prev,
        badges: prev.badges.map(b =>
          b.id === badgeId ? { ...b, earned: true, earnedDate: new Date().toISOString() } : b
        ),
      };
      try {
        localStorage.setItem("adaptiveFitnessState", JSON.stringify(newState));
      } catch {}
      return newState;
    });
  }, []);

  return (
    <AppContext.Provider value={{
      ...state,
      setCurrentView,
      setUser,
      logWorkout,
      toggleHighContrast,
      unlockBadge,
      currentWorkoutPlanId,
      setCurrentWorkoutPlanId,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
