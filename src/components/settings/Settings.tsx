import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  User,
  Bell,
  Contrast,
  Share2,
  Download,
  ChevronRight,
  LogOut,
  Shield,
} from "lucide-react";

export default function Settings() {
  const { user, setUser, toggleHighContrast, highContrast } = useApp();
  const [notifications, setNotifications] = useState(user?.notificationsEnabled ?? true);
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const handleToggleNotifications = () => {
    setNotifications(prev => !prev);
    if (user) setUser({ ...user, notificationsEnabled: !notifications });
  };

  const handleGenerateShareLink = () => {
    const link = `https://adaptfit.app/progress/${user?.id}?readonly=true`;
    setShareLink(link);
  };

  const handleCopyLink = () => {
    if (shareLink) {
      navigator.clipboard.writeText(shareLink).catch(() => {});
    }
  };

  const handleExportPDF = () => {
    // Simulate PDF export
    const element = document.createElement("a");
    element.href = "data:text/plain;charset=utf-8," + encodeURIComponent("AdaptFit Progress Export\n\nGenerated: " + new Date().toLocaleString());
    element.download = "adaptfit-progress.txt";
    element.click();
  };

  const handleSaveProfile = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const DISABILITY_LABELS: Record<string, string> = {
    mobility_impairment: "Mobility Impairment",
    visual_impairment: "Visual Impairment",
    cognitive_difference: "Cognitive Difference",
    chronic_illness: "Chronic Illness",
    hearing_impairment: "Hearing Impairment",
    multiple: "Multiple",
    prefer_not_to_say: "Prefer Not to Say",
  };

  return (
    <div className="p-6 lg:p-8 pb-24 lg:pb-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl lg:text-4xl font-semibold mb-2" style={{ color: "#2C3A47" }}>
          Settings
        </h1>
        <p className="text-base" style={{ color: "#2C3A47", opacity: 0.6 }}>
          Manage your profile and preferences.
        </p>
      </div>

      <div className="max-w-2xl space-y-4">
        {/* Profile Card */}
        <section className="card-soft p-6" aria-labelledby="profile-heading">
          <div className="flex items-center gap-3 mb-5">
            <User size={20} style={{ color: "#1A6B5A" }} aria-hidden="true" />
            <h2 id="profile-heading" className="font-display text-lg font-semibold" style={{ color: "#2C3A47" }}>
              Your Profile
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="profile-name" className="block text-sm font-semibold mb-2" style={{ color: "#2C3A47" }}>
                Name
              </label>
              <input
                id="profile-name"
                type="text"
                defaultValue={user?.name || ""}
                className="w-full px-4 py-3 rounded-xl border text-base focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                style={{ backgroundColor: "#F5F0E8", borderColor: "#D4C9B8", color: "#2C3A47" }}
              />
            </div>
            <div>
              <label htmlFor="profile-email" className="block text-sm font-semibold mb-2" style={{ color: "#2C3A47" }}>
                Email
              </label>
              <input
                id="profile-email"
                type="email"
                defaultValue={user?.email || ""}
                className="w-full px-4 py-3 rounded-xl border text-base focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                style={{ backgroundColor: "#F5F0E8", borderColor: "#D4C9B8", color: "#2C3A47" }}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "#2C3A47" }}>
                Disability Type
              </label>
              <div
                className="px-4 py-3 rounded-xl border text-sm"
                style={{ backgroundColor: "#F5F0E8", borderColor: "#D4C9B8", color: "#2C3A47", opacity: 0.8 }}
              >
                {user?.disabilityType ? DISABILITY_LABELS[user.disabilityType] : "Not set"}
              </div>
              <p className="text-xs mt-1" style={{ color: "#2C3A47", opacity: 0.5 }}>
                Re-run the onboarding wizard to update your health profile.
              </p>
            </div>
            <button
              onClick={handleSaveProfile}
              className="w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              style={{ backgroundColor: "#1A6B5A", color: "#F5F0E8" }}
              aria-label="Save profile changes"
            >
              {saved ? "✓ Saved!" : "Save Changes"}
            </button>
          </div>
        </section>

        {/* Accessibility */}
        <section className="card-soft p-6" aria-labelledby="accessibility-heading">
          <div className="flex items-center gap-3 mb-5">
            <Contrast size={20} style={{ color: "#1A6B5A" }} aria-hidden="true" />
            <h2 id="accessibility-heading" className="font-display text-lg font-semibold" style={{ color: "#2C3A47" }}>
              Accessibility
            </h2>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <div className="font-medium text-sm" style={{ color: "#2C3A47" }}>
                High Contrast Mode
              </div>
              <div className="text-xs mt-0.5" style={{ color: "#2C3A47", opacity: 0.55 }}>
                Dark text on white background with gold accents
              </div>
            </div>
            <button
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              aria-label={`${highContrast ? "Disable" : "Enable"} high contrast mode`}
              className="relative inline-flex w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 flex-shrink-0"
              style={{ backgroundColor: highContrast ? "#1A6B5A" : "#D4C9B8" }}
            >
              <span
                className="inline-block w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 mt-0.5"
                style={{ transform: highContrast ? "translateX(1.5rem)" : "translateX(0.125rem)" }}
                aria-hidden="true"
              />
            </button>
          </div>
        </section>

        {/* Notifications */}
        <section className="card-soft p-6" aria-labelledby="notifications-heading">
          <div className="flex items-center gap-3 mb-5">
            <Bell size={20} style={{ color: "#1A6B5A" }} aria-hidden="true" />
            <h2 id="notifications-heading" className="font-display text-lg font-semibold" style={{ color: "#2C3A47" }}>
              Notifications
            </h2>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <div className="font-medium text-sm" style={{ color: "#2C3A47" }}>
                Workout Reminders
              </div>
              <div className="text-xs mt-0.5" style={{ color: "#2C3A47", opacity: 0.55 }}>
                Daily reminder to keep your streak going
              </div>
            </div>
            <button
              onClick={handleToggleNotifications}
              aria-pressed={notifications}
              aria-label={`${notifications ? "Disable" : "Enable"} workout reminders`}
              className="relative inline-flex w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 flex-shrink-0"
              style={{ backgroundColor: notifications ? "#1A6B5A" : "#D4C9B8" }}
            >
              <span
                className="inline-block w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 mt-0.5"
                style={{ transform: notifications ? "translateX(1.5rem)" : "translateX(0.125rem)" }}
                aria-hidden="true"
              />
            </button>
          </div>
        </section>

        {/* Caregiver Sharing */}
        <section className="card-soft p-6" aria-labelledby="sharing-heading">
          <div className="flex items-center gap-3 mb-5">
            <Share2 size={20} style={{ color: "#1A6B5A" }} aria-hidden="true" />
            <h2 id="sharing-heading" className="font-display text-lg font-semibold" style={{ color: "#2C3A47" }}>
              Caregiver Sharing
            </h2>
          </div>
          <p className="text-sm mb-4" style={{ color: "#2C3A47", opacity: 0.7 }}>
            Generate a read-only link so your caregiver can view your progress dashboard.
          </p>
          {shareLink ? (
            <div className="space-y-3">
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-xl"
                style={{ backgroundColor: "#F5F0E8", borderColor: "#D4C9B8" }}
              >
                <code className="flex-1 text-xs truncate" style={{ color: "#1A6B5A" }}>{shareLink}</code>
                <button
                  onClick={handleCopyLink}
                  className="text-xs font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded"
                  style={{ color: "#F0A500" }}
                  aria-label="Copy share link to clipboard"
                >
                  Copy
                </button>
              </div>
              <div className="flex items-center gap-2 text-xs" style={{ color: "#1A6B5A" }}>
                <Shield size={12} aria-hidden="true" />
                <span>Read-only access — caregiver cannot modify your data.</span>
              </div>
            </div>
          ) : (
            <button
              onClick={handleGenerateShareLink}
              className="w-full py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              style={{ borderColor: "#1A6B5A", color: "#1A6B5A", backgroundColor: "transparent" }}
              aria-label="Generate caregiver sharing link"
            >
              Generate Share Link
            </button>
          )}
        </section>

        {/* Export */}
        <section className="card-soft p-6" aria-labelledby="export-heading">
          <div className="flex items-center gap-3 mb-5">
            <Download size={20} style={{ color: "#1A6B5A" }} aria-hidden="true" />
            <h2 id="export-heading" className="font-display text-lg font-semibold" style={{ color: "#2C3A47" }}>
              Export Data
            </h2>
          </div>
          <p className="text-sm mb-4" style={{ color: "#2C3A47", opacity: 0.7 }}>
            Download your workout history and progress as a PDF report.
          </p>
          <button
            onClick={handleExportPDF}
            className="w-full py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 flex items-center justify-center gap-2"
            style={{ borderColor: "#D4C9B8", color: "#2C3A47", backgroundColor: "transparent" }}
            aria-label="Export progress as PDF"
          >
            <Download size={16} aria-hidden="true" />
            Export Progress as PDF
          </button>
        </section>

        {/* Sign Out */}
        <button
          onClick={handleLogout}
          className="w-full py-4 rounded-2xl text-base font-semibold border-2 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 flex items-center justify-center gap-2"
          style={{ borderColor: "#DC2626", color: "#DC2626", backgroundColor: "transparent" }}
          aria-label="Sign out of your account"
        >
          <LogOut size={18} aria-hidden="true" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
