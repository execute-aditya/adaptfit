import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { EXERCISES, WORKOUT_PLANS } from "@/data/fitnessData";
import { ExerciseCategory, DifficultyLevel } from "@/types/app";

const CATEGORIES: ExerciseCategory[] = ["Chair", "Bed", "Standing", "Water"];
const DIFFICULTIES: DifficultyLevel[] = ["Gentle", "Moderate", "Active"];

const CATEGORY_ICONS: Record<ExerciseCategory, string> = {
  Chair: "🪑",
  Bed: "🛏️",
  Standing: "🧍",
  Water: "🏊",
};

const DIFFICULTY_COLORS: Record<DifficultyLevel, { bg: string; text: string }> = {
  Gentle: { bg: "rgba(26,107,90,0.12)", text: "#1A6B5A" },
  Moderate: { bg: "rgba(240,165,0,0.15)", text: "#B87A00" },
  Active: { bg: "rgba(220,38,38,0.1)", text: "#DC2626" },
};

export default function ExerciseLibrary() {
  const { setCurrentView, setCurrentWorkoutPlanId } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ExerciseCategory | "All">("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | "All">("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filtered = EXERCISES.filter(ex => {
    const matchesCategory = selectedCategory === "All" || ex.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "All" || ex.difficulty === selectedDifficulty;
    const matchesSearch = !search || ex.name.toLowerCase().includes(search.toLowerCase()) || ex.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  const handleStartPlan = (category: ExerciseCategory) => {
    const plan = WORKOUT_PLANS.find(p => p.category === category);
    if (plan) {
      setCurrentWorkoutPlanId(plan.id);
      setCurrentView("workout-player");
    }
  };

  return (
    <div className="p-6 lg:p-8 pb-24 lg:pb-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl lg:text-4xl font-semibold mb-2" style={{ color: "#2C3A47" }}>
          Exercise Library
        </h1>
        <p className="text-base" style={{ color: "#2C3A47", opacity: 0.6 }}>
          {EXERCISES.length}+ exercises across 4 categories
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg" aria-hidden="true">🔍</span>
        <input
          type="search"
          placeholder="Search exercises..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3.5 rounded-xl border text-base focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
          style={{ backgroundColor: "#FDFAF4", borderColor: "#D4C9B8", color: "#2C3A47" }}
          aria-label="Search exercises"
        />
      </div>

      {/* Category Filter */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {(["All", ...CATEGORIES] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat as ExerciseCategory | "All")}
              aria-pressed={selectedCategory === cat}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              style={{
                backgroundColor: selectedCategory === cat ? "#1A6B5A" : "#FDFAF4",
                color: selectedCategory === cat ? "#F5F0E8" : "#2C3A47",
                boxShadow: "0 2px 8px rgba(44,58,71,0.08)",
              }}
            >
              {cat !== "All" && <span aria-hidden="true">{CATEGORY_ICONS[cat as ExerciseCategory]}</span>}
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by difficulty">
          {(["All", ...DIFFICULTIES] as const).map(diff => {
            const colors = diff !== "All" ? DIFFICULTY_COLORS[diff as DifficultyLevel] : null;
            return (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff as DifficultyLevel | "All")}
                aria-pressed={selectedDifficulty === diff}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                style={{
                  backgroundColor: selectedDifficulty === diff
                    ? (colors ? colors.bg : "rgba(44,58,71,0.12)")
                    : "transparent",
                  color: selectedDifficulty === diff
                    ? (colors ? colors.text : "#2C3A47")
                    : "#2C3A47",
                  border: `1px solid ${selectedDifficulty === diff ? "transparent" : "#D4C9B8"}`,
                  opacity: selectedDifficulty === diff ? 1 : 0.7,
                }}
              >
                {diff}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      <p className="text-sm mb-4" style={{ color: "#2C3A47", opacity: 0.6 }} aria-live="polite">
        Showing {filtered.length} exercise{filtered.length !== 1 ? "s" : ""}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((exercise, idx) => {
          const diffColors = DIFFICULTY_COLORS[exercise.difficulty];
          const isExpanded = expandedId === exercise.id;
          return (
            <article
              key={exercise.id}
              className="card-soft overflow-hidden transition-all duration-200"
              style={{
                animationDelay: `${idx * 50}ms`,
              }}
            >
              {/* Card Header */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ backgroundColor: "rgba(26,107,90,0.1)" }}
                      aria-hidden="true"
                    >
                      {CATEGORY_ICONS[exercise.category]}
                    </span>
                    <div>
                      <h3 className="font-semibold text-base leading-tight" style={{ color: "#2C3A47" }}>
                        {exercise.name}
                      </h3>
                      <span className="text-xs" style={{ color: "#2C3A47", opacity: 0.5 }}>
                        {exercise.category} · {exercise.duration >= 60 ? `${Math.round(exercise.duration / 60)} min` : `${exercise.duration}s`}
                        {exercise.reps ? ` · ${exercise.reps} reps` : ""}
                      </span>
                    </div>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full text-xs font-semibold flex-shrink-0"
                    style={{ backgroundColor: diffColors.bg, color: diffColors.text }}
                    aria-label={`Difficulty: ${exercise.difficulty}`}
                  >
                    {exercise.difficulty}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#2C3A47", opacity: 0.65 }}>
                  {exercise.description}
                </p>
              </div>

              {/* Expanded Instructions */}
              {isExpanded && (
                <div
                  className="px-5 pb-5 animate-fade-slide-up"
                  style={{ borderTop: "1px solid rgba(44,58,71,0.08)" }}
                >
                  <div className="pt-4">
                    <h4 className="font-semibold text-sm mb-2" style={{ color: "#2C3A47" }}>
                      How to do it:
                    </h4>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "#2C3A47", opacity: 0.75 }}>
                      {exercise.instructions}
                    </p>
                    {exercise.benefits.length > 0 && (
                      <>
                        <h4 className="font-semibold text-sm mb-2" style={{ color: "#2C3A47" }}>Benefits:</h4>
                        <ul className="space-y-1">
                          {exercise.benefits.map((benefit, i) => (
                            <li key={i} className="text-sm flex items-center gap-2" style={{ color: "#2C3A47", opacity: 0.7 }}>
                              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#1A6B5A" }} aria-hidden="true" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    <button
                      onClick={() => handleStartPlan(exercise.category)}
                      className="mt-4 w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                      style={{ backgroundColor: "#1A6B5A", color: "#F5F0E8" }}
                      aria-label={`Start ${exercise.category} workout plan`}
                    >
                      Start {exercise.category} Plan →
                    </button>
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="px-5 pb-4">
                <button
                  onClick={() => setExpandedId(isExpanded ? null : exercise.id)}
                  className="text-sm font-medium focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded-lg px-1"
                  style={{ color: "#1A6B5A" }}
                  aria-expanded={isExpanded}
                  aria-controls={`exercise-details-${exercise.id}`}
                >
                  {isExpanded ? "Show less ↑" : "View instructions ↓"}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4" aria-hidden="true">🔍</div>
          <h3 className="font-display text-xl font-semibold mb-2" style={{ color: "#2C3A47" }}>
            No exercises found
          </h3>
          <p className="text-sm" style={{ color: "#2C3A47", opacity: 0.6 }}>
            Try adjusting your filters or search term.
          </p>
          <button
            onClick={() => { setSelectedCategory("All"); setSelectedDifficulty("All"); setSearch(""); }}
            className="mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            style={{ backgroundColor: "#1A6B5A", color: "#F5F0E8" }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
