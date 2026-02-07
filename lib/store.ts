"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

// Types
export type Creator = {
  id: string;
  platform: "instagram" | "tiktok";
  username: string;
  displayName: string;
  avatar: string;
  followers: string;
  isFavorite: boolean;
  addedAt: string;
};

export type SavedSpot = {
  id: string;
  name: string;
  category: "food" | "drinks" | "sightseeing" | "event" | "shopping";
  location: string;
  description: string;
  rating: number;
  savedAt: string;
  fromCreator?: string;
  visited: boolean;
};

export type Trip = {
  id: string;
  name: string;
  location: string;
  startDate: string;
  endDate: string;
  status: "planning" | "upcoming" | "active" | "completed";
  activitiesCount: number;
  createdAt: string;
};

export type UserPreferences = {
  name: string;
  cuisines: string[];
  vibes: string[];
  budget: "budget" | "moderate" | "splurge" | null;
};

export type Notification = {
  id: string;
  type: "ai" | "creator" | "trip" | "reminder";
  title: string;
  message: string;
  time: string;
  read: boolean;
  creatorInfo?: {
    platform: "instagram" | "tiktok";
    username: string;
    avatar: string;
  };
  actionUrl?: string;
};

// Store interface
interface AppStore {
  // User
  isOnboarded: boolean;
  preferences: UserPreferences;
  setOnboarded: (value: boolean) => void;
  setPreferences: (prefs: Partial<UserPreferences>) => void;

  // Creators
  creators: Creator[];
  addCreator: (creator: Omit<Creator, "id" | "addedAt">) => void;
  removeCreator: (id: string) => void;
  toggleFavorite: (id: string) => void;

  // Saved Spots
  savedSpots: SavedSpot[];
  saveSpot: (spot: Omit<SavedSpot, "id" | "savedAt" | "visited">) => void;
  removeSpot: (id: string) => void;
  markVisited: (id: string) => void;

  // Trips
  trips: Trip[];
  addTrip: (trip: Omit<Trip, "id" | "createdAt">) => void;
  updateTrip: (id: string, updates: Partial<Trip>) => void;
  deleteTrip: (id: string) => void;

  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, "id">) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  removeNotification: (id: string) => void;

  // Recently Viewed
  recentlyViewed: { id: string; name: string; category: string; viewedAt: string }[];
  addRecentlyViewed: (item: { name: string; category: string }) => void;
}

// Generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 9);

// Initial mock data
const initialCreators: Creator[] = [
  {
    id: "1",
    platform: "instagram",
    username: "@foodieexplorer",
    displayName: "Sarah Chen",
    avatar: "/placeholder.svg?height=40&width=40",
    followers: "245K",
    isFavorite: true,
    addedAt: new Date().toISOString(),
  },
  {
    id: "2",
    platform: "tiktok",
    username: "@wanderlust.mike",
    displayName: "Mike Thompson",
    avatar: "/placeholder.svg?height=40&width=40",
    followers: "1.2M",
    isFavorite: false,
    addedAt: new Date().toISOString(),
  },
];

const initialTrips: Trip[] = [
  {
    id: "1",
    name: "NYC Weekend Adventure",
    location: "New York City",
    startDate: "2026-03-15",
    endDate: "2026-03-17",
    status: "upcoming",
    activitiesCount: 12,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Tokyo Food Tour",
    location: "Tokyo, Japan",
    startDate: "2026-04-20",
    endDate: "2026-04-25",
    status: "planning",
    activitiesCount: 8,
    createdAt: new Date().toISOString(),
  },
];

const initialSavedSpots: SavedSpot[] = [
  {
    id: "1",
    name: "Russ & Daughters Cafe",
    category: "food",
    location: "Lower East Side, NYC",
    description: "Classic NYC Jewish deli",
    rating: 4.8,
    savedAt: new Date().toISOString(),
    fromCreator: "@foodieexplorer",
    visited: false,
  },
  {
    id: "2",
    name: "Please Don't Tell",
    category: "drinks",
    location: "East Village, NYC",
    description: "Hidden speakeasy",
    rating: 4.7,
    savedAt: new Date().toISOString(),
    visited: true,
  },
];

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "creator",
    title: "New recommendation",
    message: "@foodieexplorer posted about a hidden gem in Brooklyn",
    time: "5 min ago",
    read: false,
    creatorInfo: {
      platform: "instagram",
      username: "@foodieexplorer",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    actionUrl: "/creators",
  },
  {
    id: "2",
    type: "ai",
    title: "Itinerary ready",
    message: "Your NYC weekend trip has been optimized",
    time: "1 hour ago",
    read: false,
    actionUrl: "/history",
  },
];

// Create store with persistence
export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      // User
      isOnboarded: false,
      preferences: {
        name: "",
        cuisines: [],
        vibes: [],
        budget: null,
      },
      setOnboarded: (value) => set({ isOnboarded: value }),
      setPreferences: (prefs) =>
        set((state) => ({
          preferences: { ...state.preferences, ...prefs },
        })),

      // Creators
      creators: initialCreators,
      addCreator: (creator) =>
        set((state) => ({
          creators: [
            ...state.creators,
            { ...creator, id: generateId(), addedAt: new Date().toISOString() },
          ],
        })),
      removeCreator: (id) =>
        set((state) => ({
          creators: state.creators.filter((c) => c.id !== id),
        })),
      toggleFavorite: (id) =>
        set((state) => ({
          creators: state.creators.map((c) =>
            c.id === id ? { ...c, isFavorite: !c.isFavorite } : c
          ),
        })),

      // Saved Spots
      savedSpots: initialSavedSpots,
      saveSpot: (spot) =>
        set((state) => ({
          savedSpots: [
            ...state.savedSpots,
            {
              ...spot,
              id: generateId(),
              savedAt: new Date().toISOString(),
              visited: false,
            },
          ],
        })),
      removeSpot: (id) =>
        set((state) => ({
          savedSpots: state.savedSpots.filter((s) => s.id !== id),
        })),
      markVisited: (id) =>
        set((state) => ({
          savedSpots: state.savedSpots.map((s) =>
            s.id === id ? { ...s, visited: true } : s
          ),
        })),

      // Trips
      trips: initialTrips,
      addTrip: (trip) =>
        set((state) => ({
          trips: [
            ...state.trips,
            { ...trip, id: generateId(), createdAt: new Date().toISOString() },
          ],
        })),
      updateTrip: (id, updates) =>
        set((state) => ({
          trips: state.trips.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),
      deleteTrip: (id) =>
        set((state) => ({
          trips: state.trips.filter((t) => t.id !== id),
        })),

      // Notifications
      notifications: initialNotifications,
      addNotification: (notification) =>
        set((state) => ({
          notifications: [{ ...notification, id: generateId() }, ...state.notifications],
        })),
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),
      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),
      removeNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),

      // Recently Viewed
      recentlyViewed: [],
      addRecentlyViewed: (item) =>
        set((state) => {
          const newItem = {
            ...item,
            id: generateId(),
            viewedAt: new Date().toISOString(),
          };
          // Keep only last 10 items
          const updated = [newItem, ...state.recentlyViewed].slice(0, 10);
          return { recentlyViewed: updated };
        }),
    }),
    {
      name: "koobo-storage",
      partialize: (state) => ({
        isOnboarded: state.isOnboarded,
        preferences: state.preferences,
        creators: state.creators,
        savedSpots: state.savedSpots,
        trips: state.trips,
        recentlyViewed: state.recentlyViewed,
        // Don't persist notifications - they refresh on load
      }),
    }
  )
);
