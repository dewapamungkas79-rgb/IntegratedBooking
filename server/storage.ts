import { type User, type InsertUser, type Flight, type InsertFlight, type Train, type InsertTrain, type Hotel, type InsertHotel, type Booking, type InsertBooking } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Flights
  getFlights(origin?: string, destination?: string, classType?: string): Promise<Flight[]>;
  getFlight(id: string): Promise<Flight | undefined>;
  
  // Trains
  getTrains(origin?: string, destination?: string, trainClass?: string): Promise<Train[]>;
  getTrain(id: string): Promise<Train | undefined>;
  
  // Hotels
  getHotels(city?: string): Promise<Hotel[]>;
  getHotel(id: string): Promise<Hotel | undefined>;
  
  // Bookings
  getBookings(): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingPaymentProof(id: string, paymentProof: string): Promise<Booking | undefined>;
}

// Sample data
const sampleFlights: Flight[] = [
  {
    id: "f1",
    airline: "Garuda Indonesia",
    airlineCode: "GA",
    flightNumber: "GA410",
    origin: "CGK",
    originCity: "Jakarta",
    destination: "DPS",
    destinationCity: "Denpasar",
    departureTime: "06:00",
    arrivalTime: "08:45",
    duration: "1j 45m",
    price: 1250000,
    classType: "ekonomi",
    seatsAvailable: 45,
  },
  {
    id: "f2",
    airline: "Lion Air",
    airlineCode: "JT",
    flightNumber: "JT504",
    origin: "CGK",
    originCity: "Jakarta",
    destination: "DPS",
    destinationCity: "Denpasar",
    departureTime: "08:30",
    arrivalTime: "11:15",
    duration: "1j 45m",
    price: 850000,
    classType: "ekonomi",
    seatsAvailable: 120,
  },
  {
    id: "f3",
    airline: "Batik Air",
    airlineCode: "ID",
    flightNumber: "ID6526",
    origin: "CGK",
    originCity: "Jakarta",
    destination: "DPS",
    destinationCity: "Denpasar",
    departureTime: "10:00",
    arrivalTime: "12:45",
    duration: "1j 45m",
    price: 980000,
    classType: "ekonomi",
    seatsAvailable: 80,
  },
  {
    id: "f4",
    airline: "Citilink",
    airlineCode: "QG",
    flightNumber: "QG642",
    origin: "CGK",
    originCity: "Jakarta",
    destination: "DPS",
    destinationCity: "Denpasar",
    departureTime: "14:30",
    arrivalTime: "17:15",
    duration: "1j 45m",
    price: 750000,
    classType: "ekonomi",
    seatsAvailable: 95,
  },
  {
    id: "f5",
    airline: "Garuda Indonesia",
    airlineCode: "GA",
    flightNumber: "GA412",
    origin: "CGK",
    originCity: "Jakarta",
    destination: "DPS",
    destinationCity: "Denpasar",
    departureTime: "19:00",
    arrivalTime: "21:45",
    duration: "1j 45m",
    price: 1450000,
    classType: "bisnis",
    seatsAvailable: 24,
  },
  {
    id: "f6",
    airline: "Garuda Indonesia",
    airlineCode: "GA",
    flightNumber: "GA202",
    origin: "CGK",
    originCity: "Jakarta",
    destination: "JOG",
    destinationCity: "Yogyakarta",
    departureTime: "07:00",
    arrivalTime: "08:10",
    duration: "1j 10m",
    price: 650000,
    classType: "ekonomi",
    seatsAvailable: 60,
  },
  {
    id: "f7",
    airline: "AirAsia",
    airlineCode: "QZ",
    flightNumber: "QZ7521",
    origin: "SUB",
    originCity: "Surabaya",
    destination: "DPS",
    destinationCity: "Denpasar",
    departureTime: "09:30",
    arrivalTime: "10:20",
    duration: "50m",
    price: 450000,
    classType: "ekonomi",
    seatsAvailable: 150,
  },
  {
    id: "f8",
    airline: "Sriwijaya Air",
    airlineCode: "SJ",
    flightNumber: "SJ234",
    origin: "CGK",
    originCity: "Jakarta",
    destination: "BDO",
    destinationCity: "Bandung",
    departureTime: "11:00",
    arrivalTime: "11:50",
    duration: "50m",
    price: 380000,
    classType: "ekonomi",
    seatsAvailable: 75,
  },
];

const sampleTrains: Train[] = [
  {
    id: "t1",
    trainName: "Argo Wilis",
    trainClass: "eksekutif",
    origin: "Jakarta",
    originStation: "Gambir",
    destination: "Surabaya",
    destinationStation: "Gubeng",
    departureTime: "06:30",
    arrivalTime: "15:45",
    duration: "9j 15m",
    price: 650000,
    seatsAvailable: 200,
  },
  {
    id: "t2",
    trainName: "Argo Parahyangan",
    trainClass: "eksekutif",
    origin: "Jakarta",
    originStation: "Gambir",
    destination: "Bandung",
    destinationStation: "Bandung",
    departureTime: "07:00",
    arrivalTime: "09:50",
    duration: "2j 50m",
    price: 150000,
    seatsAvailable: 300,
  },
  {
    id: "t3",
    trainName: "Taksaka",
    trainClass: "eksekutif",
    origin: "Jakarta",
    originStation: "Gambir",
    destination: "Yogyakarta",
    destinationStation: "Tugu",
    departureTime: "08:00",
    arrivalTime: "15:30",
    duration: "7j 30m",
    price: 450000,
    seatsAvailable: 250,
  },
  {
    id: "t4",
    trainName: "Gajayana",
    trainClass: "eksekutif",
    origin: "Jakarta",
    originStation: "Gambir",
    destination: "Malang",
    destinationStation: "Kota Baru",
    departureTime: "17:00",
    arrivalTime: "06:00",
    duration: "13j",
    price: 550000,
    seatsAvailable: 180,
  },
  {
    id: "t5",
    trainName: "Sancaka",
    trainClass: "bisnis",
    origin: "Surabaya",
    originStation: "Gubeng",
    destination: "Yogyakarta",
    destinationStation: "Tugu",
    departureTime: "09:00",
    arrivalTime: "14:00",
    duration: "5j",
    price: 250000,
    seatsAvailable: 350,
  },
  {
    id: "t6",
    trainName: "Lodaya",
    trainClass: "ekonomi",
    origin: "Bandung",
    originStation: "Bandung",
    destination: "Solo",
    destinationStation: "Balapan",
    departureTime: "10:30",
    arrivalTime: "19:00",
    duration: "8j 30m",
    price: 180000,
    seatsAvailable: 400,
  },
  {
    id: "t7",
    trainName: "Argo Bromo Anggrek",
    trainClass: "eksekutif",
    origin: "Jakarta",
    originStation: "Gambir",
    destination: "Surabaya",
    destinationStation: "Pasar Turi",
    departureTime: "20:00",
    arrivalTime: "05:00",
    duration: "9j",
    price: 700000,
    seatsAvailable: 220,
  },
  {
    id: "t8",
    trainName: "Harina",
    trainClass: "eksekutif",
    origin: "Bandung",
    originStation: "Bandung",
    destination: "Semarang",
    destinationStation: "Tawang",
    departureTime: "12:00",
    arrivalTime: "18:30",
    duration: "6j 30m",
    price: 280000,
    seatsAvailable: 280,
  },
];

const sampleHotels: Hotel[] = [
  {
    id: "h1",
    name: "Grand Hyatt Jakarta",
    city: "Jakarta",
    address: "Jl. M.H. Thamrin Kav. 28-30",
    rating: 5,
    reviewCount: 2450,
    pricePerNight: 2500000,
    roomType: "Deluxe Room - King Bed",
    amenities: "WiFi,Breakfast,Gym,Pool,Spa",
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop",
  },
  {
    id: "h2",
    name: "The Ritz-Carlton Jakarta",
    city: "Jakarta",
    address: "Jl. DR. Ide Anak Agung Gde Agung Kav. E.1.1",
    rating: 5,
    reviewCount: 1890,
    pricePerNight: 3200000,
    roomType: "Club Room - City View",
    amenities: "WiFi,Breakfast,Gym,Pool,Spa,Lounge",
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=400&fit=crop",
  },
  {
    id: "h3",
    name: "AYANA Resort Bali",
    city: "Denpasar",
    address: "Jl. Karang Mas Sejahtera, Jimbaran",
    rating: 5,
    reviewCount: 3200,
    pricePerNight: 2800000,
    roomType: "Ocean View Room",
    amenities: "WiFi,Breakfast,Pool,Beach,Spa",
    imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=400&fit=crop",
  },
  {
    id: "h4",
    name: "Padma Resort Ubud",
    city: "Denpasar",
    address: "Banjar Carik, Puhu, Payangan",
    rating: 5,
    reviewCount: 1650,
    pricePerNight: 2200000,
    roomType: "Premier Room - Valley View",
    amenities: "WiFi,Breakfast,Pool,Spa,Yoga",
    imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=400&fit=crop",
  },
  {
    id: "h5",
    name: "The Trans Luxury Hotel",
    city: "Bandung",
    address: "Jl. Gatot Subroto No. 289",
    rating: 5,
    reviewCount: 2100,
    pricePerNight: 1800000,
    roomType: "Deluxe Room",
    amenities: "WiFi,Breakfast,Gym,Pool,Spa",
    imageUrl: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=400&fit=crop",
  },
  {
    id: "h6",
    name: "Sheraton Yogyakarta",
    city: "Yogyakarta",
    address: "Jl. Laksda Adisucipto Km 8.5",
    rating: 4,
    reviewCount: 1450,
    pricePerNight: 1200000,
    roomType: "Deluxe Room",
    amenities: "WiFi,Breakfast,Gym,Pool",
    imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=400&fit=crop",
  },
  {
    id: "h7",
    name: "JW Marriott Surabaya",
    city: "Surabaya",
    address: "Jl. Embong Malang No. 85-89",
    rating: 5,
    reviewCount: 1780,
    pricePerNight: 1600000,
    roomType: "Executive Room",
    amenities: "WiFi,Breakfast,Gym,Pool,Lounge",
    imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=400&fit=crop",
  },
  {
    id: "h8",
    name: "Santika Premiere Malang",
    city: "Malang",
    address: "Jl. Letjen Sutoyo No. 79",
    rating: 4,
    reviewCount: 890,
    pricePerNight: 850000,
    roomType: "Superior Room",
    amenities: "WiFi,Breakfast,Pool",
    imageUrl: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&h=400&fit=crop",
  },
];

function generateBookingCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "NT";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private flights: Map<string, Flight>;
  private trains: Map<string, Train>;
  private hotels: Map<string, Hotel>;
  private bookings: Map<string, Booking>;

  constructor() {
    this.users = new Map();
    this.flights = new Map();
    this.trains = new Map();
    this.hotels = new Map();
    this.bookings = new Map();

    // Initialize with sample data
    sampleFlights.forEach((flight) => this.flights.set(flight.id, flight));
    sampleTrains.forEach((train) => this.trains.set(train.id, train));
    sampleHotels.forEach((hotel) => this.hotels.set(hotel.id, hotel));
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Flights
  async getFlights(origin?: string, destination?: string, classType?: string): Promise<Flight[]> {
    let flights = Array.from(this.flights.values());
    
    if (origin) {
      flights = flights.filter((f) => 
        f.originCity.toLowerCase().includes(origin.toLowerCase()) ||
        f.origin.toLowerCase().includes(origin.toLowerCase())
      );
    }
    if (destination) {
      flights = flights.filter((f) => 
        f.destinationCity.toLowerCase().includes(destination.toLowerCase()) ||
        f.destination.toLowerCase().includes(destination.toLowerCase())
      );
    }
    if (classType) {
      flights = flights.filter((f) => f.classType.toLowerCase() === classType.toLowerCase());
    }
    
    return flights;
  }

  async getFlight(id: string): Promise<Flight | undefined> {
    return this.flights.get(id);
  }

  // Trains
  async getTrains(origin?: string, destination?: string, trainClass?: string): Promise<Train[]> {
    let trains = Array.from(this.trains.values());
    
    if (origin) {
      trains = trains.filter((t) => 
        t.origin.toLowerCase().includes(origin.toLowerCase()) ||
        t.originStation.toLowerCase().includes(origin.toLowerCase())
      );
    }
    if (destination) {
      trains = trains.filter((t) => 
        t.destination.toLowerCase().includes(destination.toLowerCase()) ||
        t.destinationStation.toLowerCase().includes(destination.toLowerCase())
      );
    }
    if (trainClass) {
      trains = trains.filter((t) => t.trainClass.toLowerCase() === trainClass.toLowerCase());
    }
    
    return trains;
  }

  async getTrain(id: string): Promise<Train | undefined> {
    return this.trains.get(id);
  }

  // Hotels
  async getHotels(city?: string): Promise<Hotel[]> {
    let hotels = Array.from(this.hotels.values());
    
    if (city) {
      hotels = hotels.filter((h) => 
        h.city.toLowerCase().includes(city.toLowerCase())
      );
    }
    
    return hotels;
  }

  async getHotel(id: string): Promise<Hotel | undefined> {
    return this.hotels.get(id);
  }

  // Bookings
  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const bookingCode = generateBookingCode();
    const booking: Booking = {
      ...insertBooking,
      id,
      bookingCode,
      createdAt: new Date(),
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async updateBookingPaymentProof(id: string, paymentProof: string): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (booking) {
      booking.paymentProof = paymentProof;
      booking.status = "paid";
      this.bookings.set(id, booking);
    }
    return booking;
  }
}

export const storage = new MemStorage();
