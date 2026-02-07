"use client";

import { useState } from "react";
import {
  User,
  MapPin,
  RefreshCw,
  Shield,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SettingsContent() {
  const [locationAccess, setLocationAccess] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [refreshFrequency, setRefreshFrequency] = useState("daily");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Settings */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <User className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <Button variant="outline" size="sm">
                Change Avatar
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Display Name</Label>
              <Input
                id="name"
                defaultValue="Alex Rivera"
                className="bg-secondary border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                defaultValue="alex@example.com"
                className="bg-secondary border-border"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      {/* Location Settings */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Location
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Location Access</Label>
              <p className="text-sm text-muted-foreground">
                Allow the app to access your location for better recommendations
              </p>
            </div>
            <Switch
              checked={locationAccess}
              onCheckedChange={setLocationAccess}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="home">Home Location</Label>
            <Input
              id="home"
              placeholder="Set your home city..."
              defaultValue="New York, NY"
              className="bg-secondary border-border"
            />
          </div>
        </CardContent>
      </Card>

      {/* Data & Sync */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-primary" />
            Data & Sync
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Data Refresh Frequency</Label>
              <p className="text-sm text-muted-foreground">
                How often to fetch new recommendations
              </p>
            </div>
            <Select value={refreshFrequency} onValueChange={setRefreshFrequency}>
              <SelectTrigger className="w-[140px] bg-secondary border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="realtime">Real-time</SelectItem>
                <SelectItem value="hourly">Hourly</SelectItem>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Get notified about new recommendations
              </p>
            </div>
            <Switch checked={notifications} onCheckedChange={setNotifications} />
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Privacy & Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <button className="flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors hover:bg-secondary">
            <span className="text-sm text-foreground">Privacy Policy</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
          <button className="flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors hover:bg-secondary">
            <span className="text-sm text-foreground">Terms of Service</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
          <button className="flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors hover:bg-secondary">
            <span className="text-sm text-foreground">Delete Account</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
        </CardContent>
      </Card>

      <div className="text-center text-xs text-muted-foreground py-4">
        Koobo v1.0.0
      </div>
    </div>
  );
}
