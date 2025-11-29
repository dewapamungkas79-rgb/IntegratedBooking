import { useState, useMemo } from "react";
import { useLocation, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Building2, Star, MapPin, Wifi, Car, Coffee, Dumbbell, Filter, SortAsc, Users, Loader2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { useQuery } from "@tanstack/react-query";
import type { Hotel } from "@shared/schema";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
};

const amenityIcons: Record<string, any> = {
  WiFi: Wifi,
  Parking: Car,
  Breakfast: Coffee,
  Gym: Dumbbell,
};

export default function HotelSearch() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split("?")[1] || "");
  const city = searchParams.get("city") || "";
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const rooms = parseInt(searchParams.get("rooms") || "1");
  const guests = parseInt(searchParams.get("guests") || "2");

  const [sortBy, setSortBy] = useState("price");
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
  const [maxPrice, setMaxPrice] = useState(3000000);

  const { data: hotels = [], isLoading } = useQuery<Hotel[]>({
    queryKey: ["/api/hotels", city],
  });

  const filteredHotels = useMemo(() => {
    let result = hotels.filter((hotel) => {
      if (selectedRatings.length > 0 && !selectedRatings.includes(hotel.rating)) {
        return false;
      }
      if (hotel.pricePerNight > maxPrice) {
        return false;
      }
      return true;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case "price":
          return a.pricePerNight - b.pricePerNight;
        case "price-desc":
          return b.pricePerNight - a.pricePerNight;
        case "rating":
          return b.rating - a.rating;
        case "reviews":
          return b.reviewCount - a.reviewCount;
        default:
          return 0;
      }
    });

    return result;
  }, [hotels, selectedRatings, maxPrice, sortBy]);

  const toggleRating = (rating: number) => {
    setSelectedRatings((prev) =>
      prev.includes(rating) ? prev.filter((r) => r !== rating) : [...prev, rating]
    );
  };

  const FilterContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="font-semibold">Harga Maksimal per Malam</h3>
        <div className="space-y-2">
          <Slider
            value={[maxPrice]}
            onValueChange={(value) => setMaxPrice(value[0])}
            max={3000000}
            min={200000}
            step={100000}
            data-testid="slider-hotel-max-price"
          />
          <p className="text-sm text-muted-foreground">{formatPrice(maxPrice)}</p>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold">Rating Bintang</h3>
        {[5, 4, 3, 2, 1].map((rating) => (
          <div key={rating} className="flex items-center space-x-2">
            <Checkbox
              id={`rating-${rating}`}
              checked={selectedRatings.includes(rating)}
              onCheckedChange={() => toggleRating(rating)}
              data-testid={`checkbox-rating-${rating}`}
            />
            <Label htmlFor={`rating-${rating}`} className="flex cursor-pointer items-center gap-1 text-sm">
              {Array.from({ length: rating }).map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              ))}
            </Label>
          </div>
        ))}
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setSelectedRatings([]);
          setMaxPrice(3000000);
        }}
        data-testid="button-reset-hotel-filters"
      >
        Reset Filter
      </Button>
    </div>
  );

  const nights = checkIn && checkOut
    ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 1;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-muted/30">
        <div className="border-b bg-background py-4">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <Badge variant="secondary" className="gap-1">
                <Building2 className="h-3 w-3" />
                Hotel
              </Badge>
              <span className="font-medium">{city || "Semua Kota"}</span>
              {checkIn && checkOut && (
                <>
                  <span className="text-muted-foreground">|</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(checkIn).toLocaleDateString("id-ID", { day: "numeric", month: "short" })} - {new Date(checkOut).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}
                  </span>
                  <span className="text-muted-foreground">({nights} malam)</span>
                </>
              )}
              <span className="text-muted-foreground">|</span>
              <span>{rooms} Kamar</span>
              <span className="text-muted-foreground">|</span>
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {guests} Tamu
              </span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col gap-6 lg:flex-row">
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

            <div className="flex-1">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground" data-testid="text-hotel-results-count">
                  {isLoading ? "Mencari..." : `${filteredHotels.length} hotel ditemukan`}
                </p>

                <div className="flex items-center gap-2">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm" className="lg:hidden" data-testid="button-hotel-mobile-filter">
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
                    <SelectTrigger className="w-[180px]" data-testid="select-hotel-sort">
                      <SortAsc className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Urutkan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="price">Harga Terendah</SelectItem>
                      <SelectItem value="price-desc">Harga Tertinggi</SelectItem>
                      <SelectItem value="rating">Rating Tertinggi</SelectItem>
                      <SelectItem value="reviews">Ulasan Terbanyak</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : filteredHotels.length === 0 ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Building2 className="mb-4 h-12 w-12 text-muted-foreground" />
                    <h3 className="mb-2 text-lg font-semibold">Tidak ada hotel</h3>
                    <p className="text-center text-sm text-muted-foreground">
                      Coba ubah filter atau tanggal pencarian Anda
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {filteredHotels.map((hotel) => (
                    <Card key={hotel.id} className="overflow-hidden hover-elevate" data-testid={`card-hotel-${hotel.id}`}>
                      <CardContent className="p-0">
                        <div className="flex flex-col md:flex-row">
                          <div className="relative aspect-[16/9] w-full md:aspect-square md:w-48">
                            <img
                              src={hotel.imageUrl || `https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop`}
                              alt={hotel.name}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <div className="flex-1 p-4 md:p-6">
                            <div className="mb-2 flex items-start justify-between gap-2">
                              <div>
                                <div className="mb-1 flex items-center gap-2">
                                  {Array.from({ length: hotel.rating }).map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                  ))}
                                </div>
                                <h3 className="text-lg font-semibold">{hotel.name}</h3>
                              </div>
                              <Badge variant="secondary" className="shrink-0">
                                {hotel.reviewCount} ulasan
                              </Badge>
                            </div>

                            <div className="mb-3 flex items-center gap-1 text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              <span>{hotel.address}, {hotel.city}</span>
                            </div>

                            <div className="mb-3">
                              <p className="text-sm text-muted-foreground">{hotel.roomType}</p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {hotel.amenities.split(",").slice(0, 4).map((amenity) => {
                                const Icon = amenityIcons[amenity.trim()] || Wifi;
                                return (
                                  <Badge key={amenity} variant="outline" className="gap-1 text-xs">
                                    <Icon className="h-3 w-3" />
                                    {amenity.trim()}
                                  </Badge>
                                );
                              })}
                            </div>
                          </div>

                          <div className="flex flex-row items-center justify-between gap-4 border-t bg-muted/30 p-4 md:w-48 md:flex-col md:justify-center md:border-l md:border-t-0">
                            <div className="text-left md:text-center">
                              <p className="text-xs text-muted-foreground">Harga per malam</p>
                              <p className="text-xl font-bold text-primary" data-testid={`text-hotel-price-${hotel.id}`}>
                                {formatPrice(hotel.pricePerNight)}
                              </p>
                              <p className="text-xs text-muted-foreground">Total: {formatPrice(hotel.pricePerNight * nights * rooms)}</p>
                            </div>
                            <Link href={`/booking/hotel/${hotel.id}?rooms=${rooms}&guests=${guests}&checkIn=${checkIn}&checkOut=${checkOut}`}>
                              <Button className="gap-2" data-testid={`button-select-hotel-${hotel.id}`}>
                                Pilih Kamar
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
