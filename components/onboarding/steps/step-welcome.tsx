"use client";

import { useState } from "react";
import { Sparkles, MapPin, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { OnboardingData } from "../onboarding-wizard";

type Props = {
  data: OnboardingData;
  onUpdate: (updates: Partial<OnboardingData>) => void;
  onNext: () => void;
};

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Planning",
    description: "Smart itineraries tailored to your preferences",
  },
  {
    icon: Users,
    title: "Creator Recommendations",
    description: "Real tips from travel influencers you trust",
  },
  {
    icon: MapPin,
    title: "Authentic Experiences",
    description: "Skip the tourist traps, find hidden gems",
  },
];

export function StepWelcome({ data, onUpdate, onNext }: Props) {
  const [name, setName] = useState(data.name);

  const handleContinue = () => {
    onUpdate({ name });
    onNext();
  };

  return (
    <div className="space-y-8">
      {/* Logo and welcome */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <Sparkles className="h-6 w-6 text-primary-foreground" />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Welcome to Koobo
          </h1>
          <p className="text-muted-foreground mt-2">
            Plan authentic experiences powered by real people, not ads
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <feature.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Name input */}
      <div className="space-y-2">
        <Label htmlFor="name">What should we call you?</Label>
        <Input
          id="name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-12 text-base"
        />
      </div>

      {/* Continue button */}
      <Button
        size="lg"
        className="w-full gap-2"
        onClick={handleContinue}
        disabled={!name.trim()}
      >
        Get Started
        <ArrowRight className="h-4 w-4" />
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Takes about 2 minutes to set up
      </p>
    </div>
  );
}
