import { useState } from "react";
import { useLocation } from "wouter";
import { Plane, Train, Building2, Calendar, Users, ArrowRightLeft, Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const cities = [
  "Jakarta", "Surabaya", "Bandung", "Medan", "Semarang", 
  "Makassar", "Palembang", "Yogyakarta", "Denpasar", "Malang"
];

export function HeroSection() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("pesawat");

  // Flight form state
  const [flightOrigin, setFlightOrigin] = useState("");
  const [flightDestination, setFlightDestination] = useState("");
  const [flightDate, setFlightDate] = useState("");
  const [flightPassengers, setFlightPassengers] = useState("1");
  const [flightClass, setFlightClass] = useState("ekonomi");

  // Train form state
  const [trainOrigin, setTrainOrigin] = useState("");
  const [trainDestination, setTrainDestination] = useState("");
  const [trainDate, setTrainDate] = useState("");
  const [trainPassengers, setTrainPassengers] = useState("1");
  const [trainClass, setTrainClass] = useState("eksekutif");

  // Hotel form state
  const [hotelCity, setHotelCity] = useState("");
  const [hotelCheckIn, setHotelCheckIn] = useState("");
  const [hotelCheckOut, setHotelCheckOut] = useState("");
  const [hotelRooms, setHotelRooms] = useState("1");
  const [hotelGuests, setHotelGuests] = useState("2");

  const handleFlightSearch = () => {
    const params = new URLSearchParams({
      origin: flightOrigin,
      destination: flightDestination,
      date: flightDate,
      passengers: flightPassengers,
      class: flightClass,
    });
    navigate(`/pesawat/search?${params.toString()}`);
  };

  const handleTrainSearch = () => {
    const params = new URLSearchParams({
      origin: trainOrigin,
      destination: trainDestination,
      date: trainDate,
      passengers: trainPassengers,
      class: trainClass,
    });
    navigate(`/kereta/search?${params.toString()}`);
  };

  const handleHotelSearch = () => {
    const params = new URLSearchParams({
      city: hotelCity,
      checkIn: hotelCheckIn,
      checkOut: hotelCheckOut,
      rooms: hotelRooms,
      guests: hotelGuests,
    });
    navigate(`/hotel/search?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-800 py-16 md:py-24">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-white" />
        <div className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-white" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-white" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="mb-10 text-center">
          <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl lg:text-5xl" data-testid="text-hero-title">
            Satu Platform untuk{" "}
            <span className="relative inline-block">
              Semua Perjalananmu
              <span className="absolute -bottom-2 left-0 h-1 w-full bg-white/40 rounded" />
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/90" data-testid="text-hero-subtitle">
            Pesan tiket pesawat, kereta api, dan hotel dengan mudah, cepat, dan harga terbaik. 
            Mulai perjalanan impianmu sekarang!
          </p>
        </div>

        {/* Search Tabs */}
        <Card className="mx-auto max-w-4xl overflow-hidden border-0 shadow-2xl">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid h-auto w-full grid-cols-3 gap-0 rounded-none bg-muted/50 p-0">
              <TabsTrigger
                value="pesawat"
                className="flex items-center gap-2 rounded-none border-b-2 border-transparent py-4 data-[state=active]:border-primary data-[state=active]:bg-background data-[state=active]:shadow-none"
                data-testid="tab-pesawat"
              >
                <Plane className="h-4 w-4" />
                <span className="hidden sm:inline">Pesawat</span>
              </TabsTrigger>
              <TabsTrigger
                value="kereta"
                className="flex items-center gap-2 rounded-none border-b-2 border-transparent py-4 data-[state=active]:border-primary data-[state=active]:bg-background data-[state=active]:shadow-none"
                data-testid="tab-kereta"
              >
                <Train className="h-4 w-4" />
                <span className="hidden sm:inline">Kereta Api</span>
              </TabsTrigger>
              <TabsTrigger
                value="hotel"
                className="flex items-center gap-2 rounded-none border-b-2 border-transparent py-4 data-[state=active]:border-primary data-[state=active]:bg-background data-[state=active]:shadow-none"
                data-testid="tab-hotel"
              >
                <Building2 className="h-4 w-4" />
                <span className="hidden sm:inline">Hotel</span>
              </TabsTrigger>
            </TabsList>

            {/* Flight Search Form */}
            <TabsContent value="pesawat" className="p-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label htmlFor="flight-origin" className="text-sm font-medium">
                    <MapPin className="mr-1 inline h-3 w-3" />
                    Kota Asal
                  </Label>
                  <Select value={flightOrigin} onValueChange={setFlightOrigin}>
                    <SelectTrigger id="flight-origin" data-testid="select-flight-origin">
                      <SelectValue placeholder="Pilih kota asal" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="flight-dest" className="text-sm font-medium">
                    <MapPin className="mr-1 inline h-3 w-3" />
                    Kota Tujuan
                  </Label>
                  <Select value={flightDestination} onValueChange={setFlightDestination}>
                    <SelectTrigger id="flight-dest" data-testid="select-flight-destination">
                      <SelectValue placeholder="Pilih kota tujuan" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="flight-date" className="text-sm font-medium">
                    <Calendar className="mr-1 inline h-3 w-3" />
                    Tanggal
                  </Label>
                  <Input
                    id="flight-date"
                    type="date"
                    value={flightDate}
                    onChange={(e) => setFlightDate(e.target.value)}
                    data-testid="input-flight-date"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label htmlFor="flight-passengers" className="text-sm font-medium">
                      <Users className="mr-1 inline h-3 w-3" />
                      Penumpang
                    </Label>
                    <Select value={flightPassengers} onValueChange={setFlightPassengers}>
                      <SelectTrigger id="flight-passengers" data-testid="select-flight-passengers">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <SelectItem key={n} value={n.toString()}>{n} Orang</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="flight-class" className="text-sm font-medium">Kelas</Label>
                    <Select value={flightClass} onValueChange={setFlightClass}>
                      <SelectTrigger id="flight-class" data-testid="select-flight-class">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ekonomi">Ekonomi</SelectItem>
                        <SelectItem value="bisnis">Bisnis</SelectItem>
                        <SelectItem value="first">First Class</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleFlightSearch} 
                className="mt-6 w-full gap-2 bg-gradient-to-r from-red-600 to-red-700"
                size="lg"
                data-testid="button-search-flight"
              >
                <Search className="h-4 w-4" />
                Cari Penerbangan
              </Button>
            </TabsContent>

            {/* Train Search Form */}
            <TabsContent value="kereta" className="p-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label htmlFor="train-origin" className="text-sm font-medium">
                    <MapPin className="mr-1 inline h-3 w-3" />
                    Stasiun Asal
                  </Label>
                  <Select value={trainOrigin} onValueChange={setTrainOrigin}>
                    <SelectTrigger id="train-origin" data-testid="select-train-origin">
                      <SelectValue placeholder="Pilih stasiun asal" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="train-dest" className="text-sm font-medium">
                    <MapPin className="mr-1 inline h-3 w-3" />
                    Stasiun Tujuan
                  </Label>
                  <Select value={trainDestination} onValueChange={setTrainDestination}>
                    <SelectTrigger id="train-dest" data-testid="select-train-destination">
                      <SelectValue placeholder="Pilih stasiun tujuan" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="train-date" className="text-sm font-medium">
                    <Calendar className="mr-1 inline h-3 w-3" />
                    Tanggal
                  </Label>
                  <Input
                    id="train-date"
                    type="date"
                    value={trainDate}
                    onChange={(e) => setTrainDate(e.target.value)}
                    data-testid="input-train-date"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label htmlFor="train-passengers" className="text-sm font-medium">
                      <Users className="mr-1 inline h-3 w-3" />
                      Penumpang
                    </Label>
                    <Select value={trainPassengers} onValueChange={setTrainPassengers}>
                      <SelectTrigger id="train-passengers" data-testid="select-train-passengers">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <SelectItem key={n} value={n.toString()}>{n} Orang</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="train-class" className="text-sm font-medium">Kelas</Label>
                    <Select value={trainClass} onValueChange={setTrainClass}>
                      <SelectTrigger id="train-class" data-testid="select-train-class">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ekonomi">Ekonomi</SelectItem>
                        <SelectItem value="bisnis">Bisnis</SelectItem>
                        <SelectItem value="eksekutif">Eksekutif</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleTrainSearch} 
                className="mt-6 w-full gap-2 bg-gradient-to-r from-red-600 to-red-700"
                size="lg"
                data-testid="button-search-train"
              >
                <Search className="h-4 w-4" />
                Cari Kereta Api
              </Button>
            </TabsContent>

            {/* Hotel Search Form */}
            <TabsContent value="hotel" className="p-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                <div className="space-y-2 lg:col-span-1">
                  <Label htmlFor="hotel-city" className="text-sm font-medium">
                    <MapPin className="mr-1 inline h-3 w-3" />
                    Kota Tujuan
                  </Label>
                  <Select value={hotelCity} onValueChange={setHotelCity}>
                    <SelectTrigger id="hotel-city" data-testid="select-hotel-city">
                      <SelectValue placeholder="Pilih kota" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hotel-checkin" className="text-sm font-medium">
                    <Calendar className="mr-1 inline h-3 w-3" />
                    Check-in
                  </Label>
                  <Input
                    id="hotel-checkin"
                    type="date"
                    value={hotelCheckIn}
                    onChange={(e) => setHotelCheckIn(e.target.value)}
                    data-testid="input-hotel-checkin"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hotel-checkout" className="text-sm font-medium">
                    <Calendar className="mr-1 inline h-3 w-3" />
                    Check-out
                  </Label>
                  <Input
                    id="hotel-checkout"
                    type="date"
                    value={hotelCheckOut}
                    onChange={(e) => setHotelCheckOut(e.target.value)}
                    data-testid="input-hotel-checkout"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hotel-rooms" className="text-sm font-medium">Kamar</Label>
                  <Select value={hotelRooms} onValueChange={setHotelRooms}>
                    <SelectTrigger id="hotel-rooms" data-testid="select-hotel-rooms">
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
                  <Label htmlFor="hotel-guests" className="text-sm font-medium">
                    <Users className="mr-1 inline h-3 w-3" />
                    Tamu
                  </Label>
                  <Select value={hotelGuests} onValueChange={setHotelGuests}>
                    <SelectTrigger id="hotel-guests" data-testid="select-hotel-guests">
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
                onClick={handleHotelSearch} 
                className="mt-6 w-full gap-2 bg-gradient-to-r from-red-600 to-red-700"
                size="lg"
                data-testid="button-search-hotel"
              >
                <Search className="h-4 w-4" />
                Cari Hotel
              </Button>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </section>
  );
}
