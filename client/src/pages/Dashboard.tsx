import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { Plane, Wifi, Map, Calendar, CheckCircle2, Clock, QrCode } from "lucide-react";
import type { Booking, EsimPurchase, Itinerary } from "@shared/schema";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast]);

  const { data: bookings, isLoading: bookingsLoading } = useQuery<Booking[]>({
    queryKey: ["/api/bookings"],
    enabled: isAuthenticated,
  });

  const { data: esimPurchases, isLoading: esimLoading } = useQuery<EsimPurchase[]>({
    queryKey: ["/api/esim/purchases"],
    enabled: isAuthenticated,
  });

  const { data: itineraries, isLoading: itinerariesLoading } = useQuery<Itinerary[]>({
    queryKey: ["/api/itineraries"],
    enabled: isAuthenticated,
  });

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2" data-testid="heading-dashboard">
            My Dashboard
          </h1>
          <p className="text-lg text-muted-foreground">
            Manage your bookings, eSIMs, and itineraries
          </p>
        </div>

        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3" data-testid="tabs-dashboard">
            <TabsTrigger value="bookings" data-testid="tab-bookings">
              <Plane className="h-4 w-4 mr-2" />
              Bookings
            </TabsTrigger>
            <TabsTrigger value="esim" data-testid="tab-esim">
              <Wifi className="h-4 w-4 mr-2" />
              eSIMs
            </TabsTrigger>
            <TabsTrigger value="itineraries" data-testid="tab-itineraries">
              <Map className="h-4 w-4 mr-2" />
              Itineraries
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" data-testid="content-bookings">
            {bookingsLoading && (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <Skeleton className="h-6 w-48 mb-2" />
                      <Skeleton className="h-4 w-full" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!bookingsLoading && (!bookings || bookings.length === 0) && (
              <Card>
                <CardContent className="p-12 text-center">
                  <Plane className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No Bookings Yet</h3>
                  <p className="text-muted-foreground">
                    Your flight bookings will appear here
                  </p>
                </CardContent>
              </Card>
            )}

            {bookings && bookings.length > 0 && (
              <div className="space-y-4" data-testid="list-bookings">
                {bookings.map((booking) => (
                  <Card key={booking.id} className="hover-elevate" data-testid={`card-booking-${booking.id}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl mb-1">
                            {booking.origin} → {booking.destination}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">
                            {booking.airline} • {booking.flightNumber}
                          </p>
                        </div>
                        <Badge 
                          variant={booking.status === "confirmed" ? "default" : "secondary"}
                          data-testid={`status-${booking.id}`}
                        >
                          {booking.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Departure</p>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium">
                              {new Date(booking.departureTime).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Passenger</p>
                          <p className="text-sm font-medium">{booking.passengerName}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Price</p>
                          <p className="text-lg font-bold text-foreground">
                            {booking.currency} {parseFloat(booking.price).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="esim" data-testid="content-esim">
            {esimLoading && (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <Skeleton className="h-6 w-48 mb-2" />
                      <Skeleton className="h-4 w-full" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!esimLoading && (!esimPurchases || esimPurchases.length === 0) && (
              <Card>
                <CardContent className="p-12 text-center">
                  <Wifi className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No eSIMs Purchased</h3>
                  <p className="text-muted-foreground">
                    Your eSIM purchases will appear here
                  </p>
                </CardContent>
              </Card>
            )}

            {esimPurchases && esimPurchases.length > 0 && (
              <div className="space-y-4" data-testid="list-esims">
                {esimPurchases.map((esim) => (
                  <Card key={esim.id} className="hover-elevate" data-testid={`card-esim-${esim.id}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl mb-1">{esim.country}</CardTitle>
                          <p className="text-sm text-muted-foreground">
                            {esim.dataAmount} • {esim.duration} days
                          </p>
                        </div>
                        <Badge 
                          variant={esim.status === "active" ? "default" : "secondary"}
                          data-testid={`status-esim-${esim.id}`}
                        >
                          <div className="flex items-center gap-1">
                            {esim.status === "active" ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : (
                              <Clock className="h-3 w-3" />
                            )}
                            {esim.status}
                          </div>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Activation Code</p>
                            <p className="text-sm font-mono font-medium">
                              {esim.activationCode || "Generating..."}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Price</p>
                            <p className="text-lg font-bold text-foreground">
                              {esim.currency} {parseFloat(esim.price).toLocaleString()}
                            </p>
                          </div>
                          {esim.expiresAt && (
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Expires</p>
                              <p className="text-sm font-medium">
                                {new Date(esim.expiresAt).toLocaleDateString()}
                              </p>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center justify-center">
                          {esim.qrCode ? (
                            <div className="bg-muted rounded-lg p-4">
                              <QrCode className="h-32 w-32 text-foreground" />
                              <p className="text-xs text-center text-muted-foreground mt-2">
                                Scan to activate
                              </p>
                            </div>
                          ) : (
                            <div className="text-center text-muted-foreground">
                              <Clock className="h-12 w-12 mx-auto mb-2" />
                              <p className="text-sm">QR code generating...</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="itineraries" data-testid="content-itineraries">
            {itinerariesLoading && (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <Skeleton className="h-6 w-48 mb-2" />
                      <Skeleton className="h-4 w-full" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!itinerariesLoading && (!itineraries || itineraries.length === 0) && (
              <Card>
                <CardContent className="p-12 text-center">
                  <Map className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No Saved Itineraries</h3>
                  <p className="text-muted-foreground">
                    Your AI-generated itineraries will appear here
                  </p>
                </CardContent>
              </Card>
            )}

            {itineraries && itineraries.length > 0 && (
              <div className="space-y-4" data-testid="list-itineraries">
                {itineraries.map((itinerary) => (
                  <Card key={itinerary.id} className="hover-elevate" data-testid={`card-itinerary-${itinerary.id}`}>
                    <CardHeader>
                      <CardTitle className="text-xl">{itinerary.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {itinerary.destination} • {itinerary.duration} days • {itinerary.currency} {parseFloat(itinerary.budget).toLocaleString()}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 mb-3">
                        {itinerary.interests && itinerary.interests.map((interest, i) => (
                          <Badge key={i} variant="secondary">{interest}</Badge>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Created {new Date(itinerary.createdAt).toLocaleDateString()}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
