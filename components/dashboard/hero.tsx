import { Sparkles } from "lucide-react";

export function DashboardHero() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-card border border-border p-8 md:p-12">
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-10">
        <Sparkles className="h-64 w-64 text-primary" />
      </div>
      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary mb-4">
          <Sparkles className="h-3.5 w-3.5" />
          <span>AI-Powered Discovery</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
          Plan authentic experiences powered by real people, not ads
        </h1>
        <p className="mt-4 text-lg text-muted-foreground text-pretty">
          Discover hidden gems, local favorites, and unique activities curated
          from blogs, social media, and trusted sources around the world.
        </p>
      </div>
    </div>
  );
}
