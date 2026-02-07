import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const savePlace = mutation({
  args: {
    userId: v.id("users"),
    placeId: v.string(),
    name: v.string(),
    description: v.optional(v.string()),
    location: v.object({
      address: v.string(),
      coordinates: v.object({
        lat: v.number(),
        lng: v.number(),
      }),
    }),
    categories: v.array(v.string()),
    rating: v.optional(v.number()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existingPlace = await ctx.db
      .query("savedPlaces")
      .withIndex("by_place", (q) => q.eq("placeId", args.placeId))
      .first();

    if (existingPlace) {
      return existingPlace._id;
    }

    const placeId = await ctx.db.insert("savedPlaces", {
      ...args,
      createdAt: Date.now(),
    });

    return placeId;
  },
});

export const getSavedPlacesByUser = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const places = await ctx.db
      .query("savedPlaces")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    return places;
  },
});

export const removeSavedPlace = mutation({
  args: {
    placeId: v.id("savedPlaces"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.placeId);
    return args.placeId;
  },
});

export const updatePlaceNotes = mutation({
  args: {
    placeId: v.id("savedPlaces"),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.placeId, {
      notes: args.notes,
    });

    return args.placeId;
  },
});