import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createTrip = mutation({
  args: {
    userId: v.id("users"),
    title: v.string(),
    destination: v.string(),
    startDate: v.number(),
    endDate: v.number(),
    budget: v.optional(v.number()),
    groupType: v.optional(v.string()),
    vibes: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const tripId = await ctx.db.insert("trips", {
      ...args,
      status: "planning",
      itinerary: [],
      collaborators: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return tripId;
  },
});

export const getTripsByUser = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const trips = await ctx.db
      .query("trips")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    return trips;
  },
});

export const getTripById = query({
  args: {
    tripId: v.id("trips"),
  },
  handler: async (ctx, args) => {
    const trip = await ctx.db.get(args.tripId);
    return trip;
  },
});

export const updateTrip = mutation({
  args: {
    tripId: v.id("trips"),
    title: v.optional(v.string()),
    destination: v.optional(v.string()),
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
    budget: v.optional(v.number()),
    groupType: v.optional(v.string()),
    vibes: v.optional(v.array(v.string())),
    status: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { tripId, ...updates } = args;
    
    await ctx.db.patch(tripId, {
      ...updates,
      updatedAt: Date.now(),
    });

    return tripId;
  },
});

export const deleteTrip = mutation({
  args: {
    tripId: v.id("trips"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.tripId);
    return args.tripId;
  },
});