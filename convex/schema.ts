import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    avatar: v.optional(v.string()),
    preferences: v.optional(v.object({
      travelStyle: v.optional(v.string()),
      budgetRange: v.optional(v.string()),
      groupType: v.optional(v.string()),
      vibes: v.array(v.string()),
    })),
    onboardingCompleted: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_email", ["email"])
    .index("by_created_at", ["createdAt"]),

  trips: defineTable({
    userId: v.id("users"),
    title: v.string(),
    destination: v.string(),
    startDate: v.number(),
    endDate: v.number(),
    status: v.string(), // "planning", "active", "completed", "cancelled"
    budget: v.optional(v.number()),
    groupType: v.optional(v.string()),
    vibes: v.array(v.string()),
    itinerary: v.array(v.object({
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
    })),
    collaborators: v.array(v.id("users")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_status", ["status"])
    .index("by_dates", ["startDate", "endDate"]),

  savedPlaces: defineTable({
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
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_place", ["placeId"]),
});