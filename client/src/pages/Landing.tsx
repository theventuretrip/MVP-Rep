import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plane, Wifi, Sparkles, MapPin, Shield, Clock, ChevronRight, Star } from "lucide-react";
import heroImage from "@assets/generated_images/Mountain_landscape_hero_image_e2c688b0.png";
import tropicalImage from "@assets/generated_images/Tropical_beach_destination_b1152285.png";
import cityImage from "@assets/generated_images/City_skyline_destination_a6f890d1.png";
import castleImage from "@assets/generated_images/European_castle_destination_64186d81.png";
import templeImage from "@assets/generated_images/Asian_temple_destination_d4118d82.png";
import northernImage from "@assets/generated_images/Northern_lights_destination_7966f93b.png";

const features = [
  {
    icon: Plane,
    title: "Search Flights",
    description: "Compare prices across airlines and find the best deals for your journey",
  },
  {
    icon: Sparkles,
    title: "AI Trip Planning",
    description: "Get personalized day-by-day itineraries powered by advanced AI",
  },
  {
    icon: Wifi,
    title: "Instant eSIM",
    description: "Stay connected globally with instant eSIM activation",
  },
];

const destinations = [
  { name: "Bali, Indonesia", price: "₹45,000", image: tropicalImage },
  { name: "Tokyo, Japan", price: "₹65,000", image: templeImage },
  { name: "Dubai, UAE", price: "₹38,000", image: cityImage },
  { name: "Scotland, UK", price: "₹72,000", image: castleImage },
  { name: "Iceland", price: "₹85,000", image: northernImage },
  { name: "Paris, France", price: "₹55,000", image: castleImage },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Solo Traveler",
    content: "TheVentureTrip made planning my Europe trip so easy! The AI itinerary was spot-on and the eSIM saved me so much hassle.",
    rating: 5,
  },
  {
    name: "Raj Malhotra",
    role: "Business Traveler",
    content: "Finally, a platform that combines everything I need. Flight booking + eSIM in one place is a game-changer.",
    rating: 5,
  },
  {
    name: "Anita Desai",
    role: "Family Vacation",
    content: "The AI planner suggested activities my kids loved. Saved hours of research and made our Bali trip unforgettable!",
    rating: 5,
  },
];

export default function Landing() {
  return (
    <div className="flex flex-col">
      <section 
        className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        data-testid="section-hero"
      >
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Badge className="mb-6 bg-white/20 backdrop-blur-sm text-white border-white/30" data-testid="badge-ai-powered">
            <Sparkles className="h-3 w-3 mr-1" />
            AI-Powered Trip Planning
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6" data-testid="heading-hero">
            Plan Your Perfect Adventure
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
            Book flights, get eSIM, and create AI-powered itineraries. All in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/planner">
              <Button size="lg" className="text-base sm:text-lg px-8 py-6 min-h-12" data-testid="button-plan-trip">
                Plan Your Trip
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/flights">
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base sm:text-lg px-8 py-6 min-h-12 bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20" 
                data-testid="button-search-flights"
              >
                Search Flights
              </Button>
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-6 justify-center text-white/80 text-sm">
            <div className="flex items-center gap-2" data-testid="stat-trips">
              <Star className="h-4 w-4 fill-white text-white" />
              <span>10,000+ Trips Planned</span>
            </div>
            <div className="flex items-center gap-2" data-testid="stat-trusted">
              <Shield className="h-4 w-4" />
              <span>Trusted by Travelers Worldwide</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-background" data-testid="section-how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="heading-how-it-works">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to your perfect journey
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-muted/30" data-testid="section-destinations">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="heading-destinations">
              Popular Destinations
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore amazing places around the world
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest, index) => (
              <Card key={index} className="overflow-hidden hover-elevate" data-testid={`card-destination-${index}`}>
                <div className="relative h-48">
                  <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-semibold text-white mb-1">{dest.name}</h3>
                    <p className="text-white/90 text-sm">Starting from {dest.price}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-background" data-testid="section-esim-benefits">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4" data-testid="badge-stay-connected">
                <Wifi className="h-3 w-3 mr-1" />
                Stay Connected
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="heading-esim">
                Global eSIM at Your Fingertips
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                No more hunting for local SIM cards or dealing with expensive roaming charges. Get instant eSIM activation for 150+ countries.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Instant activation with QR code",
                  "Competitive data plans",
                  "Coverage in 150+ countries",
                  "No physical SIM card needed",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3" data-testid={`list-esim-benefit-${index}`}>
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/esim">
                <Button size="lg" data-testid="button-browse-esim">
                  Browse eSIM Plans
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <Card className="p-8">
                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                  <Wifi className="h-24 w-24 text-primary" />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-muted/30" data-testid="section-ai-planner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <Card className="p-8">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Day 1: Arrival & Exploration</h4>
                      <p className="text-sm text-muted-foreground">Visit the historic center, enjoy local cuisine, and settle into your accommodation.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Day 2: Cultural Discovery</h4>
                      <p className="text-sm text-muted-foreground">Museum tours, traditional markets, and authentic experiences curated for you.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Day 3: Adventure Awaits</h4>
                      <p className="text-sm text-muted-foreground">Outdoor activities, scenic spots, and unforgettable moments.</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            <div className="order-1 lg:order-2">
              <Badge className="mb-4" data-testid="badge-ai-powered-planner">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Powered
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="heading-ai-planner">
                Personalized Itineraries in Seconds
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Tell us your destination, budget, and interests. Our AI creates a perfect day-by-day itinerary tailored just for you.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Customized to your budget and interests",
                  "Local tips and hidden gems",
                  "Activity scheduling and timing",
                  "Cost breakdown for better planning",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3" data-testid={`list-ai-benefit-${index}`}>
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/planner">
                <Button size="lg" data-testid="button-create-itinerary">
                  Create Itinerary
                  <Sparkles className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-background" data-testid="section-testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="heading-testimonials">
              What Travelers Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of happy travelers who planned their perfect trip with us
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-testimonial-${index}`}>
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section 
        className="relative py-20 sm:py-32 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${tropicalImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        data-testid="section-cta"
      >
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6" data-testid="heading-cta">
            Start Planning Your Next Adventure
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Your perfect journey is just a few clicks away
          </p>
          <Link href="/planner">
            <Button size="lg" className="text-base sm:text-lg px-8 py-6 min-h-12" data-testid="button-cta-plan">
              Get Started Now
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="bg-card border-t py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Plane className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">TheVentureTrip</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your complete travel companion for flights, eSIM, and AI-powered itineraries.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/flights"><button className="hover:text-foreground">Flights</button></Link></li>
                <li><Link href="/esim"><button className="hover:text-foreground">eSIM</button></Link></li>
                <li><Link href="/planner"><button className="hover:text-foreground">AI Planner</button></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button className="hover:text-foreground">About Us</button></li>
                <li><button className="hover:text-foreground">Contact</button></li>
                <li><button className="hover:text-foreground">Careers</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button className="hover:text-foreground">Help Center</button></li>
                <li><button className="hover:text-foreground">Privacy Policy</button></li>
                <li><button className="hover:text-foreground">Terms of Service</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2025 TheVentureTrip. All rights reserved.</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4" />
              <span>Secure & Trusted Platform</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
