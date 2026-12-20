import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  RefreshCw,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { MEAL_TYPES } from "../data/messMenu";
import type {
  AnalysisApiResponse,
  MealType,
  StudentReview,
} from "../types/mess";
import { formatShortDate } from "../utils/analytics";

interface AiAnalysisSectionProps {
  reviews: StudentReview[];
}

export function AiAnalysisSection({ reviews }: AiAnalysisSectionProps) {
  const [scope, setScope] = useState<"All" | MealType>("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisApiResponse | null>(null);

  const filteredForAnalysis =
    scope === "All" ? reviews : reviews.filter((r) => r.meal === scope);

  const handleAnalyze = async () => {
    if (filteredForAnalysis.length === 0) {
      setError(`No reviews available for ${scope} to analyze yet.`);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/analyze-reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mealFilter: scope,
          reviews: filteredForAnalysis.map((r) => ({
            studentName: r.studentName,
            day: r.day,
            meal: r.meal,
            rating: r.rating,
            comment: r.comment,
            date: formatShortDate(r.createdAt),
          })),
        }),
      });

      const payload = (await response.json()) as
        | AnalysisApiResponse
        | { error?: string };

      if (!response.ok) {
        const errMsg =
          "error" in payload && payload.error
            ? payload.error
            : "Failed to analyze reviews.";
        throw new Error(errMsg);
      }

      setResult(payload as AnalysisApiResponse);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to analyze reviews right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="ai-analysis"
      aria-labelledby="ai-analysis-heading"
      className="bg-white border border-[#E5DDD0] rounded-xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#EFE9DD]">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#1B5E3F]">
            Mess Committee Intelligence
          </p>
          <h2
            id="ai-analysis-heading"
            className="text-2xl font-bold tracking-tight text-[#1D1915]"
          >
            AI Review Analysis & Management Insights
          </h2>
          <p className="text-sm text-[#625A50]">
            Summarize student sentiment, highlight recurring praise or issues, and generate actionable mess improvement steps.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div
            className="inline-flex items-center p-1 bg-[#F3EDE1] rounded-lg"
            role="group"
            aria-label="Filter reviews for AI analysis"
          >
            <button
              type="button"
              onClick={() => setScope("All")}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                scope === "All"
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
                onClick={() => setScope(meal)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  scope === meal
                    ? "bg-white text-[#1D1915]"
                    : "text-[#625A50] hover:text-[#1D1915]"
                }`}
              >
                {meal === "Evening Snacks" ? "Snacks" : meal}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1B5E3F] text-white text-sm font-semibold hover:bg-[#154B32] disabled:opacity-60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3F] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw
              className={`w-4 h-4 shrink-0 ${loading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>
              {loading
                ? "Analyzing Reviews..."
                : result
                  ? "Re-Analyze Feedback"
                  : "Analyze Reviews with AI"}
            </span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] rounded-lg p-4 text-sm"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={handleAnalyze}
            className="px-3 py-1.5 rounded-md bg-white border border-[#FCA5A5] text-xs font-medium text-[#991B1B] hover:bg-[#FEE2E2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Try Again
          </button>
        </div>
      )}

      {loading && (
        <div className="space-y-4 animate-pulse" aria-live="polite">
          <div className="h-20 bg-[#F3EDE1] rounded-lg" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-36 bg-[#F3EDE1] rounded-lg" />
            <div className="h-36 bg-[#F3EDE1] rounded-lg" />
          </div>
          <div className="h-32 bg-[#F3EDE1] rounded-lg" />
        </div>
      )}

      {!loading && !result && !error && (
        <div className="bg-[#FAF6EE] border border-[#E5DDD0] rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#1D1915]">
              Ready to synthesize {filteredForAnalysis.length} student{" "}
              {filteredForAnalysis.length === 1 ? "review" : "reviews"} ({scope === "All" ? "All Meals" : scope})
            </p>
            <p className="text-sm text-[#625A50]">
              Click “Analyze Reviews with AI” to extract positive highlights, pain points, and prioritized mess management recommendations.
            </p>
          </div>
          <span className="text-xs font-mono text-[#625A50] tabular-nums whitespace-nowrap">
            {filteredForAnalysis.length} reviews queued
          </span>
        </div>
      )}

      {!loading && result && (
        <div className="space-y-6">
          {/* Summary Banner */}
          <div className="bg-[#FAF6EE] border border-[#E5DDD0] rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#625A50]">
                <span className="font-semibold text-[#1B5E3F]">
                  Food Quality Summary
                </span>
                <span aria-hidden="true">·</span>
                <span>Scope: {result.scope}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {result.analyzedCount} reviews analyzed
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#1D1915] leading-relaxed">
                {result.analysis.overallSummary}
              </p>
            </div>

            <div className="md:w-48 shrink-0 pt-3 md:pt-0 md:pl-5 border-t md:border-t-0 md:border-l border-[#E5DDD0]">
              <span className="block text-xs text-[#625A50]">
                Positive Sentiment
              </span>
              <span className="font-mono text-3xl font-bold text-[#1B5E3F] tabular-nums">
                {Math.round(result.analysis.sentimentScore)}%
              </span>
              <div className="mt-2 h-2 w-full bg-[#E5DDD0] rounded-sm overflow-hidden">
                <div
                  className="h-full bg-[#1B5E3F]"
                  style={{
                    width: `${Math.min(100, Math.max(0, result.analysis.sentimentScore))}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Positive & Negative Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-[#E5DDD0] rounded-lg p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1B5E3F]">
                <ThumbsUp className="w-4 h-4" aria-hidden="true" />
                <h3>What Students Liked</h3>
              </div>
              <ul className="space-y-3">
                {result.analysis.positiveFeedback.map((item, idx) => (
                  <li
                    key={`${item.meal}-${idx}`}
                    className="text-sm text-[#1D1915] flex items-start gap-2.5"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#1B5E3F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="text-xs font-semibold text-[#1B5E3F] block">
                        {item.meal}
                      </span>
                      <span className="text-[#2E2923]">{item.point}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#E5DDD0] rounded-lg p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#B91C1C]">
                <ThumbsDown className="w-4 h-4" aria-hidden="true" />
                <h3>Recurring Complaints</h3>
              </div>
              <ul className="space-y-3">
                {result.analysis.negativeFeedback.map((item, idx) => (
                  <li
                    key={`${item.meal}-${idx}`}
                    className="text-sm text-[#1D1915] flex items-start gap-2.5"
                  >
                    <AlertCircle
                      className="w-4 h-4 text-[#E05A16] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="text-xs font-semibold text-[#E05A16] block">
                        {item.meal}
                      </span>
                      <span className="text-[#2E2923]">{item.point}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actionable Suggestions for Mess Management */}
          <div className="border border-[#E5DDD0] rounded-lg p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1D1915]">
              <ClipboardList className="w-4 h-4 text-[#E05A16]" aria-hidden="true" />
              <h3>Suggested Improvements for Mess Management</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.analysis.managementSuggestions.map((suggestion, idx) => (
                <div
                  key={`${suggestion.title}-${idx}`}
                  className="bg-[#FAF6EE] rounded-lg p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#1D1915]">
                      {idx + 1}. {suggestion.title}
                    </h4>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                        suggestion.priority === "High"
                          ? "text-[#B91C1C]"
                          : suggestion.priority === "Medium"
                            ? "text-[#E05A16]"
                            : "text-[#1B5E3F]"
                      }`}
                    >
                      {suggestion.priority} Priority
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#625A50] leading-relaxed">
                    {suggestion.action}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
