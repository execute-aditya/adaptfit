import React, { useMemo } from "react";
import { useApp } from "@/context/AppContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const MOOD_LABELS = ["", "😣 Rough", "😕 Low", "😐 Okay", "🙂 Good", "😁 Great"];

export default function ProgressTracker() {
  const { workoutLogs, badges, currentStreak } = useApp();

  const weeklyData = useMemo(() => {
    const now = new Date();
    return DAYS.map((day, i) => {
      const date = new Date(now);
      const dayOfWeek = now.getDay();
      const diff = i - (dayOfWeek === 0 ? 6 : dayOfWeek - 1);
      date.setDate(date.getDate() + diff);
      const dateStr = date.toDateString();
      const logsForDay = workoutLogs.filter(log => new Date(log.date).toDateString() === dateStr);
      const totalMin = logsForDay.reduce((sum, l) => sum + Math.round(l.duration / 60), 0);
      return { day, minutes: totalMin, count: logsForDay.length };
    });
  }, [workoutLogs]);

  // Last 30 days heatmap
  const heatmapDays = useMemo(() => {
    const days: { date: Date; count: number }[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toDateString();
      const count = workoutLogs.filter(l => new Date(l.date).toDateString() === dateStr).length;
      days.push({ date: d, count });
    }
    return days;
  }, [workoutLogs]);

  const totalMinutes = workoutLogs.reduce((sum, l) => sum + Math.round(l.duration / 60), 0);
  const avgMood = workoutLogs.length
    ? (workoutLogs.reduce((sum, l) => sum + l.mood, 0) / workoutLogs.length).toFixed(1)
    : "—";
  const earnedBadges = badges.filter(b => b.earned);

  return (
    <div className="p-6 lg:p-8 pb-24 lg:pb-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl lg:text-4xl font-semibold mb-2" style={{ color: "#2C3A47" }}>
          Progress Tracker
        </h1>
        <p className="text-base" style={{ color: "#2C3A47", opacity: 0.6 }}>
          Your fitness journey at a glance.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Workouts", value: workoutLogs.length.toString(), icon: "💪", color: "#1A6B5A" },
          { label: "Day Streak", value: currentStreak.toString(), icon: "🔥", color: "#F0A500" },
          { label: "Total Minutes", value: totalMinutes.toString(), icon: "⏱️", color: "#1A6B5A" },
          { label: "Avg Mood", value: avgMood.toString(), icon: "😊", color: "#F0A500" },
        ].map(stat => (
          <div key={stat.label} className="card-soft p-5 flex items-center gap-4">
            <span className="text-3xl" aria-hidden="true">{stat.icon}</span>
            <div>
              <div className="font-display text-2xl font-bold" style={{ color: "#2C3A47" }}>
                {stat.value}
              </div>
              <div className="text-xs" style={{ color: "#2C3A47", opacity: 0.6 }}>
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Weekly Chart */}
      <div className="card-soft p-6 mb-6">
        <h2 className="font-display text-xl font-semibold mb-4" style={{ color: "#2C3A47" }}>
          This Week's Activity
        </h2>
        <div style={{ height: 180 }} aria-label="Weekly activity chart showing minutes per day">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData} barSize={32}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 13, fill: "#2C3A47", opacity: 0.6 }}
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
                formatter={(value: number) => [`${value} min`, "Duration"]}
              />
              <Bar dataKey="minutes" radius={[10, 10, 4, 4]}>
                {weeklyData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.count > 0 ? "#1A6B5A" : "rgba(26,107,90,0.15)"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Heatmap */}
      <div className="card-soft p-6 mb-6">
        <h2 className="font-display text-xl font-semibold mb-4" style={{ color: "#2C3A47" }}>
          30-Day Streak Calendar
        </h2>
        <div
          className="grid gap-1.5"
          style={{ gridTemplateColumns: "repeat(10, 1fr)" }}
          role="grid"
          aria-label="30-day workout calendar"
        >
          {heatmapDays.map(({ date, count }, i) => (
            <div
              key={i}
              className="aspect-square rounded-lg"
              style={{
                backgroundColor: count > 0
                  ? count > 1
                    ? "#1A6B5A"
                    : "rgba(26,107,90,0.5)"
                  : "rgba(44,58,71,0.08)",
              }}
              title={`${date.toLocaleDateString()}: ${count} workout${count !== 1 ? "s" : ""}`}
              role="gridcell"
              aria-label={`${date.toLocaleDateString()}: ${count} workout${count !== 1 ? "s" : ""}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 mt-3 text-xs" style={{ color: "#2C3A47", opacity: 0.5 }}>
          <span>Less</span>
          {[0.08, 0.3, 0.6, 1].map((opacity, i) => (
            <div key={i} className="w-4 h-4 rounded" style={{ backgroundColor: `rgba(26,107,90,${opacity})` }} aria-hidden="true" />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Badges */}
      <div className="card-soft p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-semibold" style={{ color: "#2C3A47" }}>
            Milestone Badges
          </h2>
          <span className="text-sm font-medium" style={{ color: "#1A6B5A" }}>
            {earnedBadges.length}/{badges.length} earned
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map(badge => (
            <div
              key={badge.id}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all ${badge.earned ? "badge-glow" : ""}`}
              style={{
                backgroundColor: badge.earned ? "rgba(240,165,0,0.12)" : "rgba(44,58,71,0.04)",
                border: badge.earned ? "1px solid rgba(240,165,0,0.3)" : "1px solid transparent",
              }}
            >
              <span
                className="text-4xl"
                style={{ filter: badge.earned ? "none" : "grayscale(1) opacity(0.4)" }}
                aria-hidden="true"
              >
                {badge.icon}
              </span>
              <div className="text-center">
                <div
                  className="text-sm font-semibold leading-tight"
                  style={{ color: "#2C3A47", opacity: badge.earned ? 1 : 0.4 }}
                >
                  {badge.name}
                </div>
                <div
                  className="text-xs mt-0.5 leading-tight"
                  style={{ color: "#2C3A47", opacity: badge.earned ? 0.6 : 0.3 }}
                >
                  {badge.description}
                </div>
                {badge.earned && badge.earnedDate && (
                  <div className="text-xs mt-1" style={{ color: "#1A6B5A" }}>
                    {new Date(badge.earnedDate).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Logs */}
      {workoutLogs.length > 0 && (
        <div className="card-soft p-6 mt-6">
          <h2 className="font-display text-xl font-semibold mb-4" style={{ color: "#2C3A47" }}>
            Workout History
          </h2>
          <div className="space-y-3">
            {workoutLogs.slice(0, 8).map(log => (
              <div
                key={log.id}
                className="flex items-center gap-4 p-4 rounded-xl"
                style={{ backgroundColor: "#F5F0E8" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ backgroundColor: "rgba(26,107,90,0.15)" }}
                  aria-hidden="true"
                >
                  💪
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate" style={{ color: "#2C3A47" }}>
                    {log.workoutName}
                  </div>
                  <div className="text-xs" style={{ color: "#2C3A47", opacity: 0.55 }}>
                    {new Date(log.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                    {" · "}{Math.round(log.duration / 60)} min
                    {" · "}{log.exercisesCompleted} exercises
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xl" aria-label={`Mood: ${MOOD_LABELS[log.mood]}`}>
                    {["😣", "😕", "😐", "🙂", "😁"][log.mood - 1]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
