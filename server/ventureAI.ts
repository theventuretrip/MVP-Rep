import OpenAI from "openai";
import type { ItineraryContent } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface ItineraryRequest {
  destination: string;
  duration: number;
  budget: number;
  interests?: string[];
}

export async function generateItinerary(
  request: ItineraryRequest
): Promise<{ title: string; content: ItineraryContent }> {
  const { destination, duration, budget, interests = [] } = request;

  const interestsText = interests.length > 0
    ? `The traveler is interested in: ${interests.join(", ")}.`
    : "";

  const prompt = `You are VentureAI, TheVentureTrip's expert travel planner. Create a detailed ${duration}-day itinerary for ${destination} with a budget of ₹${budget} (INR).

${interestsText}

Provide a comprehensive JSON response with the following structure:
{
  "title": "A catchy title for the itinerary",
  "days": [
    {
      "day": 1,
      "title": "Day title/theme",
      "activities": [
        {
          "time": "Morning/Afternoon/Evening",
          "activity": "Activity name",
          "description": "Detailed description",
          "estimatedCost": 500
        }
      ]
    }
  ],
  "recommendations": {
    "esimPlan": "Recommended eSIM plan for this destination",
    "tips": ["Tip 1", "Tip 2", "Tip 3"],
    "mustTry": ["Local food/experience 1", "Local food/experience 2"],
    "budgetBreakdown": {
      "accommodation": 15000,
      "food": 8000,
      "activities": 12000,
      "transport": 5000
    }
  }
}

Make sure:
1. Activities are realistic and properly timed throughout each day
2. Estimated costs add up to roughly the budget (allow some flexibility)
3. Include local tips, hidden gems, and authentic experiences
4. Budget breakdown should sum to approximately the total budget
5. Recommend a specific eSIM data plan (e.g., "5GB for 7 days")
6. Include morning, afternoon, and evening activities for each day
7. Provide estimated costs for major activities`;

  try {
    // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content:
            "You are VentureAI, an expert travel planner. Create detailed, realistic itineraries with accurate local insights. Always respond with valid JSON matching the requested structure.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 8192,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");

    // Validate and structure the response
    const itineraryContent: ItineraryContent = {
      days: result.days || [],
      recommendations: {
        esimPlan: result.recommendations?.esimPlan || "5GB for 7 days recommended",
        tips: result.recommendations?.tips || [],
        mustTry: result.recommendations?.mustTry || [],
        budgetBreakdown: result.recommendations?.budgetBreakdown || {
          accommodation: Math.floor(budget * 0.35),
          food: Math.floor(budget * 0.25),
          activities: Math.floor(budget * 0.30),
          transport: Math.floor(budget * 0.10),
        },
      },
    };

    return {
      title: result.title || `${duration}-Day ${destination} Adventure`,
      content: itineraryContent,
    };
  } catch (error: any) {
    console.error("Error generating itinerary:", error);
    throw new Error(`Failed to generate itinerary: ${error.message}`);
  }
}
