"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowLeft, CheckCircle2, MapPin, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { OnboardingData } from "../onboarding-wizard";

type Props = {
  data: OnboardingData;
  onComplete: () => void;
  onBack: () => void;
};

export function StepComplete({ data, onComplete, onBack }: Props) {
  const summaryItems = [
    {
      icon: Heart,
      label: "Food preferences",
      value: data.preferences.cuisines.length > 0
        ? `${data.preferences.cuisines.length} cuisines selected`
        : "Not set",
    },
    {
      icon: Sparkles,
      label: "Preferred vibes",
      value: data.preferences.vibes.length > 0
        ? `${data.preferences.vibes.length} vibes selected`
        : "Not set",
    },
    {
      icon: MapPin,
      label: "Budget",
      value: data.preferences.budget
        ? data.preferences.budget === "budget"
          ? "Budget-friendly"
          : data.preferences.budget === "moderate"
          ? "Moderate"
          : "Splurge-worthy"
        : "Not set",
    },
    {
      icon: Users,
      label: "Following",
      value: data.creators.length > 0
        ? `${data.creators.length} creators`
        : "No creators yet",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Success animation */}
      <div className="flex flex-col items-center text-center space-y-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 0.1,
          }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10"
        >
          <CheckCircle2 className="h-10 w-10 text-primary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-foreground">
            You're all set, {data.name}!
          </h2>
          <p className="text-muted-foreground mt-2">
            Your personalized travel experience awaits
          </p>
        </motion.div>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-3"
      >
        <h3 className="text-sm font-medium text-muted-foreground text-center">
          Here's what we've set up for you
        </h3>
        <div className="space-y-2">
          {summaryItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="font-medium text-foreground">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="space-y-3 pt-4"
      >
        <Button size="lg" className="w-full gap-2" onClick={onComplete}>
          <Sparkles className="h-4 w-4" />
          Start Exploring
        </Button>
        <Button
          variant="ghost"
          size="lg"
          onClick={onBack}
          className="w-full gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Go back and edit
        </Button>
      </motion.div>
    </div>
  );
}
