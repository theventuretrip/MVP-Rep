import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { generateItinerary } from "./ventureAI";
import type { Flight, EsimPlan } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "TheVentureTrip backend online 🚀" });
  });

  // Auth routes
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Flight search endpoint (mock data for MVP)
  app.get("/api/flights/search", (req, res) => {
    const { origin, destination } = req.query;

    // Mock flight data
    const mockFlights: Flight[] = [
      {
        id: "FL001",
        flightNumber: "AI 101",
        airline: "Air India",
        origin: origin as string || "DEL",
        originCity: "New Delhi",
        destination: destination as string || "DXB",
        destinationCity: "Dubai",
        departureTime: new Date(Date.now() + 86400000 * 2).toISOString(),
        arrivalTime: new Date(Date.now() + 86400000 * 2 + 10800000).toISOString(),
        duration: "3h 30m",
        price: 18500,
        currency: "INR",
        stops: 0,
        availableSeats: 45,
      },
      {
        id: "FL002",
        flightNumber: "EK 512",
        airline: "Emirates",
        origin: origin as string || "DEL",
        originCity: "New Delhi",
        destination: destination as string || "DXB",
        destinationCity: "Dubai",
        departureTime: new Date(Date.now() + 86400000 * 2 + 3600000).toISOString(),
        arrivalTime: new Date(Date.now() + 86400000 * 2 + 14400000).toISOString(),
        duration: "3h 45m",
        price: 22000,
        currency: "INR",
        stops: 0,
        availableSeats: 32,
      },
      {
        id: "FL003",
        flightNumber: "SG 201",
        airline: "SpiceJet",
        origin: origin as string || "DEL",
        originCity: "New Delhi",
        destination: destination as string || "DXB",
        destinationCity: "Dubai",
        departureTime: new Date(Date.now() + 86400000 * 3).toISOString(),
        arrivalTime: new Date(Date.now() + 86400000 * 3 + 12600000).toISOString(),
        duration: "4h 10m",
        price: 15200,
        currency: "INR",
        stops: 1,
        availableSeats: 28,
      },
    ];

    res.json(mockFlights);
  });

  // Bookings endpoints
  app.get("/api/bookings", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userBookings = await storage.getBookings(userId);
      res.json(userBookings);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  app.post("/api/bookings", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bookingData = {
        ...req.body,
        userId,
        departureTime: new Date(req.body.departureTime),
        arrivalTime: new Date(req.body.arrivalTime),
      };

      const booking = await storage.createBooking(bookingData);
      res.json(booking);
    } catch (error: any) {
      console.error("Error creating booking:", error);
      res.status(500).json({ message: error.message || "Failed to create booking" });
    }
  });

  // eSIM endpoints
  app.get("/api/esim/plans", (req, res) => {
    // Mock eSIM plans
    const mockPlans: EsimPlan[] = [
      {
        id: "ESIM001",
        country: "UAE",
        countryCode: "AE",
        dataAmount: "5GB",
        duration: 7,
        price: 899,
        currency: "INR",
        coverage: ["Dubai", "Abu Dhabi", "Sharjah"],
        features: ["Instant activation", "No roaming charges", "High-speed 5G"],
      },
      {
        id: "ESIM002",
        country: "Thailand",
        countryCode: "TH",
        dataAmount: "10GB",
        duration: 14,
        price: 1299,
        currency: "INR",
        coverage: ["Bangkok", "Phuket", "Chiang Mai"],
        features: ["Instant activation", "4G/5G support", "Hotspot enabled"],
      },
      {
        id: "ESIM003",
        country: "Singapore",
        countryCode: "SG",
        dataAmount: "3GB",
        duration: 7,
        price: 699,
        currency: "INR",
        coverage: ["Singapore"],
        features: ["5G network", "Instant QR code", "24/7 support"],
      },
      {
        id: "ESIM004",
        country: "Indonesia",
        countryCode: "ID",
        dataAmount: "8GB",
        duration: 10,
        price: 999,
        currency: "INR",
        coverage: ["Bali", "Jakarta", "Yogyakarta"],
        features: ["Island-wide coverage", "Fast activation", "Data rollover"],
      },
      {
        id: "ESIM005",
        country: "Japan",
        countryCode: "JP",
        dataAmount: "15GB",
        duration: 14,
        price: 1899,
        currency: "INR",
        coverage: ["Tokyo", "Osaka", "Kyoto", "Hokkaido"],
        features: ["Unlimited speed", "5G ready", "Multi-city coverage"],
      },
      {
        id: "ESIM006",
        country: "Europe (Multi-country)",
        countryCode: "EU",
        dataAmount: "20GB",
        duration: 30,
        price: 2499,
        currency: "INR",
        coverage: ["France", "Germany", "Italy", "Spain", "UK"],
        features: ["30+ countries", "Unlimited validity", "Premium support"],
      },
    ];

    res.json(mockPlans);
  });

  app.get("/api/esim/purchases", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const purchases = await storage.getEsimPurchases(userId);
      res.json(purchases);
    } catch (error) {
      console.error("Error fetching eSIM purchases:", error);
      res.status(500).json({ message: "Failed to fetch eSIM purchases" });
    }
  });

  app.post("/api/esim/purchase", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Generate mock QR code and activation code
      const activationCode = `ESIM-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
      const qrCode = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="white"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="12">QR: ${activationCode}</text></svg>`;
      
      const purchaseData = {
        ...req.body,
        userId,
        qrCode,
        activationCode,
        status: "active",
        activatedAt: new Date(),
        expiresAt: new Date(Date.now() + req.body.duration * 86400000),
      };

      const purchase = await storage.createEsimPurchase(purchaseData);
      res.json(purchase);
    } catch (error: any) {
      console.error("Error purchasing eSIM:", error);
      res.status(500).json({ message: error.message || "Failed to purchase eSIM" });
    }
  });

  // Itinerary endpoints
  app.post("/api/itinerary/generate", isAuthenticated, async (req: any, res) => {
    try {
      const { destination, duration, budget, interests } = req.body;

      const itinerary = await generateItinerary({
        destination,
        duration,
        budget,
        interests,
      });

      res.json(itinerary);
    } catch (error: any) {
      console.error("Error generating itinerary:", error);
      res.status(500).json({ message: error.message || "Failed to generate itinerary" });
    }
  });

  app.post("/api/itinerary/save", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const itineraryData = {
        ...req.body,
        userId,
      };

      const itinerary = await storage.createItinerary(itineraryData);
      res.json(itinerary);
    } catch (error: any) {
      console.error("Error saving itinerary:", error);
      res.status(500).json({ message: error.message || "Failed to save itinerary" });
    }
  });

  app.get("/api/itineraries", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userItineraries = await storage.getItineraries(userId);
      res.json(userItineraries);
    } catch (error) {
      console.error("Error fetching itineraries:", error);
      res.status(500).json({ message: "Failed to fetch itineraries" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
