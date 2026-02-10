"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { StepWhereWhen } from "./steps/step-where-when";
import { StepGroupType } from "./steps/step-group-type";
import { StepCommute } from "./steps/step-commute";
import { StepVibes } from "./steps/step-vibes";
import { StepBudget } from "./steps/step-budget";
import { StepConsiderations } from "./steps/step-considerations";
import { StepReview } from "./steps/step-review";
import { StepGenerating } from "./steps/step-generating";
import { 
  generateTripTitle, 
  generateMockItinerary, 
  dateToTimestamp,
  ItineraryDay 
} from "@/lib/trip-utils";

export type PlanFormData = {
  location: string;
  startDate: string;
  endDate: string;
  duration: string;
  groupTypes: string[];
  commute: string;
  vibes: string[];
  budget: number;
  weatherFriendly: boolean;
  distanceTolerance: number;
  anchorActivity: string;
};

const steps = [
  { id: 1, title: "Where & When", description: "Set your destination and dates" },
  { id: 2, title: "Group Type", description: "Who are you traveling with?" },
  { id: 3, title: "Commute Method", description: "How do you plan to get around?" },
  { id: 4, title: "Vibe Preferences", description: "What experience are you seeking?" },
  { id: 5, title: "Budget", description: "Set your spending level" },
  { id: 6, title: "Considerations", description: "Any special requirements?" },
  { id: 7, title: "Review", description: "Confirm your preferences" },
];

export function PlanWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState(false);
  const [generatedItinerary, setGeneratedItinerary] = useState<ItineraryDay[] | null>(null);
  const [createdTripId, setCreatedTripId] = useState<string | null>(null);
  
  // Get current user from Convex
  const user = useQuery(api.users.getUser, { email: "demo@koobo.app" });
  const createTrip = useMutation(api.trips.createTrip);
  const createUser = useMutation(api.users.createUser);
  
  const [formData, setFormData] = useState<PlanFormData>({
    location: "",
    startDate: "",
    endDate: "",
    duration: "half-day",
    groupTypes: [],
    commute: "",
    vibes: [],
    budget: 2,
    weatherFriendly: false,
    distanceTolerance: 15,
    anchorActivity: "",
  });

  const progress = (currentStep / steps.length) * 100;

  const updateFormData = (updates: Partial<PlanFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenerationError(false);
  };

  const handleGenerationError = () => {
    setGenerationError(true);
  };

  const handleModifyTrip = () => {
    setGenerationError(false);
    setIsGenerating(false);
    setCurrentStep(1); // Go back to first step to modify
  };

  const handleGenerationComplete = async (itinerary?: ItineraryDay[]) => {
    try {
      // Generate itinerary if not provided
      const tripItinerary = itinerary || generatedItinerary || generateMockItinerary(formData);
      
      // Calculate dates
      const startTimestamp = formData.startDate 
        ? dateToTimestamp(formData.startDate)
        : Date.now();
      const endTimestamp = formData.endDate 
        ? dateToTimestamp(formData.endDate)
        : startTimestamp + (24 * 60 * 60 * 1000); // Default to 1 day later

      // Get or create a demo user
      let userId: string;
      
      if (user?._id) {
        userId = user._id;
      } else {
        // Create a demo user if none exists
        userId = await createUser({
          name: "Demo User",
          email: "demo@koobo.app",
        });
      }

      // Create the trip in the database
      const tripId = await createTrip({
        userId: userId as any,
        title: generateTripTitle(formData),
        destination: formData.location,
        startDate: startTimestamp,
        endDate: endTimestamp,
        budget: formData.budget,
        groupType: formData.groupTypes[0] || undefined,
        vibes: formData.vibes,
        itinerary: tripItinerary,
      });

      setCreatedTripId(tripId);
      
      // Redirect to the trip detail page
      router.push(`/trips/${tripId}`);
    } catch (error) {
      console.error("Failed to create trip:", error);
      setGenerationError(true);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepWhereWhen formData={formData} updateFormData={updateFormData} />;
      case 2:
        return <StepGroupType formData={formData} updateFormData={updateFormData} />;
      case 3:
        return <StepCommute formData={formData} updateFormData={updateFormData} />;
      case 4:
        return <StepVibes formData={formData} updateFormData={updateFormData} />;
      case 5:
        return <StepBudget formData={formData} updateFormData={updateFormData} />;
      case 6:
        return <StepConsiderations formData={formData} updateFormData={updateFormData} />;
      case 7:
        return <StepReview formData={formData} />;
      default:
        return null;
    }
  };

  // Show generating state
  if (isGenerating) {
    return (
      <Card className="border-border bg-card">
        <CardContent className="py-8">
          <StepGenerating
            location={formData.location}
            duration={formData.duration}
            vibes={formData.vibes}
            groupTypes={formData.groupTypes}
            budget={formData.budget}
            onComplete={handleGenerationComplete}
            onError={handleGenerationError}
            onModify={handleModifyTrip}
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-2">
          <CardTitle className="text-xl">Plan Your Trip</CardTitle>
          <span className="text-sm text-muted-foreground">
            Step {currentStep} of {steps.length}
          </span>
        </div>
        <Progress value={progress} className="h-1.5" />
        <div className="mt-4">
          <h3 className="font-semibold text-foreground">{steps[currentStep - 1].title}</h3>
          <p className="text-sm text-muted-foreground">{steps[currentStep - 1].description}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {renderStep()}

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <Button
            variant="ghost"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          {currentStep === steps.length ? (
            <Button onClick={handleGenerate} className="gap-2">
              <Sparkles className="h-4 w-4" />
              Generate Itinerary
            </Button>
          ) : (
            <Button onClick={nextStep} className="gap-2">
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
