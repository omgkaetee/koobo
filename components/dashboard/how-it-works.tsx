import { Youtube, Globe, MessageCircle, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const sources = [
  {
    icon: Globe,
    title: "Travel Blogs",
    description: "Authentic reviews from experienced travelers",
  },
  {
    icon: Youtube,
    title: "YouTube",
    description: "Visual guides and local vlogs",
  },
  {
    icon: MessageCircle,
    title: "Social Media",
    description: "Real-time recommendations from locals",
  },
  {
    icon: FileText,
    title: "Articles",
    description: "In-depth guides and hidden gems",
  },
];

export function HowItWorks() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-lg">How It Works</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-6">
          Our AI gathers recommendations from public sources to find the most
          authentic, non-sponsored experiences.
        </p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {sources.map((source) => (
            <div
              key={source.title}
              className="flex flex-col items-center rounded-xl bg-secondary/50 p-4 text-center transition-colors hover:bg-secondary"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-3">
                <source.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">
                {source.title}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                {source.description}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
