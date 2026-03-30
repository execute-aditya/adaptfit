import React, { useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { MOTIVATIONAL_QUOTES, WORKOUT_PLANS } from "@/data/fitnessData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Dashboard() {
  const { user, workoutLogs, currentStreak, badges, setCurrentView, setCurrentWorkoutPlanId } = useApp();

  const todayQuote = useMemo(() => {
    const idx = new Date().getDay();
    return MOTIVATIONAL_QUOTES[idx % MOTIVATIONAL_QUOTES.length];
  }, []);

  const weeklyData = useMemo(() => {
    const now = new Date();
    return DAYS.map((day, i) => {
      const date = new Date(now);
      const dayOfWeek = now.getDay();
      const diff = i - (dayOfWeek === 0 ? 6 : dayOfWeek - 1);
      date.setDate(date.getDate() + diff);
      const dateStr = date.toDateString();
      const count = workoutLogs.filter(log => new Date(log.date).toDateString() === dateStr).length;
      return { day, count };
    });
  }, [workoutLogs]);

  const earnedBadges = badges.filter(b => b.earned);
  const totalWorkouts = workoutLogs.length;
  const thisWeekWorkouts = weeklyData.reduce((sum, d) => sum + d.count, 0);

  const handleStartWorkout = () => {
    setCurrentWorkoutPlanId(WORKOUT_PLANS[0].id);
    setCurrentView("workout-player");
  };

  return (
    <div className="p-6 lg:p-8 pb-24 lg:pb-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl lg:text-4xl font-semibold mb-1" style={{ color: "#2C3A47" }}>
          Good {getTimeOfDay()}, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-base" style={{ color: "#2C3A47", opacity: 0.6 }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">

        {/* Streak Card */}
        <div className="card-soft p-6 flex items-center gap-5">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #F0A500, #d4920a)" }}
            aria-hidden="true"
          >
            🔥
          </div>
          <div>
            <div className="font-display text-4xl font-bold" style={{ color: "#2C3A47" }}>
              {currentStreak}
            </div>
            <div className="text-sm font-medium" style={{ color: "#2C3A47", opacity: 0.65 }}>
              Day streak
            </div>
            <div className="text-xs mt-1" style={{ color: "#1A6B5A" }}>
              {currentStreak > 0 ? "Keep it up! 💪" : "Start your streak today!"}
            </div>
          </div>
        </div>

        {/* Total Workouts */}
        <div className="card-soft p-6 flex items-center gap-5">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={{ backgroundColor: "rgba(26, 107, 90, 0.12)" }}
            aria-hidden="true"
          >
            💪
          </div>
          <div>
            <div className="font-display text-4xl font-bold" style={{ color: "#2C3A47" }}>
              {totalWorkouts}
            </div>
            <div className="text-sm font-medium" style={{ color: "#2C3A47", opacity: 0.65 }}>
              Total workouts
            </div>
            <div className="text-xs mt-1" style={{ color: "#1A6B5A" }}>
              {thisWeekWorkouts} this week
            </div>
          </div>
        </div>

        {/* Quick Start CTA */}
        <div
          className="card-soft p-6 flex flex-col justify-between cursor-pointer transition-all duration-200 hover:-translate-y-1 md:col-span-2 xl:col-span-1"
          style={{ background: "linear-gradient(135deg, #1A6B5A, #0d4f42)" }}
          onClick={handleStartWorkout}
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === "Enter" && handleStartWorkout()}
          aria-label="Start today's workout"
        >
          <div>
            <div className="font-display text-xl font-semibold mb-1" style={{ color: "#F5F0E8" }}>
              Today's Workout
            </div>
            <div className="text-sm" style={{ color: "rgba(245,240,232,0.7)" }}>
              Morning Gentle Chair Flow
            </div>
          </div>
          <div className="flex items-end justify-between mt-4">
            <div>
              <span
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{ backgroundColor: "rgba(240,165,0,0.2)", color: "#F0A500" }}
              >
                15 min · Gentle
              </span>
            </div>
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold"
              style={{ backgroundColor: "#F0A500", color: "#2C3A47" }}
              aria-hidden="true"
            >
              ▶
            </div>
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className="card-soft p-6 md:col-span-2">
          <h2 className="font-display text-lg font-semibold mb-4" style={{ color: "#2C3A47" }}>
            Weekly Activity
          </h2>
          <div style={{ height: 140 }} aria-label="Weekly workout activity bar chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} barSize={24}>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#2C3A47", opacity: 0.6 }}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FDFAF4",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 4px 16px rgba(44,58,71,0.12)",
                    fontSize: 13,
                  }}
                  formatter={(value: number) => [`${value} workout${value !== 1 ? "s" : ""}`, ""]}
                />
                <Bar dataKey="count" fill="#1A6B5A" radius={[8, 8, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Motivational Quote */}
        <div
          className="card-soft p-6"
          style={{ borderLeft: "4px solid #F0A500" }}
        >
          <div className="text-2xl mb-3" aria-hidden="true">💬</div>
          <blockquote>
            <p className="font-display text-base font-medium leading-relaxed mb-3" style={{ color: "#2C3A47" }}>
              "{todayQuote.text}"
            </p>
            <cite className="text-sm not-italic" style={{ color: "#2C3A47", opacity: 0.5 }}>
              — {todayQuote.author}
            </cite>
          </blockquote>
        </div>

        {/* Badges */}
        <div className="card-soft p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold" style={{ color: "#2C3A47" }}>
              Badges
            </h2>
            <span className="text-sm" style={{ color: "#1A6B5A" }}>
              {earnedBadges.length}/{badges.length}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {badges.slice(0, 6).map(badge => (
              <div
                key={badge.id}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${badge.earned ? "badge-glow" : ""}`}
                style={{
                  backgroundColor: badge.earned ? "rgba(240,165,0,0.12)" : "rgba(44,58,71,0.04)",
                  opacity: badge.earned ? 1 : 0.4,
                }}
                title={badge.description}
                aria-label={`${badge.name}: ${badge.description}${badge.earned ? " (earned)" : " (not yet earned)"}`}
              >
                <span className="text-2xl">{badge.icon}</span>
                <span className="text-xs font-medium text-center leading-tight" style={{ color: "#2C3A47" }}>
                  {badge.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Workouts */}
        <div className="card-soft p-6 md:col-span-2 xl:col-span-1">
          <h2 className="font-display text-lg font-semibold mb-4" style={{ color: "#2C3A47" }}>
            Recent Activity
          </h2>
          {workoutLogs.length === 0 ? (
            <div className="text-center py-6">
              <div className="text-4xl mb-3" aria-hidden="true">🌱</div>
              <p className="text-sm" style={{ color: "#2C3A47", opacity: 0.6 }}>
                No workouts yet. Start your journey today!
              </p>
              <button
                onClick={handleStartWorkout}
                className="mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                style={{ backgroundColor: "#1A6B5A", color: "#F5F0E8" }}
              >
                Start First Workout
              </button>
            </div>
          ) : (
            <ul className="space-y-3" aria-label="Recent workouts">
              {workoutLogs.slice(0, 4).map(log => (
                <li
                  key={log.id}
                  className="flex items-center gap-3 py-2"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                    style={{ backgroundColor: "rgba(26,107,90,0.1)" }}
                    aria-hidden="true"
                  >
                    💪
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate" style={{ color: "#2C3A47" }}>
                      {log.workoutName}
                    </div>
                    <div className="text-xs" style={{ color: "#2C3A47", opacity: 0.5 }}>
                      {new Date(log.date).toLocaleDateString()} · {Math.round(log.duration / 60)} min
                    </div>
                  </div>
                  <div className="text-lg flex-shrink-0" aria-label={`Mood: ${["😣","😕","😐","🙂","😁"][log.mood - 1]}`}>
                    {["😣","😕","😐","🙂","😁"][log.mood - 1]}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}
