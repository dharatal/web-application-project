import { useEffect, useState } from "react";
import { CheckCircle2, Coffee, Cookie, Send, Soup, Utensils } from "lucide-react";
import { DAYS_OF_WEEK, MEAL_TYPES, WEEKLY_MESS_MENU } from "../data/messMenu";
import type { DayOfWeek, MealType, StudentReview } from "../types/mess";
import { StarRating } from "./StarRating";

interface ReviewFormSectionProps {
  selectedDay: DayOfWeek;
  selectedMeal: MealType;
  onSelectDay: (day: DayOfWeek) => void;
  onSelectMeal: (meal: MealType) => void;
  onSubmitReview: (review: Omit<StudentReview, "id" | "createdAt">) => void;
}

const MEAL_ICONS: Record<MealType, typeof Coffee> = {
  Breakfast: Coffee,
  Lunch: Utensils,
  "Evening Snacks": Cookie,
  Dinner: Soup,
};

export function ReviewFormSection({
  selectedDay,
  selectedMeal,
  onSelectDay,
  onSelectMeal,
  onSubmitReview,
}: ReviewFormSectionProps) {
  const [studentName, setStudentName] = useState("");
  const [hostelBlock, setHostelBlock] = useState("Block A");
  const [rating, setRating] = useState<number>(4);
  const [comment, setComment] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!successMsg) return;
    const timer = window.setTimeout(() => setSuccessMsg(null), 5000);
    return () => window.clearTimeout(timer);
  }, [successMsg]);

  const menuPreview = WEEKLY_MESS_MENU[selectedDay][selectedMeal];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (rating < 1 || rating > 5) {
      setErrorMsg("Please select a star rating from 1 to 5.");
      return;
    }

    const trimmedComment = comment.trim();
    if (trimmedComment.length < 6) {
      setErrorMsg("Please write a brief review (at least 6 characters) so mess staff have helpful feedback.");
      return;
    }

    onSubmitReview({
      studentName: studentName.trim() || "Hostel Resident",
      hostelBlock: hostelBlock.trim() || "Hostel",
      day: selectedDay,
      meal: selectedMeal,
      rating,
      comment: trimmedComment,
      isUserSubmitted: true,
    });

    setComment("");
    setSuccessMsg(`Saved your ${rating}/5 rating for ${selectedDay} ${selectedMeal}.`);
  };

  return (
    <section
      id="review-form"
      aria-labelledby="review-form-heading"
      className="bg-white border border-[#E5DDD0] rounded-xl p-6 sm:p-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
        <div className="lg:w-5/12 space-y-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#1B5E3F]">
              Student Feedback Desk
            </p>
            <h2
              id="review-form-heading"
              className="text-2xl font-bold tracking-tight text-[#1D1915]"
            >
              Rate a Meal & Share Feedback
            </h2>
            <p className="text-sm text-[#625A50] leading-relaxed">
              Your rating updates daily meal averages immediately and helps the mess committee improve taste, hygiene, and serving temperature.
            </p>
          </div>

          <div className="bg-[#FAF6EE] border border-[#E5DDD0] rounded-lg p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs text-[#625A50]">
              <span className="font-semibold text-[#1D1915]">
                {selectedDay} · {selectedMeal}
              </span>
              <span className="font-mono tabular-nums">{menuPreview.timings}</span>
            </div>
            <p className="text-xs text-[#625A50] leading-relaxed">
              Menu items: {menuPreview.items.join(", ")}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:w-7/12 space-y-5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-medium text-[#1D1915] mb-1.5"
              >
                Student Name
              </label>
              <input
                id="student-name"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Aarav Mehta (optional)"
                maxLength={50}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE] border border-[#DDD4C5] rounded-lg text-[#1D1915] placeholder:text-[#8E8477] focus:outline-none focus:border-[#E05A16] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="hostel-block"
                className="block text-sm font-medium text-[#1D1915] mb-1.5"
              >
                Hostel Block
              </label>
              <select
                id="hostel-block"
                value={hostelBlock}
                onChange={(e) => setHostelBlock(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE] border border-[#DDD4C5] rounded-lg text-[#1D1915] focus:outline-none focus:border-[#E05A16] focus:bg-white transition-colors"
              >
                <option value="Block A">Block A</option>
                <option value="Block B">Block B</option>
                <option value="Block C">Block C</option>
                <option value="Block D">Block D</option>
                <option value="PG Hostel">PG Hostel</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
            <div>
              <label
                htmlFor="review-day"
                className="block text-sm font-medium text-[#1D1915] mb-1.5"
              >
                Day of Week
              </label>
              <select
                id="review-day"
                value={selectedDay}
                onChange={(e) => onSelectDay(e.target.value as DayOfWeek)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE] border border-[#DDD4C5] rounded-lg text-[#1D1915] focus:outline-none focus:border-[#E05A16] focus:bg-white transition-colors"
              >
                {DAYS_OF_WEEK.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <span className="block text-sm font-medium text-[#1D1915] mb-1.5">
                Select Meal
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {MEAL_TYPES.map((meal) => {
                  const Icon = MEAL_ICONS[meal];
                  const isActive = selectedMeal === meal;
                  return (
                    <button
                      key={meal}
                      type="button"
                      onClick={() => onSelectMeal(meal)}
                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? "bg-[#1B5E3F] text-white border-[#1B5E3F]"
                          : "bg-[#FAF6EE] text-[#1D1915] border-[#DDD4C5] hover:border-[#1B5E3F]/50"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        {meal === "Evening Snacks" ? "Snacks" : meal}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-[#1D1915] mb-1.5">
              Your Rating (1 to 5 Stars)
            </span>
            <StarRating
              value={rating}
              onChange={setRating}
              size="lg"
              interactive
              label="Meal Star Rating"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="review-comment"
                className="block text-sm font-medium text-[#1D1915]"
              >
                Written Feedback
              </label>
              <span className="text-xs text-[#625A50] font-mono tabular-nums">
                {comment.length} / 500
              </span>
            </div>
            <textarea
              id="review-comment"
              rows={3}
              maxLength={500}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={`How was ${selectedDay}'s ${selectedMeal.toLowerCase()}? Mention taste, temperature, portion size, or hygiene...`}
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE] border border-[#DDD4C5] rounded-lg text-[#1D1915] placeholder:text-[#8E8477] focus:outline-none focus:border-[#E05A16] focus:bg-white transition-colors resize-y"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-sm text-[#B91C1C] font-medium">
              {errorMsg}
            </p>
          )}

          {successMsg && (
            <div
              role="status"
              className="flex items-center gap-2 text-sm text-[#1B5E3F] font-medium bg-[#1B5E3F]/10 border border-[#1B5E3F]/20 rounded-lg px-3.5 py-2.5"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{successMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-[#625A50]">
              Saved automatically in your browser so ratings persist on refresh.
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#E05A16] text-white text-sm font-semibold hover:bg-[#C84E11] active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A16] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Submit Review</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
