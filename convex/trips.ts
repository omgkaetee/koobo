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
    itinerary: v.optional(v.array(v.object({
      day: v.number(),
      activities: v.array(v.object({
        title: v.string(),
        description: v.optional(v.string()),
        location: v.object({
          name: v.string(),
          address: v.optional(v.string()),
          coordinates: v.optional(v.object({
            lat: v.number(),
            lng: v.number(),
          })),
        }),
        startTime: v.optional(v.number()),
        endTime: v.optional(v.number()),
        cost: v.optional(v.number()),
      })),
    }))),
  },
  handler: async (ctx, args) => {
    const { itinerary, ...tripData } = args;
    
    const tripId = await ctx.db.insert("trips", {
      ...tripData,
      status: "planning",
      itinerary: itinerary || [],
      collaborators: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return tripId;
  },
});

export const getTripsByUser = query({
  args: {
    userId: v.optional(v.id("users")),
  },
  handler: async (ctx, args) => {
    const userId = args.userId;
    
    if (!userId) {
      // Return all trips if no userId provided (for demo/development)
      const trips = await ctx.db.query("trips").collect();
      return trips;
    }
    
    const trips = await ctx.db
      .query("trips")
      .withIndex("by_user", (q) => q.eq("userId", userId))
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