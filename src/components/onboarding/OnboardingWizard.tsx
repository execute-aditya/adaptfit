import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { DisabilityType, FitnessGoal, MobilityLevel, AvailableTime, EnergyLevel } from "@/types/app";

interface Step {
  title: string;
  subtitle: string;
  field: keyof OnboardingData;
  options: { value: string; label: string; icon: string; description: string }[];
}

interface OnboardingData {
  disabilityType: DisabilityType | "";
  fitnessGoal: FitnessGoal | "";
  mobilityLevel: MobilityLevel | "";
  availableTime: AvailableTime | "";
  energyLevel: EnergyLevel | "";
}

const STEPS: Step[] = [
  {
    title: "What describes you best?",
    subtitle: "This helps us tailor your experience. You can update this anytime.",
    field: "disabilityType",
    options: [
      { value: "mobility_impairment", label: "Mobility Impairment", icon: "🦽", description: "Limited movement or flexibility" },
      { value: "visual_impairment", label: "Visual Impairment", icon: "👁️", description: "Low vision or blindness" },
      { value: "cognitive_difference", label: "Cognitive Difference", icon: "🧠", description: "ADHD, autism, TBI, or similar" },
      { value: "chronic_illness", label: "Chronic Illness", icon: "💙", description: "Ongoing health condition" },
      { value: "hearing_impairment", label: "Hearing Impairment", icon: "👂", description: "Deaf or hard of hearing" },
      { value: "multiple", label: "Multiple", icon: "✨", description: "More than one applies" },
      { value: "prefer_not_to_say", label: "Prefer Not to Say", icon: "🔒", description: "Keep it private" },
    ],
  },
  {
    title: "What's your main fitness goal?",
    subtitle: "We'll design your workouts around what matters most to you.",
    field: "fitnessGoal",
    options: [
      { value: "maintain_mobility", label: "Maintain Mobility", icon: "🤸", description: "Keep moving freely" },
      { value: "build_strength", label: "Build Strength", icon: "💪", description: "Get stronger gradually" },
      { value: "reduce_pain", label: "Reduce Pain", icon: "🌿", description: "Gentle relief routines" },
      { value: "improve_mood", label: "Improve Mood", icon: "😊", description: "Feel better mentally" },
      { value: "lose_weight", label: "Weight Management", icon: "⚖️", description: "Healthy movement habits" },
      { value: "increase_endurance", label: "Build Endurance", icon: "🏃", description: "Go longer each session" },
    ],
  },
  {
    title: "What's your mobility level?",
    subtitle: "Honest answers mean better workouts. All levels are welcome.",
    field: "mobilityLevel",
    options: [
      { value: "bed_only", label: "Bed-Based", icon: "🛏️", description: "Exercises done lying down" },
      { value: "chair_based", label: "Chair-Based", icon: "🪑", description: "Seated exercises only" },
      { value: "standing_limited", label: "Limited Standing", icon: "🧍", description: "Can stand with support" },
      { value: "standing_full", label: "Full Standing", icon: "🚶", description: "Standing without support" },
      { value: "water_accessible", label: "Pool Access", icon: "🏊", description: "Water-based exercises" },
    ],
  },
  {
    title: "How much time do you have?",
    subtitle: "Even 10 minutes makes a real difference.",
    field: "availableTime",
    options: [
      { value: "10min", label: "10 Minutes", icon: "⚡", description: "Quick energy boost" },
      { value: "20min", label: "20 Minutes", icon: "🌟", description: "Solid short session" },
      { value: "30min", label: "30 Minutes", icon: "💫", description: "Balanced workout" },
      { value: "45min", label: "45 Minutes", icon: "🔥", description: "Full session" },
      { value: "60min", label: "60 Minutes", icon: "🏆", description: "Extended training" },
    ],
  },
  {
    title: "How's your energy today?",
    subtitle: "We'll adjust intensity to match how you're feeling.",
    field: "energyLevel",
    options: [
      { value: "very_low", label: "Very Low", icon: "🌙", description: "Rest & gentle movement" },
      { value: "low", label: "Low", icon: "🌤️", description: "Light activity" },
      { value: "moderate", label: "Moderate", icon: "☀️", description: "Normal workout" },
      { value: "high", label: "High Energy", icon: "⚡", description: "Push a bit harder" },
    ],
  },
];

export default function OnboardingWizard() {
  const { user, setUser } = useApp();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<OnboardingData>({
    disabilityType: "",
    fitnessGoal: "",
    mobilityLevel: "",
    availableTime: "",
    energyLevel: "",
  });

  const currentStep = STEPS[step];
  const selectedValue = data[currentStep.field];
  const progress = ((step + 1) / STEPS.length) * 100;

  const handleSelect = (value: string) => {
    setData(prev => ({ ...prev, [currentStep.field]: value }));
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(prev => prev + 1);
    } else {
      // Complete onboarding
      if (user) {
        setUser({
          ...user,
          onboardingComplete: true,
          disabilityType: data.disabilityType as DisabilityType,
          fitnessGoal: data.fitnessGoal as FitnessGoal,
          mobilityLevel: data.mobilityLevel as MobilityLevel,
          availableTime: data.availableTime as AvailableTime,
          energyLevel: data.energyLevel as EnergyLevel,
        });
      }
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(prev => prev - 1);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F5F0E8" }}>
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium" style={{ color: "#1A6B5A" }}>
              Step {step + 1} of {STEPS.length}
            </span>
            <span className="text-sm" style={{ color: "#2C3A47", opacity: 0.5 }}>
              {Math.round(progress)}% complete
            </span>
          </div>
          <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: "#D4C9B8" }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%`, backgroundColor: "#1A6B5A" }}
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <div key={step} className="animate-fade-slide-up">
            <h1 className="font-display text-3xl font-semibold mb-2" style={{ color: "#2C3A47" }}>
              {currentStep.title}
            </h1>
            <p className="text-base mb-8" style={{ color: "#2C3A47", opacity: 0.65 }}>
              {currentStep.subtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label={currentStep.title}>
              {currentStep.options.map(option => {
                const isSelected = selectedValue === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    role="radio"
                    aria-checked={isSelected}
                    className="flex items-start gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                    style={{
                      backgroundColor: isSelected ? "#1A6B5A" : "#FDFAF4",
                      borderColor: isSelected ? "#1A6B5A" : "#D4C9B8",
                      color: isSelected ? "#F5F0E8" : "#2C3A47",
                      boxShadow: isSelected
                        ? "0 4px 16px rgba(26, 107, 90, 0.3)"
                        : "0 2px 8px rgba(44, 58, 71, 0.06)",
                    }}
                  >
                    <span className="text-2xl flex-shrink-0 mt-0.5" aria-hidden="true">
                      {option.icon}
                    </span>
                    <div>
                      <div className="font-semibold text-base">{option.label}</div>
                      <div
                        className="text-sm mt-0.5"
                        style={{ opacity: isSelected ? 0.8 : 0.6 }}
                      >
                        {option.description}
                      </div>
                    </div>
                    {isSelected && (
                      <span className="ml-auto flex-shrink-0 text-lg" aria-hidden="true">✓</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-8">
        <div className="max-w-2xl mx-auto flex gap-4">
          {step > 0 && (
            <button
              onClick={handleBack}
              className="flex-1 py-4 rounded-2xl border-2 text-base font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              style={{ borderColor: "#D4C9B8", color: "#2C3A47", backgroundColor: "transparent" }}
              aria-label="Go back to previous step"
            >
              ← Back
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!selectedValue}
            className="flex-1 py-4 rounded-2xl text-base font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 disabled:opacity-40"
            style={{ backgroundColor: "#1A6B5A", color: "#F5F0E8" }}
            aria-label={step < STEPS.length - 1 ? "Continue to next step" : "Complete setup and go to dashboard"}
          >
            {step < STEPS.length - 1 ? "Continue →" : "Let's Get Started! 🎉"}
          </button>
        </div>
      </div>
    </div>
  );
}
