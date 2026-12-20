import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

interface IncomingReview {
  studentName: string;
  day: string;
  meal: string;
  rating: number;
  comment: string;
  date: string;
}

interface AnalysisFeedbackItem {
  meal: string;
  point: string;
}

interface ManagementSuggestion {
  title: string;
  action: string;
  priority: "High" | "Medium" | "Low";
}

interface ReviewAnalysisResult {
  overallSummary: string;
  sentimentScore: number;
  positiveFeedback: AnalysisFeedbackItem[];
  negativeFeedback: AnalysisFeedbackItem[];
  managementSuggestions: ManagementSuggestion[];
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function callGeminiWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const status =
        typeof err === "object" && err !== null && "status" in err
          ? Number((err as { status?: number }).status)
          : 0;
      const isRetryable = status === 429 || status === 503 || status === 500;
      if (!isRetryable || attempt === maxRetries) {
        throw err;
      }
      await sleep(750 * Math.pow(2, attempt));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post("/api/analyze-reviews", async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Gemini API key is not configured on the server. Please set GEMINI_API_KEY in Settings > Secrets.",
      });
      return;
    }

    const body = req.body as { reviews?: unknown; mealFilter?: unknown };
    if (!Array.isArray(body?.reviews) || body.reviews.length === 0) {
      res.status(400).json({
        error: "Please provide at least one student review to analyze.",
      });
      return;
    }

    const sanitizedReviews: IncomingReview[] = body.reviews
      .slice(0, 60)
      .filter((r): r is Record<string, unknown> => typeof r === "object" && r !== null)
      .map((r) => ({
        studentName: String(r.studentName ?? "Student").slice(0, 60),
        day: String(r.day ?? "Today").slice(0, 20),
        meal: String(r.meal ?? "Meal").slice(0, 30),
        rating: Math.min(5, Math.max(1, Number(r.rating) || 3)),
        comment: String(r.comment ?? "").trim().slice(0, 600),
        date: String(r.date ?? "").slice(0, 30),
      }))
      .filter((r) => r.comment.length > 0);

    if (sanitizedReviews.length === 0) {
      res.status(400).json({
        error: "No written review comments were found to analyze.",
      });
      return;
    }

    const mealFilter =
      typeof body.mealFilter === "string" && body.mealFilter !== "All"
        ? body.mealFilter
        : "All Meals";

    const reviewDigest = sanitizedReviews
      .map(
        (r, idx) =>
          `${idx + 1}. [${r.meal} | ${r.day} | Rating: ${r.rating}/5 | ${r.studentName}]: "${r.comment}"`
      )
      .join("\n");

    const prompt = [
      `Analyze the following ${sanitizedReviews.length} hostel student mess reviews (Scope: ${mealFilter}).`,
      `Identify key positive highlights, recurring negative complaints, compute an overall positive sentiment score (0-100), write a concise 2-3 sentence summary of food quality, and provide 3-4 practical, specific suggestions for the hostel mess management team.`,
      "",
      "Student Reviews:",
      reviewDigest,
    ].join("\n");

    const createInteractionRequest = (
      model: "gemini-4-hydrogen" | "gemini-3.5-flash-lite"
    ) =>
      ai.interactions.create({
        model,
        system_instruction:
          "You are a culinary operations and student dining analyst for an Indian university hostel mess. Be objective, practical, and specific to Indian hostel food service (batch cooking, roti softness, dal seasoning, hygiene, serving temperature, chai/snacks timing). Keep every bullet crisp and actionable.",
        input: prompt,
        store: false,
        ...(model === "gemini-4-hydrogen"
          ? { generation_config: { thinking_level: "low" as const } }
          : {}),
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              overallSummary: {
                type: "string",
                description:
                  "A concise 2-3 sentence executive summary of overall hostel food quality and student satisfaction.",
              },
              sentimentScore: {
                type: "number",
                description:
                  "Estimated positive student sentiment score from 0 to 100 based on ratings and review tone.",
              },
              positiveFeedback: {
                type: "array",
                description: "Up to 4 specific things students appreciated.",
                items: {
                  type: "object",
                  properties: {
                    meal: { type: "string" },
                    point: { type: "string" },
                  },
                  required: ["meal", "point"],
                },
              },
              negativeFeedback: {
                type: "array",
                description: "Up to 4 specific issues or complaints students raised.",
                items: {
                  type: "object",
                  properties: {
                    meal: { type: "string" },
                    point: { type: "string" },
                  },
                  required: ["meal", "point"],
                },
              },
              managementSuggestions: {
                type: "array",
                description:
                  "3 to 4 actionable recommendations for hostel mess management.",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    action: { type: "string" },
                    priority: { type: "string", enum: ["High", "Medium", "Low"] },
                  },
                  required: ["title", "action", "priority"],
                },
              },
            },
            required: [
              "overallSummary",
              "sentimentScore",
              "positiveFeedback",
              "negativeFeedback",
              "managementSuggestions",
            ],
          },
        },
      });

    try {
      let interaction;
      try {
        interaction = await createInteractionRequest("gemini-4-hydrogen");
      } catch (primaryErr: unknown) {
        const primaryStatus =
          typeof primaryErr === "object" &&
          primaryErr !== null &&
          "status" in primaryErr
            ? Number((primaryErr as { status?: number }).status)
            : 0;
        if (primaryStatus === 503 || primaryStatus === 429) {
          interaction = await callGeminiWithRetry(
            () => createInteractionRequest("gemini-3.5-flash-lite"),
            1
          );
        } else {
          throw primaryErr;
        }
      }

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: "Gemini returned an empty response. Please try again.",
        });
        return;
      }

      const parsed = JSON.parse(rawText) as ReviewAnalysisResult;
      res.json({
        analysis: parsed,
        analyzedCount: sanitizedReviews.length,
        scope: mealFilter,
        generatedAt: new Date().toISOString(),
      });
    } catch (err: unknown) {
      console.error("Gemini review analysis error:", err);
      const status =
        typeof err === "object" && err !== null && "status" in err
          ? Number((err as { status?: number }).status)
          : 500;
      const message =
        err instanceof Error ? err.message : "Failed to analyze reviews with Gemini.";

      if (status === 400 || status === 403 || message.includes("API_KEY")) {
        res.status(status === 403 ? 403 : 400).json({
          error:
            "The Gemini API key could not be authenticated. Please check GEMINI_API_KEY in Settings > Secrets.",
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          error: "Rate limit reached for Gemini API. Please wait a moment and try again.",
        });
        return;
      }
      if (status === 503) {
        res.status(503).json({
          error: "Gemini AI service is experiencing temporary high demand. Please try again in a few seconds.",
        });
        return;
      }

      res.status(500).json({
        error: "Unable to complete AI review analysis right now. Please try again.",
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Hostel Mess Menu Reviewer running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
