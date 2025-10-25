import {
  users,
  bookings,
  esimPurchases,
  itineraries,
  type User,
  type UpsertUser,
  type Booking,
  type InsertBooking,
  type EsimPurchase,
  type InsertEsimPurchase,
  type Itinerary,
  type InsertItinerary,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Booking operations
  getBookings(userId: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;

  // eSIM operations
  getEsimPurchases(userId: string): Promise<EsimPurchase[]>;
  createEsimPurchase(purchase: InsertEsimPurchase): Promise<EsimPurchase>;

  // Itinerary operations
  getItineraries(userId: string): Promise<Itinerary[]>;
  createItinerary(itinerary: InsertItinerary): Promise<Itinerary>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Booking operations
  async getBookings(userId: string): Promise<Booking[]> {
    return await db
      .select()
      .from(bookings)
      .where(eq(bookings.userId, userId))
      .orderBy(desc(bookings.createdAt));
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db
      .insert(bookings)
      .values(booking)
      .returning();
    return newBooking;
  }

  // eSIM operations
  async getEsimPurchases(userId: string): Promise<EsimPurchase[]> {
    return await db
      .select()
      .from(esimPurchases)
      .where(eq(esimPurchases.userId, userId))
      .orderBy(desc(esimPurchases.createdAt));
  }

  async createEsimPurchase(purchase: InsertEsimPurchase): Promise<EsimPurchase> {
    const [newPurchase] = await db
      .insert(esimPurchases)
      .values(purchase)
      .returning();
    return newPurchase;
  }

  // Itinerary operations
  async getItineraries(userId: string): Promise<Itinerary[]> {
    return await db
      .select()
      .from(itineraries)
      .where(eq(itineraries.userId, userId))
      .orderBy(desc(itineraries.createdAt));
  }

  async createItinerary(itinerary: InsertItinerary): Promise<Itinerary> {
    const [newItinerary] = await db
      .insert(itineraries)
      .values(itinerary)
      .returning();
    return newItinerary;
  }
}

export const storage = new DatabaseStorage();
