import React, { useState, useMemo } from "react";
import { MOTIVATIONAL_QUOTES } from "@/data/fitnessData";
import { useApp } from "@/context/AppContext";
import { Heart, RefreshCw, Send } from "lucide-react";

interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  likes: number;
  liked: boolean;
}

const INITIAL_POSTS: CommunityPost[] = [
  {
    id: "1",
    author: "Sarah M.",
    avatar: "🌺",
    content: "Just finished my first week of chair yoga! I can already feel more flexibility in my back. This app makes it so much easier to stay consistent.",
    timestamp: "2 hours ago",
    likes: 14,
    liked: false,
  },
  {
    id: "2",
    author: "James T.",
    avatar: "🌿",
    content: "The bed routine has been a game changer on my low-energy days. Having gentle options makes all the difference. Day 12 done! 💪",
    timestamp: "5 hours ago",
    likes: 22,
    liked: false,
  },
  {
    id: "3",
    author: "Maya K.",
    avatar: "⚡",
    content: "I was skeptical about water exercises at first but after 3 sessions I'm noticing my joints don't ache as much. Highly recommend for anyone with arthritis!",
    timestamp: "1 day ago",
    likes: 37,
    liked: false,
  },
  {
    id: "4",
    author: "Robert P.",
    avatar: "🌸",
    content: "Earned the 7-day streak badge today! Never thought I'd be this consistent with exercise. The app's accessibility features make it truly usable for me.",
    timestamp: "2 days ago",
    likes: 45,
    liked: false,
  },
];

export default function MotivationFeed() {
  const { workoutLogs, currentStreak } = useApp();
  const [posts, setPosts] = useState<CommunityPost[]>(INITIAL_POSTS);
  const [newPost, setNewPost] = useState("");
  const [quoteIndex, setQuoteIndex] = useState(new Date().getDay() % MOTIVATIONAL_QUOTES.length);

  const todayQuote = MOTIVATIONAL_QUOTES[quoteIndex];

  const aiWeeklySummary = useMemo(() => {
    const thisWeek = workoutLogs.filter(log => {
      const d = new Date(log.date);
      const diff = (Date.now() - d.getTime()) / (1000 * 60 * 60 * 24);
      return diff <= 7;
    });
    const totalMin = thisWeek.reduce((s, l) => s + Math.round(l.duration / 60), 0);
    const avgMood = thisWeek.length
      ? (thisWeek.reduce((s, l) => s + l.mood, 0) / thisWeek.length).toFixed(1)
      : null;
    return { count: thisWeek.length, totalMin, avgMood };
  }, [workoutLogs]);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(p =>
      p.id === postId
        ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
        : p
    ));
  };

  const handleSubmitPost = () => {
    if (!newPost.trim()) return;
    const post: CommunityPost = {
      id: Math.random().toString(36).slice(2),
      author: "You",
      avatar: "✨",
      content: newPost.trim(),
      timestamp: "Just now",
      likes: 0,
      liked: false,
    };
    setPosts(prev => [post, ...prev]);
    setNewPost("");
  };

  const refreshQuote = () => {
    setQuoteIndex(prev => (prev + 1) % MOTIVATIONAL_QUOTES.length);
  };

  return (
    <div className="p-6 lg:p-8 pb-24 lg:pb-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl lg:text-4xl font-semibold mb-2" style={{ color: "#2C3A47" }}>
          Motivation
        </h1>
        <p className="text-base" style={{ color: "#2C3A47", opacity: 0.6 }}>
          Inspiration, insights, and community support.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Daily Quote */}
          <div
            className="card-soft p-7 relative overflow-hidden"
            style={{ borderTop: "4px solid #F0A500" }}
          >
            <div
              className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-5"
              style={{ background: "#F0A500", transform: "translate(30%, -30%)" }}
              aria-hidden="true"
            />
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#F0A500" }}>
                  Daily Inspiration
                </span>
              </div>
              <button
                onClick={refreshQuote}
                className="p-2 rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                style={{ color: "#1A6B5A" }}
                aria-label="Get new quote"
              >
                <RefreshCw size={16} aria-hidden="true" />
              </button>
            </div>
            <blockquote className="mb-4">
              <p className="font-display text-xl lg:text-2xl font-medium leading-relaxed" style={{ color: "#2C3A47" }}>
                "{todayQuote.text}"
              </p>
            </blockquote>
            <cite className="text-sm not-italic" style={{ color: "#2C3A47", opacity: 0.55 }}>
              — {todayQuote.author}
            </cite>
          </div>

          {/* Community Board */}
          <div className="card-soft p-6">
            <h2 className="font-display text-xl font-semibold mb-4" style={{ color: "#2C3A47" }}>
              Community Board
            </h2>

            {/* Post Input */}
            <div className="mb-6 p-4 rounded-2xl" style={{ backgroundColor: "#F5F0E8" }}>
              <textarea
                value={newPost}
                onChange={e => setNewPost(e.target.value)}
                placeholder="Share a win, tip, or encouragement..."
                className="w-full resize-none bg-transparent text-sm focus:outline-none"
                style={{ color: "#2C3A47", minHeight: 80 }}
                aria-label="Write a community post"
                maxLength={280}
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs" style={{ color: "#2C3A47", opacity: 0.4 }}>
                  {newPost.length}/280
                </span>
                <button
                  onClick={handleSubmitPost}
                  disabled={!newPost.trim()}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 disabled:opacity-40"
                  style={{ backgroundColor: "#1A6B5A", color: "#F5F0E8" }}
                  aria-label="Post to community board"
                >
                  <Send size={14} aria-hidden="true" />
                  Post
                </button>
              </div>
            </div>

            {/* Posts */}
            <div className="space-y-4">
              {posts.map(post => (
                <article key={post.id} className="p-4 rounded-2xl" style={{ backgroundColor: "#F5F0E8" }}>
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ backgroundColor: "rgba(26,107,90,0.12)" }}
                      aria-hidden="true"
                    >
                      {post.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-sm" style={{ color: "#2C3A47" }}>
                          {post.author}
                        </span>
                        <span className="text-xs flex-shrink-0" style={{ color: "#2C3A47", opacity: 0.4 }}>
                          {post.timestamp}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: "#2C3A47", opacity: 0.8 }}>
                        {post.content}
                      </p>
                      <button
                        onClick={() => handleLike(post.id)}
                        className="flex items-center gap-1.5 mt-2 text-xs font-medium focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded-lg px-1"
                        style={{ color: post.liked ? "#DC2626" : "#2C3A47", opacity: post.liked ? 1 : 0.5 }}
                        aria-label={`${post.liked ? "Unlike" : "Like"} this post. ${post.likes} likes`}
                        aria-pressed={post.liked}
                      >
                        <Heart
                          size={14}
                          aria-hidden="true"
                          fill={post.liked ? "#DC2626" : "none"}
                        />
                        {post.likes}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Weekly AI Summary */}
          <div className="card-soft p-6" style={{ background: "linear-gradient(135deg, #1A6B5A 0%, #0d4f42 100%)" }}>
            <div className="text-2xl mb-3" aria-hidden="true">🤖</div>
            <h2 className="font-display text-lg font-semibold mb-2" style={{ color: "#F5F0E8" }}>
              Your Week in Review
            </h2>
            {aiWeeklySummary.count > 0 ? (
              <div style={{ color: "rgba(245,240,232,0.85)" }}>
                <p className="text-sm leading-relaxed mb-4">
                  You completed <strong style={{ color: "#F0A500" }}>{aiWeeklySummary.count} workout{aiWeeklySummary.count !== 1 ? "s" : ""}</strong> this week, 
                  totaling <strong style={{ color: "#F0A500" }}>{aiWeeklySummary.totalMin} minutes</strong> of movement.
                  {aiWeeklySummary.avgMood && (
                    <> Your average mood after workouts was <strong style={{ color: "#F0A500" }}>{aiWeeklySummary.avgMood}/5</strong>.</>
                  )}
                </p>
                <p className="text-sm" style={{ color: "rgba(245,240,232,0.65)" }}>
                  {aiWeeklySummary.count >= 5
                    ? "Outstanding consistency! You're building a lasting habit. 🌟"
                    : aiWeeklySummary.count >= 3
                    ? "Great work this week! Every session builds momentum."
                    : "Every session counts. Keep showing up — your body thanks you."}
                </p>
              </div>
            ) : (
              <p className="text-sm" style={{ color: "rgba(245,240,232,0.65)" }}>
                No workouts yet this week. Today is a great day to start! Your AI summary will appear here.
              </p>
            )}
          </div>

          {/* Streak Card */}
          <div className="card-soft p-6">
            <div className="flex items-center gap-4">
              <span className="text-4xl" aria-hidden="true">🔥</span>
              <div>
                <div className="font-display text-3xl font-bold" style={{ color: "#2C3A47" }}>
                  {currentStreak}
                </div>
                <div className="text-sm" style={{ color: "#2C3A47", opacity: 0.6 }}>
                  Day{currentStreak !== 1 ? "s" : ""} streak
                </div>
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(44,58,71,0.1)" }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min((currentStreak / 7) * 100, 100)}%`,
                    backgroundColor: "#F0A500",
                  }}
                  role="progressbar"
                  aria-valuenow={currentStreak}
                  aria-valuemax={7}
                  aria-label={`${currentStreak} of 7 days toward weekly goal`}
                />
              </div>
              <div className="flex justify-between text-xs mt-1" style={{ color: "#2C3A47", opacity: 0.5 }}>
                <span>Today</span>
                <span>7-day goal</span>
              </div>
            </div>
          </div>

          {/* Tips Card */}
          <div className="card-soft p-6">
            <h3 className="font-display text-lg font-semibold mb-4" style={{ color: "#2C3A47" }}>
              Wellness Tips
            </h3>
            <ul className="space-y-3">
              {[
                { icon: "💧", tip: "Hydrate before and after exercise, even gentle sessions." },
                { icon: "🧘", tip: "Deep breathing during rest periods enhances the benefits." },
                { icon: "🌙", tip: "Rest days are part of the program — listen to your body." },
                { icon: "🎯", tip: "Consistency beats intensity every time." },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0" aria-hidden="true">{item.icon}</span>
                  <span className="text-sm leading-relaxed" style={{ color: "#2C3A47", opacity: 0.75 }}>
                    {item.tip}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
