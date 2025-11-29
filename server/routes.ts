import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema } from "@shared/schema";
import multer from "multer";
import path from "path";
import fs from "fs";

// Configure multer for file uploads
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    },
  }),
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG and PNG files are allowed"));
    }
  },
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Flights API
  app.get("/api/flights", async (req, res) => {
    const { origin, destination, class: classType } = req.query;
    const flights = await storage.getFlights(
      origin as string | undefined,
      destination as string | undefined,
      classType as string | undefined
    );
    res.json(flights);
  });

  app.get("/api/flights/:id", async (req, res) => {
    const flight = await storage.getFlight(req.params.id);
    if (!flight) {
      return res.status(404).json({ error: "Flight not found" });
    }
    res.json(flight);
  });

  // Trains API
  app.get("/api/trains", async (req, res) => {
    const { origin, destination, class: trainClass } = req.query;
    const trains = await storage.getTrains(
      origin as string | undefined,
      destination as string | undefined,
      trainClass as string | undefined
    );
    res.json(trains);
  });

  app.get("/api/trains/:id", async (req, res) => {
    const train = await storage.getTrain(req.params.id);
    if (!train) {
      return res.status(404).json({ error: "Train not found" });
    }
    res.json(train);
  });

  // Hotels API
  app.get("/api/hotels", async (req, res) => {
    const { city } = req.query;
    const hotels = await storage.getHotels(city as string | undefined);
    res.json(hotels);
  });

  app.get("/api/hotels/:id", async (req, res) => {
    const hotel = await storage.getHotel(req.params.id);
    if (!hotel) {
      return res.status(404).json({ error: "Hotel not found" });
    }
    res.json(hotel);
  });

  // Bookings API
  app.get("/api/bookings", async (req, res) => {
    const bookings = await storage.getBookings();
    res.json(bookings);
  });

  app.get("/api/bookings/:id", async (req, res) => {
    const booking = await storage.getBooking(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }
    res.json(booking);
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const { bookingType, itemId, customerName, customerEmail, customerPhone, passengerCount, totalPrice, notes } = req.body;
      
      // Validate required fields
      if (!bookingType || !itemId || !customerName || !customerEmail || !customerPhone || !passengerCount || !totalPrice) {
        return res.status(400).json({ error: "Missing required booking fields" });
      }

      // Validate booking type
      if (!["flight", "train", "hotel"].includes(bookingType)) {
        return res.status(400).json({ error: "Invalid booking type" });
      }

      // Verify item exists
      let item;
      if (bookingType === "flight") {
        item = await storage.getFlight(itemId);
      } else if (bookingType === "train") {
        item = await storage.getTrain(itemId);
      } else {
        item = await storage.getHotel(itemId);
      }

      if (!item) {
        return res.status(404).json({ error: `${bookingType} not found` });
      }

      const bookingData = {
        bookingType,
        itemId,
        customerName,
        customerEmail,
        customerPhone,
        passengerCount: Number(passengerCount),
        totalPrice: Number(totalPrice),
        status: "pending",
        notes: notes || null,
        paymentProof: null,
      };

      const booking = await storage.createBooking(bookingData);
      res.status(201).json(booking);
    } catch (error) {
      console.error("Error creating booking:", error);
      res.status(400).json({ error: "Invalid booking data" });
    }
  });

  // Payment proof upload
  app.post("/api/upload-payment", upload.single("paymentProof"), async (req, res) => {
    try {
      const bookingId = req.body.bookingId;
      if (!bookingId) {
        return res.status(400).json({ error: "Booking ID is required" });
      }

      // Verify booking exists before accepting file
      const existingBooking = await storage.getBooking(bookingId);
      if (!existingBooking) {
        return res.status(404).json({ error: "Booking not found" });
      }

      if (!req.file) {
        return res.status(400).json({ error: "Payment proof file is required" });
      }

      const booking = await storage.updateBookingPaymentProof(
        bookingId,
        req.file.filename
      );

      res.json({ success: true, booking });
    } catch (error) {
      console.error("Error uploading payment proof:", error);
      if (error instanceof Error && error.message.includes("Only JPG and PNG")) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Failed to upload payment proof" });
    }
  });

  return httpServer;
}
