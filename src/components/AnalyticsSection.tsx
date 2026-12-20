import { Award, BarChart3, TrendingDown } from "lucide-react";
import type { MealRatingSummary, MealType, StudentReview } from "../types/mess";
import {
  computeMealAverages,
  computeStarDistribution,
  getMostAndLeastLikedMeals,
} from "../utils/analytics";
import { StarRating } from "./StarRating";

interface AnalyticsSectionProps {
  reviews: StudentReview[];
  onFilterByMeal: (meal: MealType) => void;
}

function getBarColor(avg: number): string {
  if (avg >= 4.0) return "bg-[#1B5E3F]";
  if (avg >= 3.2) return "bg-[#E05A16]";
  return "bg-[#B91C1C]";
}

function getRatingStatusText(avg: number): string {
  if (avg >= 4.2) return "Strong approval";
  if (avg >= 3.5) return "Satisfactory";
  if (avg > 0) return "Needs improvement";
  return "No ratings yet";
}

export function AnalyticsSection({
  reviews,
  onFilterByMeal,
}: AnalyticsSectionProps) {
  const mealSummaries: MealRatingSummary[] = computeMealAverages(reviews);
  const distribution = computeStarDistribution(reviews);
  const { mostLiked, leastLiked } = getMostAndLeastLikedMeals(mealSummaries);

  return (
    <section
      id="analytics"
      aria-labelledby="analytics-heading"
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#1B5E3F]">
            Dining Performance Analytics
          </p>
          <h2
            id="analytics-heading"
            className="text-2xl font-bold tracking-tight text-[#1D1915]"
          >
            Meal Ratings & Student Sentiment Breakdown
          </h2>
        </div>
        <p className="text-xs text-[#625A50] font-mono tabular-nums">
          Calculated dynamically from {reviews.length} total{" "}
          {reviews.length === 1 ? "review" : "reviews"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Average Ratings Bar Chart by Meal */}
        <div className="lg:col-span-7 bg-white border border-[#E5DDD0] rounded-xl p-6 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#1B5E3F]" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#1D1915]">
                Average Rating by Meal Slot
              </h3>
            </div>
            <span className="text-xs text-[#625A50]">Scale: 0.0 to 5.0</span>
          </div>

          <div className="space-y-5">
            {mealSummaries.map((summary) => {
              const widthPct = Math.min(100, (summary.averageRating / 5) * 100);
              return (
                <div key={summary.meal} className="space-y-2">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <button
                      type="button"
                      onClick={() => onFilterByMeal(summary.meal)}
                      className="font-medium text-[#1D1915] hover:text-[#E05A16] transition-colors text-left cursor-pointer"
                    >
                      {summary.meal}
                    </button>
                    <div className="flex items-center gap-2 text-xs text-[#625A50] tabular-nums">
                      <span>{getRatingStatusText(summary.averageRating)}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {summary.reviewCount}{" "}
                        {summary.reviewCount === 1 ? "review" : "reviews"}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-sm text-[#1D1915]">
                        {summary.reviewCount > 0
                          ? summary.averageRating.toFixed(2)
                          : "—"}
                      </span>
                    </div>
                  </div>
                  <div
                    className="h-3.5 w-full bg-[#F3EDE1] rounded-md overflow-hidden"
                    role="progressbar"
                    aria-valuenow={summary.averageRating}
                    aria-valuemin={0}
                    aria-valuemax={5}
                    aria-label={`${summary.meal} average rating ${summary.averageRating.toFixed(2)} out of 5`}
                  >
                    <div
                      className={`h-full rounded-md transition-all duration-300 ${getBarColor(summary.averageRating)}`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Vertical Column Comparison Mini-Chart */}
          <div className="pt-4 border-t border-[#EFE9DD]">
            <p className="text-xs font-medium text-[#625A50] mb-3">
              Relative Meal Comparison
            </p>
            <div className="grid grid-cols-4 gap-3 items-end h-28 pt-2">
              {mealSummaries.map((summary) => {
                const heightPct =
                  summary.averageRating > 0
                    ? Math.max(12, Math.round((summary.averageRating / 5) * 100))
                    : 6;
                return (
                  <button
                    key={summary.meal}
                    type="button"
                    onClick={() => onFilterByMeal(summary.meal)}
                    className="group flex flex-col items-center justify-end h-full gap-1.5 cursor-pointer"
                    title={`Filter reviews for ${summary.meal}`}
                  >
                    <span className="text-xs font-mono font-semibold text-[#1D1915] tabular-nums">
                      {summary.reviewCount > 0
                        ? summary.averageRating.toFixed(1)
                        : "—"}
                    </span>
                    <div className="w-full max-w-[56px] flex-1 bg-[#F3EDE1] rounded-md flex items-end overflow-hidden">
                      <div
                        className={`w-full rounded-md transition-all duration-300 group-hover:opacity-85 ${getBarColor(summary.averageRating)}`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-[#625A50] group-hover:text-[#1D1915] truncate max-w-full">
                      {summary.meal === "Evening Snacks"
                        ? "Snacks"
                        : summary.meal}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Star Distribution + Most/Least Liked Meal */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white border border-[#E5DDD0] rounded-xl p-6 space-y-4">
            <h3 className="text-base font-semibold text-[#1D1915]">
              Star Rating Distribution
            </h3>
            <div className="space-y-3">
              {distribution.map((row) => (
                <div
                  key={row.stars}
                  className="grid grid-cols-[54px_1fr_76px] items-center gap-3 text-xs"
                >
                  <span className="font-mono font-medium text-[#1D1915] tabular-nums">
                    {row.stars} {row.stars === 1 ? "Star" : "Stars"}
                  </span>
                  <div className="h-2.5 bg-[#F3EDE1] rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-[#E05A16] rounded-sm transition-all duration-300"
                      style={{ width: `${row.percentage}%` }}
                    />
                  </div>
                  <span className="text-right font-mono text-[#625A50] tabular-nums">
                    {row.count} ({row.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 flex-1">
            <div className="bg-white border border-[#E5DDD0] rounded-xl p-5 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#1B5E3F]">
                    <Award className="w-4 h-4" aria-hidden="true" />
                    <span>Most Liked Meal</span>
                  </div>
                  <p className="text-lg font-bold text-[#1D1915]">
                    {mostLiked ? mostLiked.meal : "No ratings yet"}
                  </p>
                </div>
                {mostLiked && (
                  <div className="text-right">
                    <span className="font-mono text-xl font-bold text-[#1B5E3F] tabular-nums">
                      {mostLiked.averageRating.toFixed(2)}
                    </span>
                    <span className="block text-[11px] text-[#625A50] font-mono tabular-nums">
                      / 5.00
                    </span>
                  </div>
                )}
              </div>
              {mostLiked && (
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFE9DD] text-xs text-[#625A50]">
                  <StarRating value={mostLiked.averageRating} size="sm" />
                  <button
                    type="button"
                    onClick={() => onFilterByMeal(mostLiked.meal)}
                    className="font-medium text-[#1B5E3F] hover:underline cursor-pointer"
                  >
                    View {mostLiked.reviewCount} reviews
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white border border-[#E5DDD0] rounded-xl p-5 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                    <TrendingDown className="w-4 h-4" aria-hidden="true" />
                    <span>Least Liked Meal</span>
                  </div>
                  <p className="text-lg font-bold text-[#1D1915]">
                    {leastLiked ? leastLiked.meal : "No ratings yet"}
                  </p>
                </div>
                {leastLiked && (
                  <div className="text-right">
                    <span className="font-mono text-xl font-bold text-[#E05A16] tabular-nums">
                      {leastLiked.averageRating.toFixed(2)}
                    </span>
                    <span className="block text-[11px] text-[#625A50] font-mono tabular-nums">
                      / 5.00
                    </span>
                  </div>
                )}
              </div>
              {leastLiked && (
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFE9DD] text-xs text-[#625A50]">
                  <StarRating value={leastLiked.averageRating} size="sm" />
                  <button
                    type="button"
                    onClick={() => onFilterByMeal(leastLiked.meal)}
                    className="font-medium text-[#E05A16] hover:underline cursor-pointer"
                  >
                    Inspect {leastLiked.reviewCount} reviews
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
