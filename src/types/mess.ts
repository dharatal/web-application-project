export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type MealType = "Breakfast" | "Lunch" | "Evening Snacks" | "Dinner";

export interface MealScheduleItem {
  meal: MealType;
  timings: string;
  items: string[];
  specialNote?: string;
  imagePath: string;
}

export type WeeklyMessMenu = Record<DayOfWeek, Record<MealType, MealScheduleItem>>;

export interface StudentReview {
  id: string;
  studentName: string;
  hostelBlock?: string;
  day: DayOfWeek;
  meal: MealType;
  rating: number;
  comment: string;
  createdAt: string; // ISO date string
  isUserSubmitted?: boolean;
}

export interface MealRatingSummary {
  meal: MealType;
  averageRating: number;
  reviewCount: number;
}

export interface AnalysisFeedbackItem {
  meal: string;
  point: string;
}

export interface ManagementSuggestion {
  title: string;
  action: string;
  priority: "High" | "Medium" | "Low";
}

export interface ReviewAnalysisResult {
  overallSummary: string;
  sentimentScore: number;
  positiveFeedback: AnalysisFeedbackItem[];
  negativeFeedback: AnalysisFeedbackItem[];
  managementSuggestions: ManagementSuggestion[];
}

export interface AnalysisApiResponse {
  analysis: ReviewAnalysisResult;
  analyzedCount: number;
  scope: string;
  generatedAt: string;
}
