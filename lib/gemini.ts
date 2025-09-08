import { GoogleGenerativeAI } from "@google/generative-ai";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export const sendToGemini = async (structuredData: any, user_id: string) => {
    console.log("Structured data ready for Gemini:", structuredData);

    // Extract age from structured data
    const age = structuredData?.age || "Not provided";
    const height = structuredData?.height || "Not provided";
    const weight = structuredData?.weight || "Not provided";
    const injuries = structuredData?.injuries || "None";
    const workout_days = structuredData?.workout_days || "Not specified";
    const fitness_goal = structuredData?.fitness_goal || "General fitness";
    const fitness_level = structuredData?.fitness_level || "Not specified";
    // const height = "180cm";
    // const weight = "70kg";
    // const injuries = "None";
    // const workout_days = "3";
    // const fitness_goal = "Focus on chest muscle gain";
    // const fitness_level = "Intermediate";

    // Example workout plan
    /**
    {
  _id: "j572p8dk9qa1sfx0c0qax6kgrn7q6hv4",
  isActive: false,
  name: "Focus on chest muscle gain Plan - 08/09/2025",
  userId: "user_320lRtSLN739Ao8xUifQgFXKr7H",
  workoutPlan: {
    exercises: [
      {
        day: "Monday",
        routines: [
          {
            name: "Barbell Bench Press",
            reps: 10,
            sets: 4,
          },
          {
            name: "Incline Dumbbell Press",
            reps: 12,
            sets: 3,
          },
          { name: "Dumbbell Flyes", reps: 15, sets: 3 },
          {
            name: "Cable Crossover (Mid-Pulley)",
            reps: 15,
            sets: 3,
          },
          { name: "Triceps Pushdown", reps: 12, sets: 3 },
          {
            name: "Overhead Dumbbell Extension",
            reps: 12,
            sets: 3,
          },
        ],
      },
      {
        day: "Wednesday",
        routines: [
          { name: "Lat Pulldown", reps: 10, sets: 4 },
          { name: "Barbell Rows", reps: 10, sets: 3 },
          { name: "Seated Cable Rows", reps: 12, sets: 3 },
          {
            name: "Dumbbell Bicep Curls",
            reps: 12,
            sets: 3,
          },
          { name: "Hammer Curls", reps: 12, sets: 3 },
          { name: "Plank", reps: 1, sets: 3 },
        ],
      },
      {
        day: "Friday",
        routines: [
          {
            name: "Dumbbell Bench Press",
            reps: 12,
            sets: 3,
          },
          {
            name: "Machine Chest Press",
            reps: 15,
            sets: 3,
          },
          {
            name: "Overhead Dumbbell Press",
            reps: 10,
            sets: 3,
          },
          { name: "Lateral Raises", reps: 15, sets: 3 },
          { name: "Barbell Squats", reps: 10, sets: 4 },
          { name: "Leg Press", reps: 12, sets: 3 },
          { name: "Calf Raises", reps: 15, sets: 3 },
        ],
      },
    ],
    schedule: ["Monday", "Wednesday", "Friday"],
  },
  _creationTime: 1757318720616.5786,
}
     */

    // Debugging
    console.log("User Fitness Parameters:", {
        age,
        height,
        weight,
        injuries,
        workout_days,
        fitness_goal,
        fitness_level
    });

    const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        generationConfig: {
          temperature: 0.4,
          topP: 0.9,
          responseMimeType: "application/json",
        },
      });

    const workoutPrompt = `You are an experienced fitness coach creating a personalized workout plan based on:
        Age: ${age}
        Height: ${height}
        Weight: ${weight}
        Injuries or limitations: ${injuries}
        Available days for workout: ${workout_days}
        Fitness goal: ${fitness_goal}
        Fitness level: ${fitness_level}
        
        As a professional coach:
        - Consider muscle group splits to avoid overtraining the same muscles on consecutive days
        - Design exercises that match the fitness level and account for any injuries
        - Structure the workouts to specifically target the user's fitness goal
        
        CRITICAL SCHEMA INSTRUCTIONS:
        - Your output MUST contain ONLY the fields specified below, NO ADDITIONAL FIELDS
        - "sets" and "reps" MUST ALWAYS be NUMBERS, never strings
        - For example: "sets": 3, "reps": 10
        - Do NOT use text like "reps": "As many as possible" or "reps": "To failure"
        - Instead use specific numbers like "reps": 12 or "reps": 15
        - For cardio, use "sets": 1, "reps": 1 or another appropriate number
        - NEVER include strings for numerical fields
        - NEVER add extra fields not shown in the example below
        
        Return a JSON object with this EXACT structure:
        {
        "schedule": ["Monday", "Wednesday", "Friday"],
        "exercises": [
            {
            "day": "Monday",
            "routines": [
                {
                "name": "Exercise Name",
                "sets": 3,
                "reps": 10
                }
            ]
            }
        ]
        }
        
        DO NOT add any fields that are not in this example. Your response must be a valid JSON object with no additional text.`;

    const workoutPlanRaw = await model.generateContent(workoutPrompt);
    const workoutPlanText = workoutPlanRaw.response.text();

    // Validate output
    function validateWorkoutPlan(plan: any) {
        const validatedPlan = {
            schedule: plan.schedule,
            exercises: plan.exercises.map((exercise: any) => ({
                day: exercise.day,
                routines: exercise.routines.map((routine: any) => ({
                    name: routine.name,
                    sets: typeof routine.sets === "number" ? routine.sets : parseInt(routine.sets) || 3,
                    reps: typeof routine.reps === "number" ? routine.reps : parseInt(routine.reps) || 10,
                })),
            })),
        };
        return validatedPlan;
    }

  const workoutPlan = validateWorkoutPlan(JSON.parse(workoutPlanText));

    console.log("====Generated workout plan====");
    console.log(workoutPlan);

    // Use ConvexHttpClient instead of useMutation (which only works in React components)
    const planId = await convex.mutation(api.plans.createPlan, {
        userId: user_id,
        name: `${fitness_goal} Plan - ${new Date().toLocaleDateString()}`,
        workoutPlan
    });

    return planId;
};
