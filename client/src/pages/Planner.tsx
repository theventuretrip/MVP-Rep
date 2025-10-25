import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Sparkles, MapPin, Calendar, DollarSign, Heart, Loader2 } from "lucide-react";
import type { ItineraryContent } from "@shared/schema";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";

const plannerSchema = z.object({
  destination: z.string().min(2, "Destination is required"),
  duration: z.coerce.number().min(1, "Duration must be at least 1 day").max(30, "Duration cannot exceed 30 days"),
  budget: z.coerce.number().min(1000, "Budget must be at least ₹1000"),
  interests: z.string().optional(),
});

type PlannerFormData = z.infer<typeof plannerSchema>;

export default function Planner() {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [generatedItinerary, setGeneratedItinerary] = useState<{
    title: string;
    content: ItineraryContent;
  } | null>(null);

  const form = useForm<PlannerFormData>({
    resolver: zodResolver(plannerSchema),
    defaultValues: {
      destination: "",
      duration: 7,
      budget: 50000,
      interests: "",
    },
  });

  const generateMutation = useMutation({
    mutationFn: async (data: PlannerFormData) => {
      const response = await apiRequest("POST", "/api/itinerary/generate", {
        destination: data.destination,
        duration: data.duration,
        budget: data.budget,
        interests: data.interests ? data.interests.split(",").map((i) => i.trim()).filter(Boolean) : [],
      });
      return response.json();
    },
    onSuccess: (data) => {
      setGeneratedItinerary(data);
      toast({
        title: "Itinerary Generated!",
        description: "Your personalized trip plan is ready",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Generation Failed",
        description: error.message || "Failed to generate itinerary. Please try again.",
        variant: "destructive",
      });
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!generatedItinerary) return;
      const formData = form.getValues();
      return await apiRequest("POST", "/api/itinerary/save", {
        destination: formData.destination,
        duration: formData.duration,
        budget: formData.budget,
        interests: formData.interests ? formData.interests.split(",").map((i) => i.trim()).filter(Boolean) : [],
        title: generatedItinerary.title,
        content: generatedItinerary.content,
      });
    },
    onSuccess: () => {
      toast({
        title: "Itinerary Saved!",
        description: "You can find it in your dashboard",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/itineraries"] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Save Failed",
        description: error.message || "Failed to save itinerary. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: PlannerFormData) => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to generate itineraries",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1000);
      return;
    }
    generateMutation.mutate(data);
  };

  const handleSave = () => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to save itineraries",
        variant: "destructive",
      });
      return;
    }
    saveMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-8 w-8 text-primary" />
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground" data-testid="heading-planner">
              AI Trip Planner
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Get a personalized itinerary crafted by AI in seconds
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Tell Us About Your Trip</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="destination"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              Destination
                            </div>
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Paris, Bali, Tokyo" {...field} data-testid="input-destination" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="duration"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              Duration (days)
                            </div>
                          </FormLabel>
                          <FormControl>
                            <Input type="number" min="1" max="30" placeholder="e.g., 7" {...field} data-testid="input-duration" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <div className="flex items-center gap-2">
                              <DollarSign className="h-4 w-4" />
                              Budget (INR)
                            </div>
                          </FormLabel>
                          <FormControl>
                            <Input type="number" min="1000" placeholder="e.g., 50000" {...field} data-testid="input-budget" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="interests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <div className="flex items-center gap-2">
                              <Heart className="h-4 w-4" />
                              Interests (comma-separated)
                            </div>
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="e.g., culture, food, adventure, photography"
                              {...field}
                              rows={3}
                              data-testid="input-interests"
                            />
                          </FormControl>
                          <FormDescription>Optional: Help us personalize your itinerary</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={generateMutation.isPending}
                      data-testid="button-generate"
                    >
                      {generateMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-5 w-5" />
                          Generate Itinerary
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div>
            {!generatedItinerary && !generateMutation.isPending && (
              <Card className="h-full">
                <CardContent className="p-12 flex flex-col items-center justify-center text-center h-full">
                  <Sparkles className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">Your Itinerary Will Appear Here</h3>
                  <p className="text-muted-foreground">
                    Fill in the form and let our AI create a perfect travel plan for you
                  </p>
                </CardContent>
              </Card>
            )}

            {generateMutation.isPending && (
              <Card>
                <CardContent className="p-12 flex flex-col items-center justify-center text-center">
                  <Loader2 className="h-16 w-16 text-primary animate-spin mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">Creating Your Perfect Trip...</h3>
                  <p className="text-muted-foreground">
                    Our AI is crafting a personalized itinerary just for you
                  </p>
                </CardContent>
              </Card>
            )}

            {generatedItinerary && (
              <Card data-testid="card-itinerary">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle>{generatedItinerary.title}</CardTitle>
                    <Button onClick={handleSave} disabled={saveMutation.isPending} data-testid="button-save">
                      {saveMutation.isPending ? "Saving..." : "Save"}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {generatedItinerary.content.days.map((day) => (
                    <div key={day.day} className="border-l-2 border-primary pl-4" data-testid={`day-${day.day}`}>
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="secondary">Day {day.day}</Badge>
                        <h3 className="font-semibold text-foreground">{day.title}</h3>
                      </div>
                      <div className="space-y-3">
                        {day.activities.map((activity, idx) => (
                          <div key={idx} className="pl-4">
                            <div className="flex items-start gap-3">
                              <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                              <div>
                                <p className="text-sm font-medium text-foreground mb-1">
                                  {activity.time} - {activity.activity}
                                </p>
                                <p className="text-sm text-muted-foreground">{activity.description}</p>
                                {activity.estimatedCost && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    Est. ₹{activity.estimatedCost}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {generatedItinerary.content.recommendations && (
                    <div className="pt-4 border-t">
                      <h3 className="font-semibold text-foreground mb-3">Recommendations</h3>
                      {generatedItinerary.content.recommendations.tips && (
                        <div className="mb-4">
                          <p className="text-sm font-medium text-foreground mb-2">Travel Tips:</p>
                          <ul className="space-y-1">
                            {generatedItinerary.content.recommendations.tips.map((tip, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-primary">•</span>
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {generatedItinerary.content.recommendations.budgetBreakdown && (
                        <div>
                          <p className="text-sm font-medium text-foreground mb-2">Budget Breakdown:</p>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Accommodation:</span>
                              <span className="font-medium">₹{generatedItinerary.content.recommendations.budgetBreakdown.accommodation}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Food:</span>
                              <span className="font-medium">₹{generatedItinerary.content.recommendations.budgetBreakdown.food}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Activities:</span>
                              <span className="font-medium">₹{generatedItinerary.content.recommendations.budgetBreakdown.activities}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Transport:</span>
                              <span className="font-medium">₹{generatedItinerary.content.recommendations.budgetBreakdown.transport}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
