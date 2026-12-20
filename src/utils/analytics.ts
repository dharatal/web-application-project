import { DAYS_OF_WEEK, INITIAL_SAMPLE_REVIEWS, MEAL_TYPES } from "../data/messMenu";
import type { DayOfWeek, MealRatingSummary, MealType, StudentReview } from "../types/mess";

const STORAGE_KEY = "hostel_mess_reviews_v1";

export function getTodayDayOfWeek(date: Date = new Date()): DayOfWeek {
  // JS getDay(): 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const jsDay = date.getDay();
  const index = jsDay === 0 ? 6 : jsDay - 1;
  return DAYS_OF_WEEK[index];
}

export function formatFullDate(date: Date = new Date()): string {
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatShortDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getActiveMealForClock(date: Date = new Date()): MealType {
  const hours = date.getHours();
  if (hours < 11) return "Breakfast";
  if (hours < 16) return "Lunch";
  if (hours < 19) return "Evening Snacks";
  return "Dinner";
}

export function loadReviewsFromStorage(): StudentReview[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_REVIEWS));
      return INITIAL_SAMPLE_REVIEWS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_REVIEWS));
      return INITIAL_SAMPLE_REVIEWS;
    }
    return parsed as StudentReview[];
  } catch {
    return INITIAL_SAMPLE_REVIEWS;
  }
}

export function saveReviewsToStorage(reviews: StudentReview[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetReviewsStorage(): StudentReview[] {
  saveReviewsToStorage(INITIAL_SAMPLE_REVIEWS);
  return INITIAL_SAMPLE_REVIEWS;
}

export function computeOverallAverage(reviews: StudentReview[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Number((sum / reviews.length).toFixed(2));
}

export function computeMealAverages(reviews: StudentReview[]): MealRatingSummary[] {
  return MEAL_TYPES.map((meal) => {
    const matching = reviews.filter((r) => r.meal === meal);
    if (matching.length === 0) {
      return { meal, averageRating: 0, reviewCount: 0 };
    }
    const sum = matching.reduce((acc, r) => acc + r.rating, 0);
    return {
      meal,
      averageRating: Number((sum / matching.length).toFixed(2)),
      reviewCount: matching.length,
    };
  });
}

export function computeStarDistribution(
  reviews: StudentReview[]
): Array<{ stars: number; count: number; percentage: number }> {
  const total = reviews.length;
  return [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => Math.round(r.rating) === stars).length;
    const percentage = total > 0 ? Math.round((count / total) * 100) : 0;
    return { stars, count, percentage };
  });
}

export function getMostAndLeastLikedMeals(mealSummaries: MealRatingSummary[]): {
  mostLiked: MealRatingSummary | null;
  leastLiked: MealRatingSummary | null;
} {
  const rated = mealSummaries.filter((m) => m.reviewCount > 0);
  if (rated.length === 0) {
    return { mostLiked: null, leastLiked: null };
  }
  const sorted = [...rated].sort((a, b) => {
    if (b.averageRating !== a.averageRating) {
      return b.averageRating - a.averageRating;
    }
    return b.reviewCount - a.reviewCount;
  });
  return {
    mostLiked: sorted[0],
    leastLiked: sorted[sorted.length - 1],
  };
}
