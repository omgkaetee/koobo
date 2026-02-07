"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Bell,
  User,
  Settings,
  LogOut,
  HelpCircle,
  Sparkles,
  MapPin,
  Users,
  Calendar,
  CheckCircle2,
  Instagram,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

// TikTok icon
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

type Notification = {
  id: string;
  type: "ai" | "creator" | "trip" | "reminder";
  title: string;
  message: string;
  time: string;
  read: boolean;
  creator?: {
    platform: "instagram" | "tiktok";
    username: string;
    avatar: string;
  };
  actionUrl?: string;
};

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "creator",
    title: "New recommendation",
    message: "@foodieexplorer posted about a hidden gem in Brooklyn",
    time: "5 min ago",
    read: false,
    creator: {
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
    message: "Your NYC weekend trip has been optimized with 3 new suggestions",
    time: "1 hour ago",
    read: false,
    actionUrl: "/history",
  },
  {
    id: "3",
    type: "reminder",
    title: "Reservation tomorrow",
    message: "Please Don't Tell - 8:00 PM reservation",
    time: "2 hours ago",
    read: false,
    actionUrl: "/history",
  },
  {
    id: "4",
    type: "creator",
    title: "Trending spot",
    message: "@wanderlust.mike featured a new cocktail bar",
    time: "Yesterday",
    read: true,
    creator: {
      platform: "tiktok",
      username: "@wanderlust.mike",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "5",
    type: "trip",
    title: "Trip starting soon",
    message: "Your Tokyo trip starts in 3 days",
    time: "Yesterday",
    read: true,
    actionUrl: "/history",
  },
];

const typeConfig = {
  ai: { icon: Sparkles, color: "text-primary", bg: "bg-primary/10" },
  creator: { icon: Users, color: "text-pink-500", bg: "bg-pink-500/10" },
  trip: { icon: MapPin, color: "text-blue-500", bg: "bg-blue-500/10" },
  reminder: { icon: Calendar, color: "text-amber-500", bg: "bg-amber-500/10" },
};

export function TopNavbar() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex flex-col" />

      <div className="flex items-center gap-4">
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                  {unreadCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between border-b border-border p-3">
              <h3 className="font-semibold text-foreground">Notifications</h3>
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs h-7"
                  onClick={markAllAsRead}
                >
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Mark all read
                </Button>
              )}
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-muted-foreground">
                  <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No notifications</p>
                </div>
              ) : (
                notifications.map((notification) => {
                  const config = typeConfig[notification.type];
                  return (
                    <div
                      key={notification.id}
                      className={cn(
                        "relative flex gap-3 p-3 border-b border-border last:border-0 hover:bg-secondary/50 transition-colors",
                        !notification.read && "bg-primary/5"
                      )}
                    >
                      {/* Icon or avatar */}
                      {notification.creator ? (
                        <div className="relative shrink-0">
                          <Image
                            src={notification.creator.avatar || "/placeholder.svg"}
                            alt={notification.creator.username}
                            width={36}
                            height={36}
                            className="rounded-full bg-secondary"
                          />
                          <div
                            className={cn(
                              "absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full",
                              notification.creator.platform === "instagram"
                                ? "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400"
                                : "bg-black"
                            )}
                          >
                            {notification.creator.platform === "instagram" ? (
                              <Instagram className="h-2.5 w-2.5 text-white" />
                            ) : (
                              <TikTokIcon className="h-2.5 w-2.5 text-white" />
                            )}
                          </div>
                        </div>
                      ) : (
                        <div
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                            config.bg
                          )}
                        >
                          <config.icon className={cn("h-4 w-4", config.color)} />
                        </div>
                      )}

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        {notification.actionUrl ? (
                          <Link
                            href={notification.actionUrl}
                            onClick={() => {
                              markAsRead(notification.id);
                              setIsOpen(false);
                            }}
                            className="block"
                          >
                            <p className="text-sm font-medium text-foreground">
                              {notification.title}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                              {notification.message}
                            </p>
                            <p className="text-[10px] text-muted-foreground mt-1">
                              {notification.time}
                            </p>
                          </Link>
                        ) : (
                          <>
                            <p className="text-sm font-medium text-foreground">
                              {notification.title}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                              {notification.message}
                            </p>
                            <p className="text-[10px] text-muted-foreground mt-1">
                              {notification.time}
                            </p>
                          </>
                        )}
                      </div>

                      {/* Unread indicator and remove button */}
                      <div className="flex flex-col items-end gap-1">
                        {!notification.read && (
                          <span className="flex h-2 w-2 rounded-full bg-primary" />
                        )}
                        <button
                          type="button"
                          onClick={() => removeNotification(notification.id)}
                          className="p-1 rounded hover:bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3 text-muted-foreground" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
            {notifications.length > 0 && (
              <div className="border-t border-border p-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-xs"
                  asChild
                >
                  <Link href="/notifications" onClick={() => setIsOpen(false)}>
                    View all notifications
                  </Link>
                </Button>
              </div>
            )}
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-3 rounded-lg p-1 transition-colors hover:bg-secondary"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary">
                <User className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="hidden flex-col items-start sm:flex">
                <span className="text-sm font-medium">Alex Rivera</span>
                <span className="text-xs text-muted-foreground">Explorer</span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span>Alex Rivera</span>
                <span className="text-xs font-normal text-muted-foreground">
                  alex@example.com
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings" className="cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <HelpCircle className="mr-2 h-4 w-4" />
              Help & Support
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
