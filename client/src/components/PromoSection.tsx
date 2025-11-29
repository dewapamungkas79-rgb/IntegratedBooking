import { Link } from "wouter";
import { ArrowRight, Plane, Train, Building2, Percent, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const promos = [
  {
    id: 1,
    title: "Diskon 20% Tiket Pesawat",
    description: "Nikmati potongan harga untuk penerbangan domestik ke seluruh Indonesia",
    discount: "20%",
    type: "pesawat",
    icon: Plane,
    validUntil: "31 Des 2024",
    bgColor: "from-red-500 to-orange-500",
    code: "TERBANG20",
  },
  {
    id: 2,
    title: "Promo Kereta Akhir Tahun",
    description: "Diskon spesial untuk perjalanan kereta api kelas eksekutif",
    discount: "15%",
    type: "kereta",
    icon: Train,
    validUntil: "31 Des 2024",
    bgColor: "from-blue-500 to-indigo-500",
    code: "KERETA15",
  },
  {
    id: 3,
    title: "Hotel Hemat",
    description: "Menginap lebih lama, bayar lebih hemat untuk hotel pilihan",
    discount: "25%",
    type: "hotel",
    icon: Building2,
    validUntil: "15 Jan 2025",
    bgColor: "from-green-500 to-emerald-500",
    code: "INAP25",
  },
];

const destinations = [
  { name: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop", price: "Rp 850.000" },
  { name: "Yogyakarta", image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=400&h=300&fit=crop", price: "Rp 450.000" },
  { name: "Lombok", image: "https://images.unsplash.com/photo-1570789210967-2cac24ba7db6?w=400&h=300&fit=crop", price: "Rp 950.000" },
  { name: "Bandung", image: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=400&h=300&fit=crop", price: "Rp 350.000" },
];

export function PromoSection() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl" data-testid="text-promo-title">
              Promo & Penawaran Spesial
            </h2>
            <p className="text-muted-foreground">
              Jangan lewatkan kesempatan hemat untuk perjalanan Anda
            </p>
          </div>
          <Link href="/promo">
            <Button variant="outline" className="gap-2" data-testid="button-view-all-promos">
              Lihat Semua
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Promo Cards */}
        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {promos.map((promo) => (
            <Card key={promo.id} className="group overflow-hidden border-0 hover-elevate" data-testid={`card-promo-${promo.id}`}>
              <div className={`bg-gradient-to-r ${promo.bgColor} p-6`}>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20 backdrop-blur">
                    <promo.icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                    <Percent className="mr-1 h-3 w-3" />
                    {promo.discount}
                  </Badge>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">{promo.title}</h3>
                <p className="mt-2 text-sm text-white/80">{promo.description}</p>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Berlaku s/d {promo.validUntil}</span>
                  </div>
                  <Badge variant="outline" className="font-mono">
                    {promo.code}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Popular Destinations */}
        <div>
          <h3 className="mb-6 text-xl font-bold text-foreground" data-testid="text-destinations-title">
            Destinasi Populer
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((dest, index) => (
              <Link key={dest.name} href={`/pesawat?destination=${dest.name}`}>
                <Card className="group cursor-pointer overflow-hidden border-0 hover-elevate" data-testid={`card-destination-${index}`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h4 className="text-lg font-semibold text-white">{dest.name}</h4>
                      <p className="text-sm text-white/80">Mulai dari {dest.price}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
