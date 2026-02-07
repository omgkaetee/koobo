"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  List,
  Clock,
  ArrowLeft,
  Download,
  Share2,
  Copy,
  Check,
  FileText,
  Calendar as CalendarIcon,
  ImageIcon,
  Mail,
  MessageCircle,
  Twitter,
  Link2,
  Play,
  Eye,
  Map,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type Props = {
  location: string;
  view: "timeline" | "list";
  onViewChange: (view: "timeline" | "list") => void;
  mode: "view" | "active";
  onModeChange: (mode: "view" | "active") => void;
  showMap: boolean;
  onToggleMap: () => void;
};

const exportOptions = [
  {
    id: "pdf",
    label: "PDF Document",
    description: "Printable itinerary with all details",
    icon: FileText,
  },
  {
    id: "image",
    label: "Share Image",
    description: "Visual summary for social media",
    icon: ImageIcon,
  },
];

const shareOptions = [
  { id: "copy", label: "Copy Link", icon: Link2 },
  { id: "email", label: "Email", icon: Mail },
  { id: "message", label: "Message", icon: MessageCircle },
  { id: "twitter", label: "Twitter", icon: Twitter },
];

export function ItineraryHeader({
  location,
  view,
  onViewChange,
  mode,
  onModeChange,
  showMap,
  onToggleMap,
}: Props) {
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState<string | null>(null);
  const [addingToCalendar, setAddingToCalendar] = useState<string | null>(null);

  const shareUrl = `https://koobo.app/trip/abc123`; // Mock share URL

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = async (type: string) => {
    setExporting(type);
    // Simulate export delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setExporting(null);
    setIsExportOpen(false);
    // In a real app, trigger download here
  };

  const handleAddToCalendar = async (type: string) => {
    setAddingToCalendar(type);
    // Simulate calendar add delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setAddingToCalendar(null);
    setIsCalendarOpen(false);
    // In a real app, generate .ics file or open calendar URL
  };

  const handleShare = (type: string) => {
    if (type === "copy") {
      handleCopyLink();
      return;
    }
    // In a real app, open share dialogs
    const shareText = `Check out my ${location} itinerary on Koobo!`;
    const shareLinks: Record<string, string> = {
      email: `mailto:?subject=${encodeURIComponent(`My ${location} Itinerary`)}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      message: `sms:?body=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
    };
    if (shareLinks[type]) {
      window.open(shareLinks[type], "_blank");
    }
  };

  return (
    <>
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
        {/* Top Row: Back, Title, Actions */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-semibold text-foreground">Your Itinerary</h1>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span>{location}</span>
              </div>
            </div>
          </div>

          {/* Right side: Mode toggle + Map toggle + Export/Share */}
          <div className="flex items-center gap-2">
            {/* View/Active Mode Toggle */}
            <div className="hidden sm:flex items-center rounded-lg bg-secondary p-1">
              <button
                type="button"
                onClick={() => onModeChange("view")}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  mode === "view"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Eye className="h-3.5 w-3.5" />
                View
              </button>
              <button
                type="button"
                onClick={() => onModeChange("active")}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  mode === "active"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Play className="h-3.5 w-3.5" />
                Start Trip
              </button>
            </div>

            {/* Map Toggle - only in view mode */}
            {mode === "view" && (
              <Button
                variant="ghost"
                size="sm"
                className="h-8 gap-1.5 text-xs"
                onClick={onToggleMap}
              >
                {showMap ? (
                  <>
                    <List className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Hide Map</span>
                  </>
                ) : (
                  <>
                    <Map className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Show Map</span>
                  </>
                )}
              </Button>
            )}

            {/* Divider */}
            <div className="hidden sm:block h-6 w-px bg-border" />

            {/* Add to Calendar - Prominent Button */}
            <Dialog open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs bg-transparent">
                  <CalendarIcon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Add to Calendar</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                  <DialogTitle>Add to Calendar</DialogTitle>
                  <DialogDescription>
                    Choose your calendar app
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {[
                    { id: "google", label: "Google", color: "bg-blue-500" },
                    { id: "apple", label: "Apple", color: "bg-gray-800" },
                    { id: "outlook", label: "Outlook", color: "bg-sky-600" },
                  ].map((cal) => (
                    <button
                      key={cal.id}
                      type="button"
                      onClick={() => handleAddToCalendar(cal.id)}
                      disabled={addingToCalendar !== null}
                      className="flex flex-col items-center gap-2 p-4 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all disabled:opacity-50"
                    >
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", cal.color)}>
                        <CalendarIcon className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-xs font-medium">{cal.label}</span>
                      {addingToCalendar === cal.id && (
                        <div className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      )}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">
                  All events will be added to your calendar
                </p>
              </DialogContent>
            </Dialog>

            {/* Export Dialog */}
            <Dialog open={isExportOpen} onOpenChange={setIsExportOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Download className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Export Itinerary</DialogTitle>
                  <DialogDescription>
                    Choose how you'd like to export your {location} trip
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-2 pt-2">
                  {exportOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleExport(option.id)}
                      disabled={exporting !== null}
                      className="w-full flex items-center gap-4 p-4 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all text-left disabled:opacity-50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <option.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{option.label}</p>
                        <p className="text-xs text-muted-foreground">
                          {option.description}
                        </p>
                      </div>
                      {exporting === option.id && (
                        <div className="h-5 w-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      )}
                    </button>
                  ))}
                </div>
              </DialogContent>
            </Dialog>

            {/* Share Dialog */}
            <Dialog open={isShareOpen} onOpenChange={setIsShareOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Share2 className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Share Itinerary</DialogTitle>
                  <DialogDescription>
                    Share your {location} trip with friends and family
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  {/* Copy link input */}
                  <div className="flex gap-2">
                    <Input
                      value={shareUrl}
                      readOnly
                      className="flex-1 text-sm bg-secondary"
                    />
                    <Button
                      size="sm"
                      onClick={handleCopyLink}
                      className="gap-2 shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Share options */}
                  <div className="grid grid-cols-4 gap-2">
                    {shareOptions.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleShare(option.id)}
                        className="flex flex-col items-center gap-2 p-3 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                          <option.icon className="h-5 w-5 text-foreground" />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {option.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Privacy note */}
                  <p className="text-xs text-muted-foreground text-center">
                    Anyone with this link can view your itinerary
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Bottom Row: View Toggle (Timeline/List) - only in view mode */}
        {mode === "view" && (
          <div className="flex items-center gap-1 border-t border-border pt-3">
            <span className="text-xs text-muted-foreground mr-2">View:</span>
            <button
              type="button"
              onClick={() => onViewChange("timeline")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                view === "timeline"
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              <Clock className="h-3.5 w-3.5" />
              Timeline
            </button>
            <button
              type="button"
              onClick={() => onViewChange("list")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                view === "list"
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              <List className="h-3.5 w-3.5" />
              List
            </button>

            {/* Mobile Mode Toggle */}
            <div className="sm:hidden ml-auto flex items-center rounded-lg bg-secondary p-1">
              <button
                type="button"
                onClick={() => onModeChange("view")}
                className={cn(
                  "flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors",
                  mode === "view"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground"
                )}
              >
                <Eye className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => onModeChange("active")}
                className={cn(
                  "flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors",
                  (mode as "view" | "active") === "active"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground"
                )}
              >
                <Play className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
