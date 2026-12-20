import { useMemo, useState } from "react";
import { RotateCcw, Search, Trash2 } from "lucide-react";
import { DAYS_OF_WEEK, MEAL_TYPES } from "../data/messMenu";
import type { DayOfWeek, MealType, StudentReview } from "../types/mess";
import { formatShortDate } from "../utils/analytics";
import { StarRating } from "./StarRating";

interface ReviewsFeedSectionProps {
  reviews: StudentReview[];
  mealFilter: "All" | MealType;
  onMealFilterChange: (meal: "All" | MealType) => void;
  onDeleteReview: (id: string) => void;
  onResetSampleReviews: () => void;
  onJumpToForm: () => void;
}

type SortOption = "newest" | "highest" | "lowest";

export function ReviewsFeedSection({
  reviews,
  mealFilter,
  onMealFilterChange,
  onDeleteReview,
  onResetSampleReviews,
  onJumpToForm,
}: ReviewsFeedSectionProps) {
  const [dayFilter, setDayFilter] = useState<"All" | DayOfWeek>("All");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredReviews = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return reviews
      .filter((r) => (mealFilter === "All" ? true : r.meal === mealFilter))
      .filter((r) => (dayFilter === "All" ? true : r.day === dayFilter))
      .filter((r) => {
        if (!query) return true;
        return (
          r.comment.toLowerCase().includes(query) ||
          r.studentName.toLowerCase().includes(query) ||
          r.meal.toLowerCase().includes(query) ||
          r.day.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => {
        if (sortBy === "highest") return b.rating - a.rating;
        if (sortBy === "lowest") return a.rating - b.rating;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [reviews, mealFilter, dayFilter, sortBy, searchQuery]);

  const clearAllFilters = () => {
    onMealFilterChange("All");
    setDayFilter("All");
    setSearchQuery("");
    setSortBy("newest");
  };

  return (
    <section
      id="student-reviews"
      aria-labelledby="reviews-heading"
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#1B5E3F]">
            Hostel Dining Log
          </p>
          <h2
            id="reviews-heading"
            className="text-2xl font-bold tracking-tight text-[#1D1915]"
          >
            Student Reviews & Plate Ratings
          </h2>
        </div>

        <button
          type="button"
          onClick={onResetSampleReviews}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#625A50] hover:text-[#1D1915] transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Restore Sample Reviews</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-[#E5DDD0] rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EDE1] rounded-lg"
          role="group"
          aria-label="Filter student reviews by meal"
        >
          <button
            type="button"
            onClick={() => onMealFilterChange("All")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              mealFilter === "All"
                ? "bg-white text-[#1D1915]"
                : "text-[#625A50] hover:text-[#1D1915]"
            }`}
          >
            All Meals
          </button>
          {MEAL_TYPES.map((meal) => (
            <button
              key={meal}
              type="button"
              onClick={() => onMealFilterChange(meal)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mealFilter === meal
                  ? "bg-white text-[#1D1915]"
                  : "text-[#625A50] hover:text-[#1D1915]"
              }`}
            >
              {meal === "Evening Snacks" ? "Snacks" : meal}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-56">
            <Search
              className="w-4 h-4 text-[#8E8477] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes or comments..."
              aria-label="Search student reviews"
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF6EE] border border-[#DDD4C5] rounded-lg text-[#1D1915] placeholder:text-[#8E8477] focus:outline-none focus:border-[#E05A16] focus:bg-white"
            />
          </div>

          <select
            value={dayFilter}
            onChange={(e) => setDayFilter(e.target.value as "All" | DayOfWeek)}
            aria-label="Filter by day of week"
            className="px-3 py-2 text-xs bg-[#FAF6EE] border border-[#DDD4C5] rounded-lg text-[#1D1915] focus:outline-none focus:border-[#E05A16]"
          >
            <option value="All">All Days</option>
            {DAYS_OF_WEEK.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort reviews"
            className="px-3 py-2 text-xs bg-[#FAF6EE] border border-[#DDD4C5] rounded-lg text-[#1D1915] focus:outline-none focus:border-[#E05A16]"
          >
            <option value="newest">Newest First</option>
            <option value="highest">Highest Rated</option>
            <option value="lowest">Lowest Rated</option>
          </select>
        </div>
      </div>

      {/* Reviews Grid */}
      {filteredReviews.length === 0 ? (
        <div className="bg-white border border-[#E5DDD0] rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-semibold text-[#1D1915]">
            No matching student reviews found
          </p>
          <p className="text-sm text-[#625A50]">
            Try clearing your active filters or submit the first review for this meal.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={clearAllFilters}
              className="px-4 py-2 rounded-lg border border-[#DDD4C5] text-xs font-medium text-[#1D1915] hover:bg-[#FAF6EE] cursor-pointer"
            >
              Clear Filters
            </button>
            <button
              type="button"
              onClick={onJumpToForm}
              className="px-4 py-2 rounded-lg bg-[#E05A16] text-xs font-medium text-white hover:bg-[#C84E11] cursor-pointer"
            >
              Write a Review
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="bg-white border border-[#E5DDD0] rounded-xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#1D1915] truncate">
                      {review.studentName}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#625A50] mt-0.5">
                      <span>{review.hostelBlock || "Hostel"}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#1B5E3F]">
                        {review.meal}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{review.day}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {formatShortDate(review.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <StarRating value={review.rating} size="sm" />
                    <span className="text-xs font-mono font-semibold text-[#1D1915] tabular-nums">
                      {review.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#2E2923] leading-relaxed">
                  {review.comment}
                </p>
              </div>

              <div className="pt-2 border-t border-[#F3EDE1] flex items-center justify-between text-xs text-[#625A50]">
                <span>
                  {review.isUserSubmitted ? "Submitted by you" : "Student review"}
                </span>
                <button
                  type="button"
                  onClick={() => onDeleteReview(review.id)}
                  aria-label={`Delete review by ${review.studentName}`}
                  className="inline-flex items-center gap-1 text-[#625A50] hover:text-[#B91C1C] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Remove</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
