"use client";

import { useState, useEffect } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ConvexDemo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("demo@example.com");
  
  const createUser = useMutation(api.users.createUser);
  const updateUserPreferences = useMutation(api.users.updateUserPreferences);
  const completeOnboarding = useMutation(api.users.completeOnboarding);
  
  const user = useQuery(api.users.getUser, { email });
  const trips = useQuery(api.trips.getTripsByUser, { 
    userId: user?._id || ("skip" as any) 
  });

  const handleCreateUser = async () => {
    if (!name) return;
    await createUser({ name, email });
  };

  const handleUpdatePreferences = async () => {
    if (!user?._id) return;
    await updateUserPreferences({
      userId: user._id,
      preferences: {
        travelStyle: "adventure",
        budgetRange: "moderate",
        groupType: "friends",
        vibes: ["relaxed", "cultural", "foodie"],
      },
    });
  };

  const handleCompleteOnboarding = async () => {
    if (!user?._id) return;
    await completeOnboarding({ userId: user._id });
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Convex Backend Integration</h1>
        <p className="text-muted-foreground">
          Test your frontend connection to Convex backend
        </p>
      </div>

      <Tabs defaultValue="user" className="space-y-6">
        <TabsList>
          <TabsTrigger value="user">User Management</TabsTrigger>
          <TabsTrigger value="trips">Trips</TabsTrigger>
          <TabsTrigger value="data">Live Data</TabsTrigger>
        </TabsList>

        <TabsContent value="user" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create User</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  type="email"
                />
              </div>
              <Button onClick={handleCreateUser} disabled={!name}>
                Create User
              </Button>
            </CardContent>
          </Card>

          {user && (
            <Card>
              <CardHeader>
                <CardTitle>User Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Status:</span>
                  <Badge variant={user.onboardingCompleted ? "default" : "secondary"}>
                    {user.onboardingCompleted ? "Onboarded" : "Pending"}
                  </Badge>
                </div>
                
                <Button onClick={handleUpdatePreferences}>
                  Update Preferences
                </Button>
                
                {!user.onboardingCompleted && (
                  <Button onClick={handleCompleteOnboarding}>
                    Complete Onboarding
                  </Button>
                )}

                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">User Data:</h4>
                  <pre className="text-sm overflow-auto">
                    {JSON.stringify(user, null, 2)}
                  </pre>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="trips" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Trips ({trips?.length || 0})</CardTitle>
            </CardHeader>
            <CardContent>
              {trips && trips.length > 0 ? (
                <div className="space-y-4">
                  {trips.map((trip) => (
                    <div key={trip._id} className="p-4 border rounded-lg">
                      <h3 className="font-medium">{trip.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {trip.destination} • {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                      </p>
                      <Badge variant="outline" className="mt-2">
                        {trip.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No trips found. Create a user first!</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Live Data from Convex</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Current User:</h4>
                  <pre className="text-sm bg-muted p-4 rounded overflow-auto">
                    {user ? JSON.stringify(user, null, 2) : "No user loaded"}
                  </pre>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">User Trips:</h4>
                  <pre className="text-sm bg-muted p-4 rounded overflow-auto">
                    {trips ? JSON.stringify(trips, null, 2) : "No trips loaded"}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}