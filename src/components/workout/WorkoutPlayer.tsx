import React, { useState, useEffect, useRef, useCallback } from "react";
import { useApp } from "@/context/AppContext";
import { WORKOUT_PLANS } from "@/data/fitnessData";
import { WorkoutLog } from "@/types/app";
import { Play, Pause, SkipForward, Volume2, VolumeX, X } from "lucide-react";

export default function WorkoutPlayer() {
  const { currentWorkoutPlanId, setCurrentView, logWorkout } = useApp();
  const plan = WORKOUT_PLANS.find(p => p.id === currentWorkoutPlanId) || WORKOUT_PLANS[0];
  const exercises = plan.exercises;

  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(exercises[0]?.duration || 60);
  const [isRunning, setIsRunning] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showMoodModal, setShowMoodModal] = useState(false);
  const [selectedMood, setSelectedMood] = useState(3);
  const [totalTime, setTotalTime] = useState(0);
  const [workoutComplete, setWorkoutComplete] = useState(false);

  const timerRef = useRef<number | null>(null);
  const currentExercise = exercises[exerciseIndex];
  const totalExercises = exercises.length;
  const progress = ((exerciseIndex) / totalExercises) * 100;
  const timeProgress = currentExercise ? ((currentExercise.duration - timeLeft) / currentExercise.duration) * 100 : 0;

  const speak = useCallback((text: string) => {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.9;
    utter.pitch = 1;
    window.speechSynthesis.speak(utter);
  }, [voiceEnabled]);

  const handleComplete = useCallback(() => {
    setIsRunning(false);
    setWorkoutComplete(true);
    setShowMoodModal(true);
    speak("Congratulations! You've completed your workout. Amazing job!");
  }, [speak]);

  const handleNextExercise = useCallback(() => {
    if (exerciseIndex < totalExercises - 1) {
      const nextIdx = exerciseIndex + 1;
      setExerciseIndex(nextIdx);
      setTimeLeft(exercises[nextIdx].duration);
      speak(`Next exercise: ${exercises[nextIdx].name}`);
    } else {
      handleComplete();
    }
  }, [exerciseIndex, totalExercises, exercises, speak, handleComplete]);

  // Timer
  useEffect(() => {
    if (isRunning) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleNextExercise();
            return 0;
          }
          return prev - 1;
        });
        setTotalTime(prev => prev + 1);
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isRunning, handleNextExercise]);

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        setIsRunning(prev => !prev);
      }
      if (e.code === "ArrowRight") handleNextExercise();
      if (e.code === "Escape") setShowExitModal(true);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleNextExercise]);

  // Voice on exercise change
  useEffect(() => {
    if (currentExercise && isRunning) {
      speak(`${currentExercise.name}. ${currentExercise.instructions}`);
    }
  }, [exerciseIndex]);

  const handleTogglePlay = () => {
    if (!isRunning) speak(currentExercise?.name || "Starting workout");
    setIsRunning(prev => !prev);
  };

  const handleExitConfirm = () => {
    setCurrentView("dashboard");
  };

  const handleLogWorkout = () => {
    const log: WorkoutLog = {
      id: Math.random().toString(36).slice(2),
      date: new Date().toISOString(),
      workoutPlanId: plan.id,
      workoutName: plan.name,
      duration: totalTime,
      exercisesCompleted: exerciseIndex + 1,
      mood: selectedMood,
    };
    logWorkout(log);
    setShowMoodModal(false);
    setCurrentView("dashboard");
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ backgroundColor: "#1A1F23" }}
      role="main"
      aria-label="Workout player"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowExitModal(true)}
            className="w-10 h-10 rounded-xl flex items-center justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            aria-label="Exit workout (Escape key)"
          >
            <X size={20} className="text-white" aria-hidden="true" />
          </button>
          <div>
            <div className="text-white font-semibold text-sm truncate max-w-[200px]">{plan.name}</div>
            <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
              Exercise {exerciseIndex + 1} of {totalExercises}
            </div>
          </div>
        </div>

        <button
          onClick={() => setVoiceEnabled(prev => !prev)}
          className="w-10 h-10 rounded-xl flex items-center justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
          style={{ backgroundColor: voiceEnabled ? "rgba(240,165,0,0.2)" : "rgba(255,255,255,0.1)" }}
          aria-label={voiceEnabled ? "Disable voice guidance" : "Enable voice guidance"}
          aria-pressed={voiceEnabled}
        >
          {voiceEnabled
            ? <Volume2 size={20} style={{ color: "#F0A500" }} aria-hidden="true" />
            : <VolumeX size={20} className="text-white opacity-50" aria-hidden="true" />
          }
        </button>
      </div>

      {/* Overall Progress Bar */}
      <div className="px-6 mb-4">
        <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, backgroundColor: "#F0A500" }}
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Workout overall progress"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-4 text-center">
        {/* Exercise Name */}
        <div
          className="text-xl font-medium mb-1"
          style={{ color: "rgba(255,255,255,0.6)" }}
        >
          {exerciseIndex + 1}. Up next
        </div>
        <h2 className="font-display text-4xl lg:text-5xl font-semibold text-white mb-2">
          {currentExercise?.name}
        </h2>

        {/* Rep info */}
        {currentExercise?.reps && (
          <div className="text-lg mb-6" style={{ color: "#F0A500" }}>
            <span className="font-mono">{currentExercise.reps}</span> reps
          </div>
        )}

        {/* Timer Circle */}
        <div className="relative mb-8">
          <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="#F0A500"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 85}`}
              strokeDashoffset={`${2 * Math.PI * 85 * (1 - timeProgress / 100)}`}
              transform="rotate(-90 100 100)"
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div
              className="font-mono text-5xl font-semibold text-white"
              aria-live="polite"
              aria-label={`Time remaining: ${formatTime(timeLeft)}`}
            >
              {formatTime(timeLeft)}
            </div>
            <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
              remaining
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div
          className="max-w-md text-center text-base leading-relaxed mb-8 px-4"
          style={{ color: "rgba(255,255,255,0.7)" }}
        >
          {currentExercise?.instructions}
        </div>
      </div>

      {/* Controls */}
      <div className="px-6 pb-8">
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setShowExitModal(true)}
            className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
            aria-label="Exit workout"
          >
            <X size={22} className="text-white opacity-60" aria-hidden="true" />
          </button>

          <button
            onClick={handleTogglePlay}
            className="w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 active:scale-95"
            style={{ background: "linear-gradient(135deg, #1A6B5A, #0d4f42)" }}
            aria-label={isRunning ? "Pause workout (Space)" : "Start workout (Space)"}
            aria-pressed={isRunning}
          >
            {isRunning
              ? <Pause size={32} className="text-white" aria-hidden="true" />
              : <Play size={32} className="text-white ml-1" aria-hidden="true" />
            }
          </button>

          <button
            onClick={handleNextExercise}
            className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
            aria-label="Skip to next exercise (Arrow Right)"
          >
            <SkipForward size={22} className="text-white" aria-hidden="true" />
          </button>
        </div>

        <p className="text-center text-xs mt-4" style={{ color: "rgba(255,255,255,0.3)" }}>
          Space to pause · → to skip · Esc to exit
        </p>
      </div>

      {/* Exit Modal */}
      {showExitModal && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-6"
          style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
          role="dialog"
          aria-modal="true"
          aria-label="Exit confirmation"
        >
          <div className="card-soft p-8 max-w-sm w-full text-center animate-fade-slide-up">
            <div className="text-4xl mb-4" aria-hidden="true">⏸️</div>
            <h3 className="font-display text-xl font-semibold mb-2" style={{ color: "#2C3A47" }}>
              Exit Workout?
            </h3>
            <p className="text-sm mb-6" style={{ color: "#2C3A47", opacity: 0.65 }}>
              Your progress will be saved. You can resume this workout anytime.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowExitModal(false)}
                className="flex-1 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                style={{ borderColor: "#D4C9B8", color: "#2C3A47" }}
              >
                Keep Going
              </button>
              <button
                onClick={handleExitConfirm}
                className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                style={{ backgroundColor: "#DC2626", color: "white" }}
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mood Modal */}
      {showMoodModal && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-6"
          style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
          role="dialog"
          aria-modal="true"
          aria-label="Post-workout mood check"
        >
          <div className="card-soft p-8 max-w-sm w-full text-center animate-fade-slide-up">
            <div className="text-5xl mb-4" aria-hidden="true">🎉</div>
            <h3 className="font-display text-2xl font-semibold mb-1" style={{ color: "#2C3A47" }}>
              Workout Complete!
            </h3>
            <p className="text-sm mb-2" style={{ color: "#1A6B5A" }}>
              {totalExercises} exercises · {formatTime(totalTime)}
            </p>
            <p className="text-sm mb-6" style={{ color: "#2C3A47", opacity: 0.65 }}>
              How are you feeling right now?
            </p>
            <div
              className="flex justify-center gap-3 mb-6"
              role="group"
              aria-label="Mood rating from 1 to 5"
            >
              {["😣", "😕", "😐", "🙂", "😁"].map((emoji, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedMood(i + 1)}
                  className="text-3xl p-2 rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                  style={{
                    backgroundColor: selectedMood === i + 1 ? "rgba(240,165,0,0.2)" : "transparent",
                    transform: selectedMood === i + 1 ? "scale(1.3)" : "scale(1)",
                  }}
                  aria-label={`Mood ${i + 1}: ${["Terrible", "Bad", "Okay", "Good", "Great"][i]}`}
                  aria-pressed={selectedMood === i + 1}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <button
              onClick={handleLogWorkout}
              className="w-full py-4 rounded-2xl text-base font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              style={{ background: "linear-gradient(135deg, #1A6B5A, #0d4f42)", color: "#F5F0E8" }}
            >
              Save & Return to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
