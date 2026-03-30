import React from "react";
import { useApp } from "@/context/AppContext";
import Navigation from "@/components/layout/Navigation";
import AuthScreen from "@/components/auth/AuthScreen";
import OnboardingWizard from "@/components/onboarding/OnboardingWizard";
import Dashboard from "@/components/dashboard/Dashboard";
import AIWorkoutGenerator from "@/components/workout/AIWorkoutGenerator";
import ExerciseLibrary from "@/components/exercises/ExerciseLibrary";
import WorkoutPlayer from "@/components/workout/WorkoutPlayer";
import ProgressTracker from "@/components/progress/ProgressTracker";
import MotivationFeed from "@/components/motivation/MotivationFeed";
import Settings from "@/components/settings/Settings";

export default function AppShell() {
  const { user, currentView } = useApp();

  // Auth
  if (!user || currentView === "auth") {
    return <AuthScreen />;
  }

  // Onboarding
  if (!user.onboardingComplete || currentView === "onboarding") {
    return <OnboardingWizard />;
  }

  // Workout Player (full screen overlay)
  if (currentView === "workout-player") {
    return <WorkoutPlayer />;
  }

  // Main app with navigation
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5F0E8" }}>
      <Navigation />

      {/* Main Content Area */}
      <main
        className="lg:ml-64"
        id="main-content"
        aria-label="Main content"
      >
        {currentView === "dashboard" && <Dashboard />}
        {currentView === "ai-workout" && <AIWorkoutGenerator />}
        {currentView === "exercise-library" && <ExerciseLibrary />}
        {currentView === "progress" && <ProgressTracker />}
        {currentView === "motivation" && <MotivationFeed />}
        {currentView === "settings" && <Settings />}
      </main>
    </div>
  );
}
