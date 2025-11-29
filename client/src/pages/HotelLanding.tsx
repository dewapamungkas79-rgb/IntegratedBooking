import { useState } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Building2, Calendar, Users, MapPin, Search, Star, Wifi, Car, Coffee, Shield, Clock, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const cities = [
  "Jakarta", "Surabaya", "Bandung", "Bali", "Yogyakarta",
  "Semarang", "Makassar", "Medan", "Lombok", "Malang"
];

const featuredHotels = [
  { 
    name: "Grand Hyatt Jakarta", 
    city: "Jakarta", 
    rating: 5, 
    price: "Rp 2.500.000",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop"
  },
  { 
    name: "Ayana Resort Bali", 
    city: "Bali", 
    rating: 5, 
    price: "Rp 3.200.000",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop"
  },
  { 
    name: "The Trans Luxury", 
    city: "Bandung", 
    rating: 5, 
    price: "Rp 1.800.000",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop"
  },
  { 
    name: "Sheraton Yogyakarta", 
    city: "Yogyakarta", 
    rating: 4, 
    price: "Rp 1.200.000",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop"
  },
];

export default function HotelLanding() {
  const [, navigate] = useLocation();
  const [city, setCity] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [rooms, setRooms] = useState("1");
  const [guests, setGuests] = useState("2");

  const handleSearch = () => {
    const params = new URLSearchParams({
      city,
      checkIn,
      checkOut,
      rooms,
      guests,
    });
    navigate(`/hotel/search?${params.toString()}`);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-green-700 to-teal-800 py-16 md:py-24">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-white" />
            <div className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-white" />
          </div>

          <div className="container relative mx-auto px-4">
            <div className="mb-10 text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2">
                <Building2 className="h-4 w-4 text-white" />
                <span className="text-sm font-medium text-white">Reservasi Hotel</span>
              </div>
              <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl lg:text-5xl" data-testid="text-hotel-hero-title">
                Temukan Penginapan Terbaik
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-white/90">
                Pilihan hotel dan resort terbaik dengan harga terjangkau di seluruh Indonesia
              </p>
            </div>

            {/* Search Form */}
            <Card className="mx-auto max-w-4xl border-0 shadow-2xl">
              <CardContent className="p-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                  <div className="space-y-2 lg:col-span-1">
                    <Label htmlFor="city" className="text-sm font-medium">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      Kota Tujuan
                    </Label>
                    <Select value={city} onValueChange={setCity}>
                      <SelectTrigger id="city" data-testid="select-landing-hotel-city">
                        <SelectValue placeholder="Pilih kota" />
                      </SelectTrigger>
                      <SelectContent>
                        {cities.map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="checkin" className="text-sm font-medium">
                      <Calendar className="mr-1 inline h-3 w-3" />
                      Check-in
                    </Label>
                    <Input
                      id="checkin"
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      data-testid="input-landing-hotel-checkin"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="checkout" className="text-sm font-medium">
                      <Calendar className="mr-1 inline h-3 w-3" />
                      Check-out
                    </Label>
                    <Input
                      id="checkout"
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      data-testid="input-landing-hotel-checkout"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rooms" className="text-sm font-medium">Kamar</Label>
                    <Select value={rooms} onValueChange={setRooms}>
                      <SelectTrigger id="rooms" data-testid="select-landing-hotel-rooms">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <SelectItem key={n} value={n.toString()}>{n} Kamar</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="guests" className="text-sm font-medium">
                      <Users className="mr-1 inline h-3 w-3" />
                      Tamu
                    </Label>
                    <Select value={guests} onValueChange={setGuests}>
                      <SelectTrigger id="guests" data-testid="select-landing-hotel-guests">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                          <SelectItem key={n} value={n.toString()}>{n} Tamu</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button 
                  onClick={handleSearch} 
                  className="mt-6 w-full gap-2 bg-gradient-to-r from-emerald-600 to-teal-700"
                  size="lg"
                  data-testid="button-landing-search-hotel"
                >
                  <Search className="h-4 w-4" />
                  Cari Hotel
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-0 bg-muted/30">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                    <Shield className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Garansi Harga Terbaik</h3>
                    <p className="text-sm text-muted-foreground">Jaminan harga termurah untuk setiap hotel</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 bg-muted/30">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                    <Clock className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Konfirmasi Cepat</h3>
                    <p className="text-sm text-muted-foreground">Voucher hotel dikirim dalam hitungan menit</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 bg-muted/30">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                    <Wallet className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Pembatalan Gratis</h3>
                    <p className="text-sm text-muted-foreground">Banyak hotel dengan opsi batal gratis</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Hotels */}
        <section className="bg-muted/30 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 text-center text-2xl font-bold" data-testid="text-featured-hotels-title">
              Hotel Pilihan
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredHotels.map((hotel, index) => (
                <Card key={index} className="group cursor-pointer overflow-hidden border-0 hover-elevate" data-testid={`card-hotel-featured-${index}`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="mb-1 flex items-center gap-1">
                        {Array.from({ length: hotel.rating }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <h3 className="font-semibold text-white">{hotel.name}</h3>
                      <p className="text-sm text-white/80">{hotel.city}</p>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Badge variant="outline" className="gap-1 text-xs">
                          <Wifi className="h-3 w-3" />
                          WiFi
                        </Badge>
                        <Badge variant="outline" className="gap-1 text-xs">
                          <Coffee className="h-3 w-3" />
                          Sarapan
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">per malam</p>
                        <p className="font-bold text-emerald-600">{hotel.price}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
