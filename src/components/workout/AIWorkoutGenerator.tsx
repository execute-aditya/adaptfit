import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { WorkoutPlan, Exercise } from "@/types/app";
import { WORKOUT_PLANS, EXERCISES } from "@/data/fitnessData";
import { Zap, Clock, Battery, Dumbbell } from "lucide-react";

interface GeneratedPlan {
  name: string;
  description: string;
  exercises: Exercise[];
  totalDuration: number;
}

export default function AIWorkoutGenerator() {
  const { user, setCurrentView, setCurrentWorkoutPlanId } = useApp();
  const [energy, setEnergy] = useState<string>(user?.energyLevel || "moderate");
  const [time, setTime] = useState<string>(user?.availableTime || "20min");
  const [category, setCategory] = useState<string>(user?.mobilityLevel === "bed_only" ? "Bed" : "Chair");
  const [equipment, setEquipment] = useState("none");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState<GeneratedPlan | null>(null);

  const timeMinutes: Record<string, number> = {
    "10min": 10, "20min": 20, "30min": 30, "45min": 45, "60min": 60,
  };

  const energyMap: Record<string, string> = {
    very_low: "Very Low 🌙",
    low: "Low 🌤️",
    moderate: "Moderate ☀️",
    high: "High ⚡",
  };

  const handleGenerate = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));

    // Smart workout generation based on inputs
    const targetMinutes = timeMinutes[time] || 20;
    const isLowEnergy = energy === "very_low" || energy === "low";
    const catFilter = category === "Any" ? ["Chair", "Bed", "Standing", "Water"] : [category];

    const pool = EXERCISES.filter(ex => catFilter.includes(ex.category));
    const filtered = isLowEnergy
      ? pool.filter(ex => ex.difficulty === "Gentle")
      : pool.filter(ex => ex.difficulty !== "Active" || !isLowEnergy);

    // Pick exercises to fill target time
    let selected: Exercise[] = [];
    let totalSec = 0;
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    for (const ex of shuffled) {
      if (totalSec + ex.duration <= targetMinutes * 60) {
        selected.push(ex);
        totalSec += ex.duration;
      }
      if (selected.length >= 6) break;
    }

    if (selected.length === 0) selected = EXERCISES.slice(0, 4);

    const plan: GeneratedPlan = {
      name: `${energyMap[energy].split(" ")[0]} ${category} Workout`,
      description: `A personalized ${targetMinutes}-minute ${isLowEnergy ? "gentle" : "moderate"} workout tailored to your energy and mobility level.`,
      exercises: selected,
      totalDuration: totalSec,
    };

    setGenerated(plan);
    setLoading(false);
  };

  const handleStartWorkout = () => {
    if (!generated) return;
    // Use matching plan or first available
    const match = WORKOUT_PLANS.find(p => p.category === (category as any));
    setCurrentWorkoutPlanId(match?.id || WORKOUT_PLANS[0].id);
    setCurrentView("workout-player");
  };

  return (
    <div className="p-6 lg:p-8 pb-24 lg:pb-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #1A6B5A, #0d4f42)" }}
            aria-hidden="true"
          >
            <Zap size={20} className="text-amber-400" />
          </div>
          <h1 className="font-display text-3xl lg:text-4xl font-semibold" style={{ color: "#2C3A47" }}>
            AI Workout Generator
          </h1>
        </div>
        <p className="text-base" style={{ color: "#2C3A47", opacity: 0.6 }}>
          Tell us how you're feeling and we'll build the perfect session.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Input Form */}
        <div className="xl:col-span-2 card-soft p-6">
          <h2 className="font-display text-xl font-semibold mb-6" style={{ color: "#2C3A47" }}>
            Build My Plan
          </h2>

          <div className="space-y-6">
            {/* Energy Level */}
            <fieldset>
              <legend className="flex items-center gap-2 text-sm font-semibold mb-3" style={{ color: "#2C3A47" }}>
                <Battery size={16} aria-hidden="true" />
                Energy Level
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "very_low", label: "Very Low", icon: "🌙" },
                  { value: "low", label: "Low", icon: "🌤️" },
                  { value: "moderate", label: "Moderate", icon: "☀️" },
                  { value: "high", label: "High", icon: "⚡" },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setEnergy(opt.value)}
                    aria-pressed={energy === opt.value}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                    style={{
                      backgroundColor: energy === opt.value ? "#1A6B5A" : "#F5F0E8",
                      color: energy === opt.value ? "#F5F0E8" : "#2C3A47",
                    }}
                  >
                    <span aria-hidden="true">{opt.icon}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Time */}
            <fieldset>
              <legend className="flex items-center gap-2 text-sm font-semibold mb-3" style={{ color: "#2C3A47" }}>
                <Clock size={16} aria-hidden="true" />
                Available Time
              </legend>
              <div className="flex flex-wrap gap-2">
                {["10min", "20min", "30min", "45min", "60min"].map(t => (
                  <button
                    key={t}
                    onClick={() => setTime(t)}
                    aria-pressed={time === t}
                    className="px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                    style={{
                      backgroundColor: time === t ? "#F0A500" : "#F5F0E8",
                      color: time === t ? "#2C3A47" : "#2C3A47",
                      fontWeight: time === t ? 700 : 500,
                    }}
                  >
                    {t.replace("min", " min")}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Category */}
            <fieldset>
              <legend className="flex items-center gap-2 text-sm font-semibold mb-3" style={{ color: "#2C3A47" }}>
                <Dumbbell size={16} aria-hidden="true" />
                Exercise Type
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "Chair", label: "Chair", icon: "🪑" },
                  { value: "Bed", label: "Bed", icon: "🛏️" },
                  { value: "Standing", label: "Standing", icon: "🧍" },
                  { value: "Water", label: "Water", icon: "🏊" },
                  { value: "Any", label: "Any", icon: "✨" },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setCategory(opt.value)}
                    aria-pressed={category === opt.value}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                    style={{
                      backgroundColor: category === opt.value ? "#1A6B5A" : "#F5F0E8",
                      color: category === opt.value ? "#F5F0E8" : "#2C3A47",
                    }}
                  >
                    <span aria-hidden="true">{opt.icon}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-4 rounded-2xl text-base font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 disabled:opacity-60 flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #F0A500, #d4920a)", color: "#2C3A47" }}
              aria-label="Generate my personalized workout plan"
            >
              <Zap size={18} aria-hidden="true" />
              {loading ? "Generating…" : "Generate My Plan"}
            </button>
          </div>
        </div>

        {/* Generated Plan */}
        <div className="xl:col-span-3">
          {loading && (
            <div className="card-soft p-6">
              <h2 className="font-display text-xl font-semibold mb-6" style={{ color: "#2C3A47" }}>
                Building your plan…
              </h2>
              <div className="space-y-4" aria-busy="true" aria-label="Loading workout plan">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl animate-pulse" style={{ backgroundColor: "#F5F0E8" }}>
                    <div className="w-12 h-12 rounded-xl" style={{ backgroundColor: "#D4C9B8" }} />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 rounded-lg w-3/4" style={{ backgroundColor: "#D4C9B8" }} />
                      <div className="h-3 rounded-lg w-1/2" style={{ backgroundColor: "#D4C9B8" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && generated && (
            <div className="card-soft p-6 animate-fade-slide-up">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-display text-xl font-semibold mb-1" style={{ color: "#2C3A47" }}>
                    {generated.name}
                  </h2>
                  <p className="text-sm" style={{ color: "#2C3A47", opacity: 0.65 }}>
                    {generated.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: "rgba(26,107,90,0.12)", color: "#1A6B5A" }}>
                      {generated.exercises.length} exercises
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: "rgba(240,165,0,0.15)", color: "#B87A00" }}>
                      ~{Math.round(generated.totalDuration / 60)} min
                    </span>
                  </div>
                </div>
                <span className="text-3xl" aria-hidden="true">🤖</span>
              </div>

              <div className="space-y-3 mb-6">
                {generated.exercises.map((exercise, idx) => (
                  <div
                    key={exercise.id}
                    className="flex items-center gap-4 p-4 rounded-2xl animate-fade-slide-up"
                    style={{
                      backgroundColor: "#F5F0E8",
                      animationDelay: `${idx * 100}ms`,
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                      style={{ backgroundColor: "rgba(26,107,90,0.15)" }}
                      aria-hidden="true"
                    >
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm" style={{ color: "#2C3A47" }}>
                        {exercise.name}
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: "#2C3A47", opacity: 0.55 }}>
                        {exercise.reps ? `${exercise.reps} reps` : `${Math.round(exercise.duration)}s`} · {exercise.difficulty}
                      </div>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-semibold flex-shrink-0"
                      style={{ backgroundColor: "rgba(26,107,90,0.12)", color: "#1A6B5A" }}
                    >
                      {exercise.category}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={handleStartWorkout}
                className="w-full py-4 rounded-2xl text-base font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(135deg, #1A6B5A, #0d4f42)", color: "#F5F0E8" }}
                aria-label="Start this generated workout"
              >
                ▶ Start This Workout
              </button>
            </div>
          )}

          {!loading && !generated && (
            <div className="card-soft p-8 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
              <div className="text-6xl mb-4" aria-hidden="true">🤖</div>
              <h3 className="font-display text-xl font-semibold mb-2" style={{ color: "#2C3A47" }}>
                Ready to build your plan
              </h3>
              <p className="text-sm max-w-xs" style={{ color: "#2C3A47", opacity: 0.6 }}>
                Fill in your preferences on the left and hit "Generate My Plan" to get a personalized workout.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
