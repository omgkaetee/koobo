import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function QuickStart() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-lg">Quick Start</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Ready to discover your next adventure? Start planning your perfect
          itinerary in minutes.
        </p>
        <Link href="/plan">
          <Button className="w-full gap-2" size="lg">
            <Compass className="h-4 w-4" />
            Start Planning
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
