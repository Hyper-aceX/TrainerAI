import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createPlan = mutation({
    args: {
        userId: v.string(),
        name: v.string(),
        workoutPlan: v.object({
            schedule: v.array(v.string()),
            exercises: v.array(
                v.object({
                    day: v.string(),
                    routines: v.array(
                        v.object({
                        name: v.string(),
                        sets: v.number(),
                        reps: v.number(),
                        })
                    ),
                })
            ),
        }),
    },
    handler: async(ctx, args) => {
        const activePlans = await ctx.db
        .query("plans")
        .withIndex("by_user_id", (q) => q.eq("userId", args.userId))
        .filter((q) => q.eq(q.field("isActive"), true))
        .collect();

        for (const plan of activePlans) {
            await ctx.db.patch(plan._id, { isActive: false });
        }

        const planId = await ctx.db.insert("plans", { ...args, isActive: true });

        return planId;
    }
})

export const getPlans = query({
    args: { userId: v.string() },
    handler: async(ctx, args) => {
        const plans = await ctx.db.query("plans")
        .withIndex("by_user_id", (q) => q.eq("userId", args.userId))
        .order("desc")
        .collect();

    return plans;
    }
})

// Debug query to see all plans in the database
export const getAllPlans = query({
    args: {},
    handler: async(ctx) => {
        const allPlans = await ctx.db.query("plans").collect();
        return allPlans.map(plan => ({
            id: plan._id,
            userId: plan.userId,
            name: plan.name,
            isActive: plan.isActive,
            createdAt: plan._creationTime
        }));
    }
})

// Utility to manually fix existing data - deactivate all but the newest plan for each user
export const fixActivePlans = mutation({
    args: { userId: v.string() },
    handler: async(ctx, args) => {
        const userPlans = await ctx.db
            .query("plans")
            .withIndex("by_user_id", (q) => q.eq("userId", args.userId))
            .order("desc") // Get newest first
            .collect();

        // Keep the first (newest) plan active, deactivate the rest
        for (let i = 1; i < userPlans.length; i++) {
            await ctx.db.patch(userPlans[i]._id, { isActive: false });
        }

        return `Fixed ${userPlans.length - 1} plans for user ${args.userId}`;
    }
})

// Set selected plan active and deactivate others
export const setActivePlan = mutation({
    args: { userId: v.string(), planId: v.id("plans") },
    handler: async (ctx, args) => {
        const { userId, planId } = args;
        // Deactivate all user's plans
        const plans = await ctx.db
            .query("plans")
            .withIndex("by_user_id", (q) => q.eq("userId", userId))
            .collect();
            for (const p of plans) {
                const active = p._id === planId;
                await ctx.db.patch(p._id, { isActive: active });
            }
        return planId;
    }
});

// Remove a plan (cannot remove if it's the only plan?) Keep simple per request.
export const removePlan = mutation({
    args: { planId: v.id("plans") },
    handler: async (ctx, args) => {
        const target = await ctx.db.get(args.planId);
        if (!target) return { removed: null, newActivePlanId: null };
        const userId = (target as any).userId as string;
        const wasActive = (target as any).isActive as boolean;
        await ctx.db.delete(args.planId);

        let newActivePlanId: any = null;
        if (wasActive) {
            // pick newest remaining plan (order desc by _creationTime)
            const remaining = await ctx.db
                .query("plans")
                .withIndex("by_user_id", (q) => q.eq("userId", userId))
                .order("desc")
                .collect();
            if (remaining.length > 0) {
                newActivePlanId = remaining[0]._id;
                await ctx.db.patch(newActivePlanId, { isActive: true });
                // ensure others inactive
                for (let i = 1; i < remaining.length; i++) {
                    if (remaining[i].isActive) await ctx.db.patch(remaining[i]._id, { isActive: false });
                }
            }
        }
        return { removed: args.planId, newActivePlanId };
    }
});
