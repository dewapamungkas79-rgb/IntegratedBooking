import { useState } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Plane, Calendar, Users, MapPin, Search, Shield, Clock, Wallet, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const cities = [
  "Jakarta", "Surabaya", "Bandung", "Medan", "Semarang", 
  "Makassar", "Palembang", "Yogyakarta", "Denpasar", "Malang"
];

const popularRoutes = [
  { from: "Jakarta", to: "Bali", price: "Rp 850.000", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop" },
  { from: "Jakarta", to: "Yogyakarta", price: "Rp 450.000", image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=400&h=300&fit=crop" },
  { from: "Surabaya", to: "Bali", price: "Rp 350.000", image: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=400&h=300&fit=crop" },
  { from: "Jakarta", to: "Lombok", price: "Rp 950.000", image: "https://images.unsplash.com/photo-1570789210967-2cac24ba7db6?w=400&h=300&fit=crop" },
];

export default function FlightLanding() {
  const [, navigate] = useLocation();
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [classType, setClassType] = useState("ekonomi");

  const handleSearch = () => {
    const params = new URLSearchParams({
      origin,
      destination,
      date,
      passengers,
      class: classType,
    });
    navigate(`/pesawat/search?${params.toString()}`);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-800 py-16 md:py-24">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-white" />
            <div className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-white" />
          </div>

          <div className="container relative mx-auto px-4">
            <div className="mb-10 text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2">
                <Plane className="h-4 w-4 text-white" />
                <span className="text-sm font-medium text-white">Tiket Pesawat</span>
              </div>
              <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl lg:text-5xl" data-testid="text-flight-hero-title">
                Terbang ke Destinasi Impianmu
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-white/90">
                Temukan penerbangan terbaik dengan harga terjangkau ke seluruh Indonesia
              </p>
            </div>

            {/* Search Form */}
            <Card className="mx-auto max-w-4xl border-0 shadow-2xl">
              <CardContent className="p-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-2">
                    <Label htmlFor="origin" className="text-sm font-medium">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      Kota Asal
                    </Label>
                    <Select value={origin} onValueChange={setOrigin}>
                      <SelectTrigger id="origin" data-testid="select-landing-flight-origin">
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
                    <Label htmlFor="dest" className="text-sm font-medium">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      Kota Tujuan
                    </Label>
                    <Select value={destination} onValueChange={setDestination}>
                      <SelectTrigger id="dest" data-testid="select-landing-flight-destination">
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
                    <Label htmlFor="date" className="text-sm font-medium">
                      <Calendar className="mr-1 inline h-3 w-3" />
                      Tanggal
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      data-testid="input-landing-flight-date"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label htmlFor="passengers" className="text-sm font-medium">
                        <Users className="mr-1 inline h-3 w-3" />
                        Penumpang
                      </Label>
                      <Select value={passengers} onValueChange={setPassengers}>
                        <SelectTrigger id="passengers" data-testid="select-landing-flight-passengers">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                            <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="class" className="text-sm font-medium">Kelas</Label>
                      <Select value={classType} onValueChange={setClassType}>
                        <SelectTrigger id="class" data-testid="select-landing-flight-class">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ekonomi">Ekonomi</SelectItem>
                          <SelectItem value="bisnis">Bisnis</SelectItem>
                          <SelectItem value="first">First</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handleSearch} 
                  className="mt-6 w-full gap-2 bg-gradient-to-r from-red-600 to-red-700"
                  size="lg"
                  data-testid="button-landing-search-flight"
                >
                  <Search className="h-4 w-4" />
                  Cari Penerbangan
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
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Pembayaran Aman</h3>
                    <p className="text-sm text-muted-foreground">Transaksi dijamin aman dengan enkripsi terbaik</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 bg-muted/30">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Konfirmasi Instan</h3>
                    <p className="text-sm text-muted-foreground">E-tiket langsung dikirim setelah pembayaran</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 bg-muted/30">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Wallet className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Harga Terbaik</h3>
                    <p className="text-sm text-muted-foreground">Jaminan harga termurah untuk semua rute</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Popular Routes */}
        <section className="bg-muted/30 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 text-center text-2xl font-bold" data-testid="text-popular-routes-title">
              Rute Penerbangan Populer
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {popularRoutes.map((route, index) => (
                <Card key={index} className="group cursor-pointer overflow-hidden border-0 hover-elevate" data-testid={`card-route-${index}`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={route.image}
                      alt={`${route.from} - ${route.to}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="flex items-center gap-2 text-white">
                        <span className="font-semibold">{route.from}</span>
                        <ArrowRightLeft className="h-4 w-4" />
                        <span className="font-semibold">{route.to}</span>
                      </div>
                      <p className="text-sm text-white/80">Mulai dari {route.price}</p>
                    </div>
                  </div>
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
