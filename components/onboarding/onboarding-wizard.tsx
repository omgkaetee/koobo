"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { StepWelcome } from "./steps/step-welcome";
import { StepPreferences } from "./steps/step-preferences";
import { StepCreators } from "./steps/step-creators";
import { StepComplete } from "./steps/step-complete";

export type OnboardingData = {
  name: string;
  preferences: {
    cuisines: string[];
    vibes: string[];
    budget: "budget" | "moderate" | "splurge" | null;
  };
  creators: {
    platform: "instagram" | "tiktok";
    username: string;
  }[];
};

const steps = ["welcome", "preferences", "creators", "complete"] as const;
type Step = (typeof steps)[number];

export function OnboardingWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>("welcome");
  const [data, setData] = useState<OnboardingData>({
    name: "",
    preferences: {
      cuisines: [],
      vibes: [],
      budget: null,
    },
    creators: [],
  });

  const currentIndex = steps.indexOf(currentStep);
  const progress = ((currentIndex + 1) / steps.length) * 100;

  const goNext = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex]);
    }
  };

  const goBack = () => {
    const prevIndex = currentIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex]);
    }
  };

  const handleComplete = () => {
    // In a real app, save to database here
    localStorage.setItem("koobo_onboarded", "true");
    localStorage.setItem("koobo_user", JSON.stringify(data));
    router.push("/");
  };

  const updateData = (updates: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* Progress bar */}
      {currentStep !== "welcome" && (
        <div className="fixed top-0 left-0 right-0 z-50">
          <div className="h-1 bg-secondary">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-lg"
          >
            {currentStep === "welcome" && (
              <StepWelcome
                data={data}
                onUpdate={updateData}
                onNext={goNext}
              />
            )}
            {currentStep === "preferences" && (
              <StepPreferences
                data={data}
                onUpdate={updateData}
                onNext={goNext}
                onBack={goBack}
              />
            )}
            {currentStep === "creators" && (
              <StepCreators
                data={data}
                onUpdate={updateData}
                onNext={goNext}
                onBack={goBack}
              />
            )}
            {currentStep === "complete" && (
              <StepComplete
                data={data}
                onComplete={handleComplete}
                onBack={goBack}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
