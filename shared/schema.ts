import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Flight model
export const flights = pgTable("flights", {
  id: varchar("id", { length: 36 }).primaryKey(),
  airline: text("airline").notNull(),
  airlineCode: text("airline_code").notNull(),
  flightNumber: text("flight_number").notNull(),
  origin: text("origin").notNull(),
  originCity: text("origin_city").notNull(),
  destination: text("destination").notNull(),
  destinationCity: text("destination_city").notNull(),
  departureTime: text("departure_time").notNull(),
  arrivalTime: text("arrival_time").notNull(),
  duration: text("duration").notNull(),
  price: integer("price").notNull(),
  classType: text("class_type").notNull(),
  seatsAvailable: integer("seats_available").notNull(),
});

export const insertFlightSchema = createInsertSchema(flights).omit({ id: true });
export type InsertFlight = z.infer<typeof insertFlightSchema>;
export type Flight = typeof flights.$inferSelect;

// Train model
export const trains = pgTable("trains", {
  id: varchar("id", { length: 36 }).primaryKey(),
  trainName: text("train_name").notNull(),
  trainClass: text("train_class").notNull(),
  origin: text("origin").notNull(),
  originStation: text("origin_station").notNull(),
  destination: text("destination").notNull(),
  destinationStation: text("destination_station").notNull(),
  departureTime: text("departure_time").notNull(),
  arrivalTime: text("arrival_time").notNull(),
  duration: text("duration").notNull(),
  price: integer("price").notNull(),
  seatsAvailable: integer("seats_available").notNull(),
});

export const insertTrainSchema = createInsertSchema(trains).omit({ id: true });
export type InsertTrain = z.infer<typeof insertTrainSchema>;
export type Train = typeof trains.$inferSelect;

// Hotel model
export const hotels = pgTable("hotels", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  address: text("address").notNull(),
  rating: integer("rating").notNull(),
  reviewCount: integer("review_count").notNull(),
  pricePerNight: integer("price_per_night").notNull(),
  roomType: text("room_type").notNull(),
  amenities: text("amenities").notNull(),
  imageUrl: text("image_url"),
});

export const insertHotelSchema = createInsertSchema(hotels).omit({ id: true });
export type InsertHotel = z.infer<typeof insertHotelSchema>;
export type Hotel = typeof hotels.$inferSelect;

// Booking model
export const bookings = pgTable("bookings", {
  id: varchar("id", { length: 36 }).primaryKey(),
  bookingCode: text("booking_code").notNull().unique(),
  bookingType: text("booking_type").notNull(), // 'flight' | 'train' | 'hotel'
  itemId: text("item_id").notNull(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  passengerCount: integer("passenger_count").notNull(),
  totalPrice: integer("total_price").notNull(),
  status: text("status").notNull().default("pending"), // 'pending' | 'paid' | 'confirmed' | 'cancelled'
  paymentProof: text("payment_proof"),
  createdAt: timestamp("created_at").defaultNow(),
  notes: text("notes"),
});

export const insertBookingSchema = createInsertSchema(bookings).omit({ id: true, bookingCode: true, createdAt: true });
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;

// Search types (not stored, just for frontend)
export const flightSearchSchema = z.object({
  origin: z.string().min(1, "Pilih kota asal"),
  destination: z.string().min(1, "Pilih kota tujuan"),
  departureDate: z.string().min(1, "Pilih tanggal keberangkatan"),
  returnDate: z.string().optional(),
  passengers: z.number().min(1).max(9),
  classType: z.enum(["ekonomi", "bisnis", "first"]),
});
export type FlightSearch = z.infer<typeof flightSearchSchema>;

export const trainSearchSchema = z.object({
  origin: z.string().min(1, "Pilih stasiun asal"),
  destination: z.string().min(1, "Pilih stasiun tujuan"),
  departureDate: z.string().min(1, "Pilih tanggal keberangkatan"),
  passengers: z.number().min(1).max(9),
  trainClass: z.enum(["ekonomi", "bisnis", "eksekutif"]),
});
export type TrainSearch = z.infer<typeof trainSearchSchema>;

export const hotelSearchSchema = z.object({
  city: z.string().min(1, "Pilih kota tujuan"),
  checkIn: z.string().min(1, "Pilih tanggal check-in"),
  checkOut: z.string().min(1, "Pilih tanggal check-out"),
  rooms: z.number().min(1).max(5),
  guests: z.number().min(1).max(10),
});
export type HotelSearch = z.infer<typeof hotelSearchSchema>;

export const passengerSchema = z.object({
  title: z.enum(["Tn", "Ny", "Nn"]),
  fullName: z.string().min(3, "Nama minimal 3 karakter"),
  idNumber: z.string().min(10, "Nomor identitas minimal 10 digit"),
});
export type Passenger = z.infer<typeof passengerSchema>;

export const bookingFormSchema = z.object({
  customerName: z.string().min(3, "Nama minimal 3 karakter"),
  customerEmail: z.string().email("Email tidak valid"),
  customerPhone: z.string().min(10, "Nomor telepon minimal 10 digit"),
  passengers: z.array(passengerSchema).min(1),
});
export type BookingForm = z.infer<typeof bookingFormSchema>;

// Users table (keeping for compatibility)
export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
