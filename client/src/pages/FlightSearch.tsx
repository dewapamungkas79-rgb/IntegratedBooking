import { useState, useMemo } from "react";
import { useLocation, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Plane, Clock, ArrowRight, Filter, SortAsc, ChevronDown, Users, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { useQuery } from "@tanstack/react-query";
import type { Flight } from "@shared/schema";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
};

export default function FlightSearch() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split("?")[1] || "");
  const origin = searchParams.get("origin") || "";
  const destination = searchParams.get("destination") || "";
  const date = searchParams.get("date") || "";
  const passengers = parseInt(searchParams.get("passengers") || "1");
  const classType = searchParams.get("class") || "ekonomi";

  const [sortBy, setSortBy] = useState("price");
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(5000000);
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);

  const { data: flights = [], isLoading } = useQuery<Flight[]>({
    queryKey: ["/api/flights", origin, destination, date, classType],
  });

  const airlines = useMemo(() => {
    const uniqueAirlines = [...new Set(flights.map((f) => f.airline))];
    return uniqueAirlines;
  }, [flights]);

  const filteredFlights = useMemo(() => {
    let result = flights.filter((flight) => {
      if (selectedAirlines.length > 0 && !selectedAirlines.includes(flight.airline)) {
        return false;
      }
      if (flight.price > maxPrice) {
        return false;
      }
      if (selectedTimes.length > 0) {
        const hour = parseInt(flight.departureTime.split(":")[0]);
        const timeCategory = hour < 6 ? "dini" : hour < 12 ? "pagi" : hour < 18 ? "siang" : "malam";
        if (!selectedTimes.includes(timeCategory)) {
          return false;
        }
      }
      return true;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case "price":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "departure":
          return a.departureTime.localeCompare(b.departureTime);
        case "duration":
          return a.duration.localeCompare(b.duration);
        default:
          return 0;
      }
    });

    return result;
  }, [flights, selectedAirlines, maxPrice, selectedTimes, sortBy]);

  const toggleAirline = (airline: string) => {
    setSelectedAirlines((prev) =>
      prev.includes(airline) ? prev.filter((a) => a !== airline) : [...prev, airline]
    );
  };

  const toggleTime = (time: string) => {
    setSelectedTimes((prev) =>
      prev.includes(time) ? prev.filter((t) => t !== time) : [...prev, time]
    );
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Price Filter */}
      <div className="space-y-4">
        <h3 className="font-semibold">Harga Maksimal</h3>
        <div className="space-y-2">
          <Slider
            value={[maxPrice]}
            onValueChange={(value) => setMaxPrice(value[0])}
            max={5000000}
            min={500000}
            step={100000}
            data-testid="slider-max-price"
          />
          <p className="text-sm text-muted-foreground">{formatPrice(maxPrice)}</p>
        </div>
      </div>

      {/* Airline Filter */}
      <div className="space-y-3">
        <h3 className="font-semibold">Maskapai</h3>
        {airlines.map((airline) => (
          <div key={airline} className="flex items-center space-x-2">
            <Checkbox
              id={`airline-${airline}`}
              checked={selectedAirlines.includes(airline)}
              onCheckedChange={() => toggleAirline(airline)}
              data-testid={`checkbox-airline-${airline.toLowerCase().replace(/\s/g, "-")}`}
            />
            <Label htmlFor={`airline-${airline}`} className="text-sm cursor-pointer">
              {airline}
            </Label>
          </div>
        ))}
      </div>

      {/* Time Filter */}
      <div className="space-y-3">
        <h3 className="font-semibold">Waktu Keberangkatan</h3>
        {[
          { id: "dini", label: "Dini Hari (00:00 - 06:00)" },
          { id: "pagi", label: "Pagi (06:00 - 12:00)" },
          { id: "siang", label: "Siang (12:00 - 18:00)" },
          { id: "malam", label: "Malam (18:00 - 24:00)" },
        ].map((time) => (
          <div key={time.id} className="flex items-center space-x-2">
            <Checkbox
              id={`time-${time.id}`}
              checked={selectedTimes.includes(time.id)}
              onCheckedChange={() => toggleTime(time.id)}
              data-testid={`checkbox-time-${time.id}`}
            />
            <Label htmlFor={`time-${time.id}`} className="text-sm cursor-pointer">
              {time.label}
            </Label>
          </div>
        ))}
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setSelectedAirlines([]);
          setMaxPrice(5000000);
          setSelectedTimes([]);
        }}
        data-testid="button-reset-filters"
      >
        Reset Filter
      </Button>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-muted/30">
        {/* Search Summary */}
        <div className="border-b bg-background py-4">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <Badge variant="secondary" className="gap-1">
                <Plane className="h-3 w-3" />
                Pesawat
              </Badge>
              <span className="font-medium">{origin || "Semua"}</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">{destination || "Semua"}</span>
              {date && (
                <>
                  <span className="text-muted-foreground">|</span>
                  <span>{new Date(date).toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</span>
                </>
              )}
              <span className="text-muted-foreground">|</span>
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {passengers} Penumpang
              </span>
              <span className="text-muted-foreground">|</span>
              <span className="capitalize">{classType}</span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col gap-6 lg:flex-row">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden w-64 flex-shrink-0 lg:block">
              <Card>
                <CardContent className="p-4">
                  <h2 className="mb-4 flex items-center gap-2 font-semibold">
                    <Filter className="h-4 w-4" />
                    Filter
                  </h2>
                  <FilterContent />
                </CardContent>
              </Card>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Sort & Mobile Filter */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground" data-testid="text-results-count">
                  {isLoading ? "Mencari..." : `${filteredFlights.length} penerbangan ditemukan`}
                </p>

                <div className="flex items-center gap-2">
                  {/* Mobile Filter */}
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm" className="lg:hidden" data-testid="button-mobile-filter">
                        <Filter className="mr-2 h-4 w-4" />
                        Filter
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                      <SheetHeader>
                        <SheetTitle>Filter</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterContent />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]" data-testid="select-sort">
                      <SortAsc className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Urutkan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="price">Harga Terendah</SelectItem>
                      <SelectItem value="price-desc">Harga Tertinggi</SelectItem>
                      <SelectItem value="departure">Keberangkatan</SelectItem>
                      <SelectItem value="duration">Durasi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Results */}
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : filteredFlights.length === 0 ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Plane className="mb-4 h-12 w-12 text-muted-foreground" />
                    <h3 className="mb-2 text-lg font-semibold">Tidak ada penerbangan</h3>
                    <p className="text-center text-sm text-muted-foreground">
                      Coba ubah filter atau tanggal pencarian Anda
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {filteredFlights.map((flight) => (
                    <Card key={flight.id} className="overflow-hidden hover-elevate" data-testid={`card-flight-${flight.id}`}>
                      <CardContent className="p-0">
                        <div className="flex flex-col md:flex-row">
                          {/* Flight Info */}
                          <div className="flex-1 p-4 md:p-6">
                            <div className="mb-3 flex items-center gap-2">
                              <div className="flex h-8 w-8 items-center justify-center rounded bg-muted">
                                <Plane className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="font-semibold">{flight.airline}</p>
                                <p className="text-xs text-muted-foreground">
                                  {flight.airlineCode} {flight.flightNumber}
                                </p>
                              </div>
                              <Badge variant="outline" className="ml-auto capitalize">
                                {flight.classType}
                              </Badge>
                            </div>

                            <div className="flex items-center gap-4">
                              <div className="text-center">
                                <p className="text-xl font-bold">{flight.departureTime}</p>
                                <p className="text-sm text-muted-foreground">{flight.originCity}</p>
                                <p className="text-xs text-muted-foreground">{flight.origin}</p>
                              </div>

                              <div className="flex flex-1 flex-col items-center">
                                <p className="text-xs text-muted-foreground">{flight.duration}</p>
                                <div className="my-1 flex w-full items-center">
                                  <div className="h-px flex-1 bg-border" />
                                  <Plane className="mx-2 h-4 w-4 rotate-90 text-primary" />
                                  <div className="h-px flex-1 bg-border" />
                                </div>
                                <p className="text-xs text-muted-foreground">Langsung</p>
                              </div>

                              <div className="text-center">
                                <p className="text-xl font-bold">{flight.arrivalTime}</p>
                                <p className="text-sm text-muted-foreground">{flight.destinationCity}</p>
                                <p className="text-xs text-muted-foreground">{flight.destination}</p>
                              </div>
                            </div>
                          </div>

                          {/* Price & Action */}
                          <div className="flex flex-row items-center justify-between gap-4 border-t bg-muted/30 p-4 md:w-48 md:flex-col md:justify-center md:border-l md:border-t-0">
                            <div className="text-left md:text-center">
                              <p className="text-xs text-muted-foreground">Mulai dari</p>
                              <p className="text-xl font-bold text-primary" data-testid={`text-price-${flight.id}`}>
                                {formatPrice(flight.price)}
                              </p>
                              <p className="text-xs text-muted-foreground">/orang</p>
                            </div>
                            <Link href={`/booking/flight/${flight.id}?passengers=${passengers}`}>
                              <Button className="gap-2" data-testid={`button-select-${flight.id}`}>
                                Pilih
                                <ArrowRight className="h-4 w-4" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
