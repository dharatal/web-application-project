import { useState } from "react";
import { Coffee, Cookie, MessageSquarePlus, Soup, Star, Utensils } from "lucide-react";
import type { DayOfWeek, MealScheduleItem, MealType } from "../types/mess";

interface MealCardProps {
  item: MealScheduleItem;
  day: DayOfWeek;
  averageRating: number;
  reviewCount: number;
  isCurrentMeal: boolean;
  onRateMeal: (day: DayOfWeek, meal: MealType) => void;
  onFilterReviewsByMeal: (meal: MealType) => void;
}

function getMealIcon(meal: MealType) {
  switch (meal) {
    case "Breakfast":
      return Coffee;
    case "Lunch":
      return Utensils;
    case "Evening Snacks":
      return Cookie;
    case "Dinner":
      return Soup;
  }
}

export function MealCard({
  item,
  day,
  averageRating,
  reviewCount,
  isCurrentMeal,
  onRateMeal,
  onFilterReviewsByMeal,
}: MealCardProps) {
  const [imageError, setImageError] = useState(false);
  const Icon = getMealIcon(item.meal);

  return (
    <article className="bg-white border border-[#E5DDD0] rounded-xl overflow-hidden flex flex-col transition-colors duration-150 hover:border-[#CFC4B2]">
      <div className="relative aspect-[4/3] w-full bg-[#F3EDE1] overflow-hidden">
        {!imageError ? (
          <img
            src={item.imagePath}
            alt={`${day} ${item.meal} Indian hostel mess platter`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F3EDE1] to-[#EAE1D0] text-[#625A50] p-4">
            <Icon className="w-8 h-8 text-[#1B5E3F]" strokeWidth={1.6} />
            <span className="text-sm font-medium">{item.meal}</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1D1915]/75 via-[#1D1915]/30 to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
          <div className="flex items-center gap-2 min-w-0">
            <Icon className="w-4 h-4 shrink-0 text-[#FDE6D4]" strokeWidth={2} aria-hidden="true" />
            <span className="font-semibold text-base tracking-tight truncate">
              {item.meal}
            </span>
          </div>
          {isCurrentMeal && (
            <span className="text-xs font-medium text-[#FDE6D4] whitespace-nowrap shrink-0">
              Serving Window
            </span>
          )}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-[#625A50]">
            <span className="font-mono tabular-nums">{item.timings}</span>
            <button
              type="button"
              onClick={() => onFilterReviewsByMeal(item.meal)}
              className="inline-flex items-center gap-1 font-medium text-[#1D1915] hover:text-[#E05A16] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={`View student reviews for ${item.meal}`}
            >
              <Star className="w-3.5 h-3.5 fill-[#E05A16] text-[#E05A16]" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                {reviewCount > 0 ? averageRating.toFixed(1) : "—"}
              </span>
              <span className="text-[#625A50]">·</span>
              <span className="text-[#625A50] underline decoration-[#D6CEC2] underline-offset-2">
                {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
              </span>
            </button>
          </div>

          <ul className="space-y-1.5 text-sm text-[#2E2923] leading-snug">
            {item.items.map((dish) => (
              <li key={dish} className="flex items-start gap-2">
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1B5E3F] shrink-0"
                  aria-hidden="true"
                />
                <span>{dish}</span>
              </li>
            ))}
          </ul>

          {item.specialNote && (
            <p className="text-xs text-[#1B5E3F] font-medium pt-1">
              Note: {item.specialNote}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-[#EFE9DD] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onRateMeal(day, item.meal)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#E05A16] text-white text-sm font-medium hover:bg-[#C84E11] active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A16] whitespace-nowrap cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Rate {item.meal}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
