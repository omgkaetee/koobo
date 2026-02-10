import { PlanFormData } from "@/components/plan/plan-wizard";

export type ItineraryActivity = {
  title: string;
  description?: string;
  location: {
    name: string;
    address?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  startTime?: number;
  endTime?: number;
  cost?: number;
};

export type ItineraryDay = {
  day: number;
  activities: ItineraryActivity[];
};

/**
 * Transforms PlanFormData into a trip title
 */
export function generateTripTitle(formData: PlanFormData): string {
  const location = formData.location || "Trip";
  const duration = formData.duration === "half-day" ? "Half-Day" : 
                   formData.duration === "full-day" ? "Full-Day" : 
                   formData.duration === "weekend" ? "Weekend" : "Adventure";
  return `${location} ${duration}`;
}

/**
 * Parses duration string into number of days
 */
export function parseDuration(duration: string): number {
  switch (duration) {
    case "half-day":
      return 1;
    case "full-day":
      return 1;
    case "weekend":
      return 2;
    case "extended-weekend":
      return 3;
    case "week":
      return 7;
    default:
      return 1;
  }
}

/**
 * Converts date string (YYYY-MM-DD) to timestamp
 */
export function dateToTimestamp(dateStr: string): number {
  return new Date(dateStr).getTime();
}

/**
 * Generates mock itinerary data based on form inputs
 * This can be replaced with real AI generation later
 */
export function generateMockItinerary(formData: PlanFormData): ItineraryDay[] {
  const numDays = parseDuration(formData.duration);
  const location = formData.location || "Destination";
  
  const itinerary: ItineraryDay[] = [];
  
  for (let day = 1; day <= numDays; day++) {
    const activities: ItineraryActivity[] = [];
    
    // Morning activity
    activities.push({
      title: `${location} Morning Exploration`,
      description: "Start your day with a leisurely exploration of the area",
      location: {
        name: `${location} Downtown`,
        address: "Main Street",
      },
      startTime: new Date().setHours(9, 0, 0, 0),
      endTime: new Date().setHours(12, 0, 0, 0),
    });
    
    // Lunch
    activities.push({
      title: "Local Lunch Spot",
      description: "Enjoy authentic local cuisine",
      location: {
        name: "Recommended Restaurant",
        address: "Near downtown",
      },
      startTime: new Date().setHours(12, 30, 0, 0),
      endTime: new Date().setHours(14, 0, 0, 0),
      cost: 25,
    });
    
    // Afternoon activity
    activities.push({
      title: `${location} Highlights`,
      description: "Discover must-see attractions and hidden gems",
      location: {
        name: `${location} Attractions`,
        address: "Various locations",
      },
      startTime: new Date().setHours(14, 30, 0, 0),
      endTime: new Date().setHours(17, 30, 0, 0),
    });
    
    // Dinner (if full day or longer)
    if (formData.duration !== "half-day") {
      activities.push({
        title: "Dinner Experience",
        description: "End your day with a memorable dining experience",
        location: {
          name: "Local Favorite",
          address: "Downtown area",
        },
        startTime: new Date().setHours(19, 0, 0, 0),
        endTime: new Date().setHours(21, 0, 0, 0),
        cost: 40,
      });
    }
    
    itinerary.push({
      day,
      activities,
    });
  }
  
  return itinerary;
}

/**
 * Formats budget number to display string
 */
export function formatBudget(budget: number): string {
  const labels = ["$", "$$", "$$$", "$$$$"];
  return labels[budget - 1] || "$$";
}

/**
 * Calculates trip duration in days from start and end dates
 */
export function calculateDurationDays(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays + 1);
}

/**
 * Formats date for display
 */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Formats timestamp to date string
 */
export function formatTimestamp(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}