import { useState } from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  value: number;
  onChange?: (rating: number) => void;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  label?: string;
}

const SIZE_CLASSES = {
  sm: "w-3.5 h-3.5",
  md: "w-5 h-5",
  lg: "w-7 h-7",
};

const RATING_LABELS: Record<number, string> = {
  1: "Poor",
  2: "Below Average",
  3: "Average",
  4: "Good",
  5: "Excellent",
};

export function StarRating({
  value,
  onChange,
  size = "md",
  interactive = false,
  label = "Rating",
}: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const activeValue = hoverValue ?? value;

  if (!interactive) {
    return (
      <div
        className="inline-flex items-center gap-0.5"
        aria-label={`${label}: ${value.toFixed(1)} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.round(value);
          return (
            <Star
              key={star}
              className={`${SIZE_CLASSES[size]} ${
                filled
                  ? "fill-[#E05A16] text-[#E05A16]"
                  : "fill-transparent text-[#D6CEC2]"
              }`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div
        className="inline-flex items-center gap-1"
        role="radiogroup"
        aria-label={label}
        onMouseLeave={() => setHoverValue(null)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= activeValue;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`Rate ${star} out of 5 stars (${RATING_LABELS[star]})`}
              onMouseEnter={() => setHoverValue(star)}
              onClick={() => onChange?.(star)}
              className="p-1.5 rounded-lg transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A16] cursor-pointer"
            >
              <Star
                className={`${SIZE_CLASSES[size]} transition-colors duration-150 ${
                  isFilled
                    ? "fill-[#E05A16] text-[#E05A16]"
                    : "fill-transparent text-[#C7BEB0] hover:text-[#E05A16]/70"
                }`}
                strokeWidth={1.75}
              />
            </button>
          );
        })}
      </div>
      <span className="text-sm font-medium text-[#625A50] tabular-nums">
        {activeValue > 0
          ? `${activeValue} / 5 · ${RATING_LABELS[activeValue] ?? ""}`
          : "Select a star rating"}
      </span>
    </div>
  );
}
