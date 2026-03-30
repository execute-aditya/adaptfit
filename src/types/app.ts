export type DisabilityType =
  | "mobility_impairment"
  | "visual_impairment"
  | "cognitive_difference"
  | "chronic_illness"
  | "hearing_impairment"
  | "multiple"
  | "prefer_not_to_say";

export type FitnessGoal =
  | "maintain_mobility"
  | "build_strength"
  | "reduce_pain"
  | "improve_mood"
  | "lose_weight"
  | "increase_endurance";

export type MobilityLevel =
  | "bed_only"
  | "chair_based"
  | "standing_limited"
  | "standing_full"
  | "water_accessible";

export type AvailableTime = "10min" | "20min" | "30min" | "45min" | "60min";

export type EnergyLevel = "very_low" | "low" | "moderate" | "high";

export type ExerciseCategory = "Chair" | "Bed" | "Standing" | "Water";

export type DifficultyLevel = "Gentle" | "Moderate" | "Active";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  onboardingComplete: boolean;
  disabilityType?: DisabilityType;
  fitnessGoal?: FitnessGoal;
  mobilityLevel?: MobilityLevel;
  availableTime?: AvailableTime;
  energyLevel?: EnergyLevel;
  highContrast: boolean;
  notificationsEnabled: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  difficulty: DifficultyLevel;
  duration: number; // seconds
  reps?: number;
  instructions: string;
  description: string;
  youtubeId?: string;
  benefits: string[];
  muscles: string[];
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  exercises: Exercise[];
  totalDuration: number;
  difficulty: DifficultyLevel;
  category: ExerciseCategory;
  generatedByAI?: boolean;
}

export interface WorkoutLog {
  id: string;
  date: string;
  workoutPlanId: string;
  workoutName: string;
  duration: number;
  exercisesCompleted: number;
  mood: number; // 1-5
  notes?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

export interface AppState {
  user: UserProfile | null;
  currentView: AppView;
  workoutLogs: WorkoutLog[];
  badges: Badge[];
  currentStreak: number;
  highContrast: boolean;
}

export type AppView =
  | "auth"
  | "onboarding"
  | "dashboard"
  | "ai-workout"
  | "exercise-library"
  | "workout-player"
  | "progress"
  | "motivation"
  | "settings";
