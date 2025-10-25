import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Search, Plane, Clock, ArrowRight } from "lucide-react";
import type { Flight } from "@shared/schema";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";

const searchSchema = z.object({
  origin: z.string().min(2, "Origin is required"),
  destination: z.string().min(2, "Destination is required"),
  date: z.string().optional(),
  passengers: z.string().min(1).default("1"),
});

type SearchFormData = z.infer<typeof searchSchema>;

export default function Flights() {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [searchParams, setSearchParams] = useState<SearchFormData | null>(null);

  const form = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      origin: "",
      destination: "",
      date: "",
      passengers: "1",
    },
  });

  const { data: flights, isLoading } = useQuery<Flight[]>({
    queryKey: ["/api/flights/search", searchParams],
    enabled: !!searchParams,
  });

  const bookingMutation = useMutation({
    mutationFn: async (flight: Flight) => {
      return await apiRequest("POST", "/api/bookings", {
        flightNumber: flight.flightNumber,
        airline: flight.airline,
        origin: flight.origin,
        destination: flight.destination,
        departureTime: flight.departureTime,
        arrivalTime: flight.arrivalTime,
        price: flight.price.toString(),
        currency: flight.currency,
        passengerName: "John Doe",
        passengerEmail: "john@example.com",
      });
    },
    onSuccess: () => {
      toast({
        title: "Booking Confirmed!",
        description: "Your flight has been booked successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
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
        title: "Booking Failed",
        description: error.message || "Failed to book flight. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: SearchFormData) => {
    setSearchParams(data);
  };

  const handleBook = (flight: Flight) => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to book flights",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1000);
      return;
    }
    bookingMutation.mutate(flight);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2" data-testid="heading-flights">
            Search Flights
          </h1>
          <p className="text-lg text-muted-foreground">
            Find the best deals for your journey
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Flight Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <FormField
                    control={form.control}
                    name="origin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>From</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., DEL, Mumbai" {...field} data-testid="input-origin" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="destination"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>To</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., DXB, Bangkok" {...field} data-testid="input-destination" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Departure Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} data-testid="input-date" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="passengers"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Passengers</FormLabel>
                        <FormControl>
                          <Input type="number" min="1" max="9" {...field} data-testid="input-passengers" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" size="lg" className="w-full sm:w-auto" data-testid="button-search">
                  <Search className="mr-2 h-5 w-5" />
                  Search Flights
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {isLoading && (
          <div className="space-y-4" data-testid="loading-flights">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-6 w-32" />
                      <Skeleton className="h-4 w-48" />
                    </div>
                    <Skeleton className="h-10 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {searchParams && !isLoading && flights && flights.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Plane className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Flights Found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria
              </p>
            </CardContent>
          </Card>
        )}

        {flights && flights.length > 0 && (
          <div className="space-y-4" data-testid="list-flights">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted-foreground">
                Found {flights.length} flights
              </p>
            </div>
            {flights.map((flight) => (
              <Card key={flight.id} className="hover-elevate" data-testid={`card-flight-${flight.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Airline</p>
                        <p className="font-semibold text-foreground" data-testid={`text-airline-${flight.id}`}>{flight.airline}</p>
                        <p className="text-sm text-muted-foreground">{flight.flightNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Route</p>
                        <div className="flex items-center gap-2">
                          <div>
                            <p className="font-semibold text-foreground">{flight.origin}</p>
                            <p className="text-xs text-muted-foreground">{flight.originCity}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-semibold text-foreground">{flight.destination}</p>
                            <p className="text-xs text-muted-foreground">{flight.destinationCity}</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Duration</p>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="font-semibold text-foreground">{flight.duration}</span>
                        </div>
                        {flight.stops === 0 ? (
                          <Badge variant="secondary" className="mt-1">Non-stop</Badge>
                        ) : (
                          <p className="text-sm text-muted-foreground mt-1">{flight.stops} stop(s)</p>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 lg:border-l lg:pl-6">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-foreground" data-testid={`text-price-${flight.id}`}>
                          {flight.currency} {flight.price.toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">per person</p>
                      </div>
                      <Button 
                        onClick={() => handleBook(flight)}
                        disabled={bookingMutation.isPending}
                        data-testid={`button-book-${flight.id}`}
                      >
                        {bookingMutation.isPending ? "Booking..." : "Book Now"}
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        {flight.availableSeats} seats left
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
