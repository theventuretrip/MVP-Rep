import { sql } from "drizzle-orm";
import { 
  pgTable, 
  text, 
  varchar, 
  timestamp, 
  integer, 
  decimal,
  boolean,
  jsonb,
  index
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Session storage table - required for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table - required for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Flight bookings table
export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  flightNumber: varchar("flight_number").notNull(),
  airline: varchar("airline").notNull(),
  origin: varchar("origin").notNull(),
  destination: varchar("destination").notNull(),
  departureTime: timestamp("departure_time").notNull(),
  arrivalTime: timestamp("arrival_time").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency").notNull().default("INR"),
  status: varchar("status").notNull().default("confirmed"),
  passengerName: varchar("passenger_name").notNull(),
  passengerEmail: varchar("passenger_email").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// eSIM purchases table
export const esimPurchases = pgTable("esim_purchases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  country: varchar("country").notNull(),
  dataAmount: varchar("data_amount").notNull(),
  duration: integer("duration").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency").notNull().default("INR"),
  qrCode: text("qr_code"),
  activationCode: varchar("activation_code"),
  status: varchar("status").notNull().default("pending"),
  activatedAt: timestamp("activated_at"),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// AI-generated itineraries table
export const itineraries = pgTable("itineraries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  destination: varchar("destination").notNull(),
  duration: integer("duration").notNull(),
  budget: decimal("budget", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency").notNull().default("INR"),
  interests: text("interests").array(),
  content: jsonb("content").notNull(),
  title: varchar("title").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  bookings: many(bookings),
  esimPurchases: many(esimPurchases),
  itineraries: many(itineraries),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  user: one(users, {
    fields: [bookings.userId],
    references: [users.id],
  }),
}));

export const esimPurchasesRelations = relations(esimPurchases, ({ one }) => ({
  user: one(users, {
    fields: [esimPurchases.userId],
    references: [users.id],
  }),
}));

export const itinerariesRelations = relations(itineraries, ({ one }) => ({
  user: one(users, {
    fields: [itineraries.userId],
    references: [users.id],
  }),
}));

// Zod schemas for validation
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
});

export const insertEsimPurchaseSchema = createInsertSchema(esimPurchases).omit({
  id: true,
  createdAt: true,
  activatedAt: true,
  expiresAt: true,
});

export const insertItinerarySchema = createInsertSchema(itineraries).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// TypeScript types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type EsimPurchase = typeof esimPurchases.$inferSelect;
export type InsertEsimPurchase = z.infer<typeof insertEsimPurchaseSchema>;
export type Itinerary = typeof itineraries.$inferSelect;
export type InsertItinerary = z.infer<typeof insertItinerarySchema>;

// Flight search types (not stored in DB, used for API responses)
export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  airlineLogo?: string;
  origin: string;
  originCity: string;
  destination: string;
  destinationCity: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  currency: string;
  stops: number;
  availableSeats: number;
}

// eSIM plan types
export interface EsimPlan {
  id: string;
  country: string;
  countryCode: string;
  dataAmount: string;
  duration: number;
  price: number;
  currency: string;
  coverage: string[];
  features: string[];
}

// Itinerary content structure
export interface ItineraryDay {
  day: number;
  title: string;
  activities: {
    time: string;
    activity: string;
    description: string;
    estimatedCost?: number;
  }[];
}

export interface ItineraryContent {
  days: ItineraryDay[];
  recommendations: {
    esimPlan?: string;
    tips: string[];
    mustTry: string[];
    budgetBreakdown: {
      accommodation: number;
      food: number;
      activities: number;
      transport: number;
    };
  };
}
