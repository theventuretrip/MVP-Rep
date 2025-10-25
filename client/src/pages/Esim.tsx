import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Wifi, Search, Globe, Zap, Shield, CheckCircle2 } from "lucide-react";
import type { EsimPlan } from "@shared/schema";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Esim() {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: plans, isLoading } = useQuery<EsimPlan[]>({
    queryKey: ["/api/esim/plans"],
  });

  const purchaseMutation = useMutation({
    mutationFn: async (plan: EsimPlan) => {
      return await apiRequest("POST", "/api/esim/purchase", {
        country: plan.country,
        dataAmount: plan.dataAmount,
        duration: plan.duration,
        price: plan.price.toString(),
        currency: plan.currency,
      });
    },
    onSuccess: () => {
      toast({
        title: "eSIM Purchased!",
        description: "Your eSIM has been activated. Check your dashboard for the QR code.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/esim/purchases"] });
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
        title: "Purchase Failed",
        description: error.message || "Failed to purchase eSIM. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePurchase = (plan: EsimPlan) => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to purchase eSIM",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1000);
      return;
    }
    purchaseMutation.mutate(plan);
  };

  const filteredPlans = plans?.filter(
    (plan) =>
      !searchQuery ||
      plan.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plan.coverage.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2" data-testid="heading-esim">
            Global eSIM Plans
          </h1>
          <p className="text-lg text-muted-foreground">
            Stay connected in 150+ countries with instant activation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { icon: Zap, title: "Instant Activation", desc: "Get connected in seconds with QR code" },
            { icon: Globe, title: "Global Coverage", desc: "150+ countries worldwide" },
            { icon: Shield, title: "Secure & Reliable", desc: "Trusted by thousands of travelers" },
          ].map((feature, i) => (
            <Card key={i} data-testid={`card-feature-${i}`}>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search by country or region..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-country"
              />
            </div>
          </CardContent>
        </Card>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="loading-plans">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-32 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-24 mb-4" />
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {filteredPlans && filteredPlans.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="list-plans">
            {filteredPlans.map((plan) => (
              <Card key={plan.id} className="hover-elevate" data-testid={`card-plan-${plan.id}`}>
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <CardTitle className="text-xl">{plan.country}</CardTitle>
                      <CardDescription>{plan.countryCode}</CardDescription>
                    </div>
                    <Wifi className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground" data-testid={`text-price-${plan.id}`}>
                      {plan.currency} {plan.price}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{plan.dataAmount}</Badge>
                      <Badge variant="secondary">{plan.duration} days</Badge>
                    </div>
                    <div className="space-y-2">
                      {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => handlePurchase(plan)}
                    disabled={purchaseMutation.isPending}
                    data-testid={`button-purchase-${plan.id}`}
                  >
                    {purchaseMutation.isPending ? "Processing..." : "Purchase Now"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {filteredPlans && filteredPlans.length === 0 && !isLoading && (
          <Card>
            <CardContent className="p-12 text-center">
              <Globe className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Plans Found</h3>
              <p className="text-muted-foreground">
                Try searching for a different country or region
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
