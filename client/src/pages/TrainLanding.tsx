import { useState } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Train, Calendar, Users, MapPin, Search, Shield, Clock, Wallet, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const stations = [
  "Jakarta", "Surabaya", "Bandung", "Semarang", "Yogyakarta",
  "Solo", "Malang", "Cirebon", "Purwokerto", "Madiun"
];

const popularRoutes = [
  { from: "Jakarta", to: "Bandung", price: "Rp 150.000", duration: "3 jam" },
  { from: "Jakarta", to: "Yogyakarta", price: "Rp 350.000", duration: "7 jam" },
  { from: "Surabaya", to: "Malang", price: "Rp 80.000", duration: "2 jam" },
  { from: "Jakarta", to: "Surabaya", price: "Rp 450.000", duration: "9 jam" },
];

export default function TrainLanding() {
  const [, navigate] = useLocation();
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [trainClass, setTrainClass] = useState("eksekutif");

  const handleSearch = () => {
    const params = new URLSearchParams({
      origin,
      destination,
      date,
      passengers,
      class: trainClass,
    });
    navigate(`/kereta/search?${params.toString()}`);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 py-16 md:py-24">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-white" />
            <div className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-white" />
          </div>

          <div className="container relative mx-auto px-4">
            <div className="mb-10 text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2">
                <Train className="h-4 w-4 text-white" />
                <span className="text-sm font-medium text-white">Tiket Kereta Api</span>
              </div>
              <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl lg:text-5xl" data-testid="text-train-hero-title">
                Perjalanan Nyaman dengan Kereta
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-white/90">
                Nikmati perjalanan darat yang nyaman dan pemandangan indah sepanjang perjalanan
              </p>
            </div>

            {/* Search Form */}
            <Card className="mx-auto max-w-4xl border-0 shadow-2xl">
              <CardContent className="p-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-2">
                    <Label htmlFor="origin" className="text-sm font-medium">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      Stasiun Asal
                    </Label>
                    <Select value={origin} onValueChange={setOrigin}>
                      <SelectTrigger id="origin" data-testid="select-landing-train-origin">
                        <SelectValue placeholder="Pilih stasiun asal" />
                      </SelectTrigger>
                      <SelectContent>
                        {stations.map((station) => (
                          <SelectItem key={station} value={station}>{station}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dest" className="text-sm font-medium">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      Stasiun Tujuan
                    </Label>
                    <Select value={destination} onValueChange={setDestination}>
                      <SelectTrigger id="dest" data-testid="select-landing-train-destination">
                        <SelectValue placeholder="Pilih stasiun tujuan" />
                      </SelectTrigger>
                      <SelectContent>
                        {stations.map((station) => (
                          <SelectItem key={station} value={station}>{station}</SelectItem>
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
                      data-testid="input-landing-train-date"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label htmlFor="passengers" className="text-sm font-medium">
                        <Users className="mr-1 inline h-3 w-3" />
                        Penumpang
                      </Label>
                      <Select value={passengers} onValueChange={setPassengers}>
                        <SelectTrigger id="passengers" data-testid="select-landing-train-passengers">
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
                      <Select value={trainClass} onValueChange={setTrainClass}>
                        <SelectTrigger id="class" data-testid="select-landing-train-class">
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
                  onClick={handleSearch} 
                  className="mt-6 w-full gap-2 bg-gradient-to-r from-blue-600 to-indigo-700"
                  size="lg"
                  data-testid="button-landing-search-train"
                >
                  <Search className="h-4 w-4" />
                  Cari Kereta Api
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
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <Shield className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Tiket Resmi KAI</h3>
                    <p className="text-sm text-muted-foreground">Terhubung langsung dengan sistem PT KAI</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 bg-muted/30">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Jadwal Real-time</h3>
                    <p className="text-sm text-muted-foreground">Informasi jadwal selalu terupdate</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 bg-muted/30">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <Wallet className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Tanpa Biaya Admin</h3>
                    <p className="text-sm text-muted-foreground">Harga tiket sesuai harga resmi</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Popular Routes */}
        <section className="bg-muted/30 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 text-center text-2xl font-bold" data-testid="text-popular-train-routes-title">
              Rute Kereta Populer
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {popularRoutes.map((route, index) => (
                <Card key={index} className="group cursor-pointer border hover-elevate" data-testid={`card-train-route-${index}`}>
                  <CardContent className="p-6">
                    <div className="mb-4 flex items-center justify-center gap-2">
                      <Train className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="mb-2 flex items-center justify-center gap-2 text-center">
                      <span className="font-semibold">{route.from}</span>
                      <ArrowRightLeft className="h-4 w-4 text-muted-foreground" />
                      <span className="font-semibold">{route.to}</span>
                    </div>
                    <p className="text-center text-sm text-muted-foreground">{route.duration}</p>
                    <p className="mt-2 text-center text-lg font-bold text-blue-600">
                      {route.price}
                    </p>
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
