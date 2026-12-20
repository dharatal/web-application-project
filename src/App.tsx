import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Menu,
  Star,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { AiAnalysisSection } from "./components/AiAnalysisSection";
import { AnalyticsSection } from "./components/AnalyticsSection";
import { MealCard } from "./components/MealCard";
import { ReviewFormSection } from "./components/ReviewFormSection";
import { ReviewsFeedSection } from "./components/ReviewsFeedSection";
import { StarRating } from "./components/StarRating";
import {
  DAYS_OF_WEEK,
  MEAL_TYPES,
  WEEKLY_MESS_MENU,
} from "./data/messMenu";
import type { DayOfWeek, MealType, StudentReview } from "./types/mess";
import {
  computeMealAverages,
  computeOverallAverage,
  formatFullDate,
  getActiveMealForClock,
  getMostAndLeastLikedMeals,
  getTodayDayOfWeek,
  loadReviewsFromStorage,
  resetReviewsStorage,
  saveReviewsToStorage,
} from "./utils/analytics";

export default function App() {
  const todayDay = useMemo(() => getTodayDayOfWeek(), []);
  const todayFormatted = useMemo(() => formatFullDate(), []);
  const currentMealWindow = useMemo(() => getActiveMealForClock(), []);

  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(todayDay);
  const [formDay, setFormDay] = useState<DayOfWeek>(todayDay);
  const [formMeal, setFormMeal] = useState<MealType>(currentMealWindow);
  const [reviews, setReviews] = useState<StudentReview[]>(() =>
    loadReviewsFromStorage()
  );
  const [reviewMealFilter, setReviewMealFilter] = useState<"All" | MealType>(
    "All"
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    saveReviewsToStorage(reviews);
  }, [reviews]);

  const overallAverage = useMemo(
    () => computeOverallAverage(reviews),
    [reviews]
  );
  const mealSummaries = useMemo(() => computeMealAverages(reviews), [reviews]);
  const { mostLiked, leastLiked } = useMemo(
    () => getMostAndLeastLikedMeals(mealSummaries),
    [mealSummaries]
  );

  const dayMenu = WEEKLY_MESS_MENU[selectedDay];

  const handleCycleDay = (direction: -1 | 1) => {
    const idx = DAYS_OF_WEEK.indexOf(selectedDay);
    const nextIdx = (idx + direction + DAYS_OF_WEEK.length) % DAYS_OF_WEEK.length;
    setSelectedDay(DAYS_OF_WEEK[nextIdx]);
  };

  const scrollToSection = (id: string) => {
    setMobileNavOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleRateMealFromCard = (day: DayOfWeek, meal: MealType) => {
    setFormDay(day);
    setFormMeal(meal);
    scrollToSection("review-form");
  };

  const handleFilterReviewsByMeal = (meal: MealType) => {
    setReviewMealFilter(meal);
    scrollToSection("student-reviews");
  };

  const handleAddReview = (
    newReview: Omit<StudentReview, "id" | "createdAt">
  ) => {
    const created: StudentReview = {
      ...newReview,
      id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [created, ...prev]);
  };

  const handleDeleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const handleResetReviews = () => {
    const restored = resetReviewsStorage();
    setReviews(restored);
    setReviewMealFilter("All");
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1D1915] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FAF6EE]/95 backdrop-blur-sm border-b border-[#E5DDD0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#dashboard"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("dashboard");
            }}
            className="text-base sm:text-lg font-bold tracking-tight text-[#1D1915] whitespace-nowrap shrink-0"
          >
            Hostel Mess Menu Reviewer
          </a>

          {/* Zone 2: 4 clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#625A50]"
          >
            <a
              href="#dashboard"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("dashboard");
              }}
              className="hover:text-[#1D1915] hover:underline underline-offset-4 decoration-[#E05A16] transition-colors whitespace-nowrap shrink-0"
            >
              Dashboard
            </a>
            <a
              href="#weekly-menu"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("weekly-menu");
              }}
              className="hover:text-[#1D1915] hover:underline underline-offset-4 decoration-[#E05A16] transition-colors whitespace-nowrap shrink-0"
            >
              Weekly Menu
            </a>
            <a
              href="#analytics"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("analytics");
              }}
              className="hover:text-[#1D1915] hover:underline underline-offset-4 decoration-[#E05A16] transition-colors whitespace-nowrap shrink-0"
            >
              Analytics
            </a>
            <a
              href="#student-reviews"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("student-reviews");
              }}
              className="hover:text-[#1D1915] hover:underline underline-offset-4 decoration-[#E05A16] transition-colors whitespace-nowrap shrink-0"
            >
              Student Reviews
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA button (+ mobile toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection("review-form")}
              className="px-4 py-2 rounded-lg bg-[#E05A16] text-white text-xs sm:text-sm font-semibold hover:bg-[#C84E11] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Rate a Meal
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileNavOpen}
              className="md:hidden p-2 rounded-lg border border-[#DDD4C5] text-[#1D1915] hover:bg-white cursor-pointer"
            >
              {mobileNavOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#E5DDD0] bg-[#FAF6EE] px-4 py-3 flex flex-col gap-2 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => scrollToSection("dashboard")}
              className="text-left py-2 text-[#1D1915] hover:text-[#E05A16]"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("weekly-menu")}
              className="text-left py-2 text-[#1D1915] hover:text-[#E05A16]"
            >
              Weekly Menu
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("analytics")}
              className="text-left py-2 text-[#1D1915] hover:text-[#E05A16]"
            >
              Analytics
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("student-reviews")}
              className="text-left py-2 text-[#1D1915] hover:text-[#E05A16]"
            >
              Student Reviews
            </button>
          </nav>
        )}
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
        {/* 1. Home Dashboard Hero + KPI Strip */}
        <section id="dashboard" className="space-y-6">
          <div className="bg-white border border-[#E5DDD0] rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#1B5E3F]">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="font-mono">{todayFormatted}</span>
                <span aria-hidden="true">·</span>
                <span>Current Window: {currentMealWindow}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1D1915] [text-wrap:balance]">
                Welcome to the Hostel Mess Menu Reviewer
              </h1>
              <p className="text-sm sm:text-base text-[#625A50] leading-relaxed">
                Check today’s breakfast, lunch, evening snacks, and dinner spread. Rate your plate, read fellow hostelers’ feedback, and help mess management improve daily food quality.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedDay(todayDay);
                  scrollToSection("weekly-menu");
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B5E3F] text-white text-sm font-semibold hover:bg-[#154B32] transition-colors whitespace-nowrap cursor-pointer"
              >
                <UtensilsCrossed className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>View Today’s Menu</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("ai-analysis")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#DDD4C5] bg-[#FAF6EE] text-[#1D1915] text-sm font-semibold hover:bg-[#F3EDE1] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>AI Feedback Summary</span>
              </button>
            </div>
          </div>

          {/* 4-Column KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E5DDD0] rounded-xl p-5 space-y-2">
              <span className="text-xs font-medium text-[#625A50]">
                Average Food Rating
              </span>
              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl font-bold text-[#1D1915] tabular-nums">
                    {reviews.length > 0 ? overallAverage.toFixed(2) : "—"}
                  </span>
                  <span className="text-xs text-[#625A50] font-mono">/ 5.0</span>
                </div>
                <StarRating value={overallAverage} size="sm" />
              </div>
              <p className="text-xs text-[#625A50]">
                Across all four daily meal slots
              </p>
            </div>

            <div className="bg-white border border-[#E5DDD0] rounded-xl p-5 space-y-2">
              <span className="text-xs font-medium text-[#625A50]">
                Total Student Reviews
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-[#1D1915] tabular-nums">
                  {reviews.length}
                </span>
                <span className="text-xs text-[#1B5E3F] font-medium">
                  Saved locally
                </span>
              </div>
              <p className="text-xs text-[#625A50]">
                Updates dynamically as you submit
              </p>
            </div>

            <div className="bg-white border border-[#E5DDD0] rounded-xl p-5 space-y-2">
              <span className="text-xs font-medium text-[#625A50]">
                Most Liked Meal
              </span>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-lg font-bold text-[#1B5E3F] truncate">
                  {mostLiked ? mostLiked.meal : "—"}
                </span>
                <span className="font-mono text-sm font-semibold text-[#1D1915] tabular-nums inline-flex items-center gap-1">
                  <Star
                    className="w-3.5 h-3.5 fill-[#E05A16] text-[#E05A16]"
                    aria-hidden="true"
                  />
                  {mostLiked ? mostLiked.averageRating.toFixed(2) : "—"}
                </span>
              </div>
              <p className="text-xs text-[#625A50] tabular-nums">
                {mostLiked
                  ? `${mostLiked.reviewCount} student ratings`
                  : "No ratings yet"}
              </p>
            </div>

            <div className="bg-white border border-[#E5DDD0] rounded-xl p-5 space-y-2">
              <span className="text-xs font-medium text-[#625A50]">
                Needs Most Attention
              </span>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-lg font-bold text-[#E05A16] truncate">
                  {leastLiked ? leastLiked.meal : "—"}
                </span>
                <span className="font-mono text-sm font-semibold text-[#1D1915] tabular-nums inline-flex items-center gap-1">
                  <Star
                    className="w-3.5 h-3.5 fill-[#E05A16] text-[#E05A16]"
                    aria-hidden="true"
                  />
                  {leastLiked ? leastLiked.averageRating.toFixed(2) : "—"}
                </span>
              </div>
              <p className="text-xs text-[#625A50] tabular-nums">
                {leastLiked
                  ? `${leastLiked.reviewCount} student ratings`
                  : "No ratings yet"}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Weekly & Daily Mess Menu */}
        <section
          id="weekly-menu"
          aria-labelledby="weekly-menu-heading"
          className="space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#1B5E3F]">
                Daily Mess Schedule
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <h2
                  id="weekly-menu-heading"
                  className="text-2xl font-bold tracking-tight text-[#1D1915]"
                >
                  {selectedDay}’s Hostel Menu
                </h2>
                {selectedDay === todayDay && (
                  <span className="text-xs font-semibold text-[#E05A16]">
                    · Today
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCycleDay(-1)}
                aria-label="Previous day menu"
                className="p-2 rounded-lg bg-white border border-[#E5DDD0] text-[#1D1915] hover:border-[#E05A16] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EDE1] rounded-lg"
                role="tablist"
                aria-label="Select day of the week"
              >
                {DAYS_OF_WEEK.map((day) => {
                  const isActive = selectedDay === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedDay(day)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? "bg-[#E05A16] text-white"
                          : "text-[#625A50] hover:text-[#1D1915]"
                      }`}
                    >
                      {day.slice(0, 3)}
                      <span className="hidden xl:inline">{day.slice(3)}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleCycleDay(1)}
                aria-label="Next day menu"
                className="p-2 rounded-lg bg-white border border-[#E5DDD0] text-[#1D1915] hover:border-[#E05A16] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {selectedDay !== todayDay && (
                <button
                  type="button"
                  onClick={() => setSelectedDay(todayDay)}
                  className="px-3 py-2 rounded-lg bg-white border border-[#E5DDD0] text-xs font-medium text-[#1B5E3F] hover:border-[#1B5E3F] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Jump to Today
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {MEAL_TYPES.map((mealType) => {
              const mealStats = mealSummaries.find((m) => m.meal === mealType);
              return (
                <MealCard
                  key={`${selectedDay}-${mealType}`}
                  day={selectedDay}
                  item={dayMenu[mealType]}
                  averageRating={mealStats?.averageRating ?? 0}
                  reviewCount={mealStats?.reviewCount ?? 0}
                  isCurrentMeal={
                    selectedDay === todayDay && currentMealWindow === mealType
                  }
                  onRateMeal={handleRateMealFromCard}
                  onFilterReviewsByMeal={handleFilterReviewsByMeal}
                />
              );
            })}
          </div>
        </section>

        {/* 3. Food Rating & Review Submission */}
        <ReviewFormSection
          selectedDay={formDay}
          selectedMeal={formMeal}
          onSelectDay={setFormDay}
          onSelectMeal={setFormMeal}
          onSubmitReview={handleAddReview}
        />

        {/* 4. AI Review Analysis (Server-Side Gemini API) */}
        <AiAnalysisSection reviews={reviews} />

        {/* 5. Analytics & Charts */}
        <AnalyticsSection
          reviews={reviews}
          onFilterByMeal={handleFilterReviewsByMeal}
        />

        {/* 6. Student Reviews Feed */}
        <ReviewsFeedSection
          reviews={reviews}
          mealFilter={reviewMealFilter}
          onMealFilterChange={setReviewMealFilter}
          onDeleteReview={handleDeleteReview}
          onResetSampleReviews={handleResetReviews}
          onJumpToForm={() => scrollToSection("review-form")}
        />
      </main>

      <footer className="border-t border-[#E5DDD0] bg-white mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#625A50]">
          <span>Hostel Mess Menu Reviewer · Student Dining Feedback Portal</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("weekly-menu")}
              className="hover:text-[#1D1915] cursor-pointer"
            >
              Weekly Menu
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("review-form")}
              className="hover:text-[#1D1915] cursor-pointer"
            >
              Rate Meal
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("analytics")}
              className="hover:text-[#1D1915] cursor-pointer"
            >
              Analytics
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
