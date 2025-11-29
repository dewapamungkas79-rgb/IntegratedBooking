import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { Plane, Train, Building2, Percent, Clock, Tag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const promos = [
  {
    id: 1,
    title: "Diskon 20% Tiket Pesawat",
    description: "Nikmati potongan harga untuk penerbangan domestik ke seluruh Indonesia. Berlaku untuk semua maskapai dan rute penerbangan.",
    discount: "20%",
    type: "pesawat",
    icon: Plane,
    validUntil: "31 Des 2024",
    bgColor: "from-red-500 to-orange-500",
    code: "TERBANG20",
    terms: ["Minimal pembelian Rp 500.000", "Maksimal diskon Rp 200.000", "Tidak berlaku untuk hari libur nasional"],
  },
  {
    id: 2,
    title: "Promo Kereta Akhir Tahun",
    description: "Diskon spesial untuk perjalanan kereta api kelas eksekutif. Nikmati perjalanan nyaman dengan harga hemat.",
    discount: "15%",
    type: "kereta",
    icon: Train,
    validUntil: "31 Des 2024",
    bgColor: "from-blue-500 to-indigo-500",
    code: "KERETA15",
    terms: ["Berlaku untuk kelas eksekutif", "Maksimal diskon Rp 150.000", "Berlaku untuk pemesanan via website"],
  },
  {
    id: 3,
    title: "Hotel Hemat",
    description: "Menginap lebih lama, bayar lebih hemat. Dapatkan diskon khusus untuk reservasi minimal 3 malam.",
    discount: "25%",
    type: "hotel",
    icon: Building2,
    validUntil: "15 Jan 2025",
    bgColor: "from-green-500 to-emerald-500",
    code: "INAP25",
    terms: ["Minimal menginap 3 malam", "Berlaku untuk hotel bintang 3 ke atas", "Tidak dapat digabung dengan promo lain"],
  },
  {
    id: 4,
    title: "Flash Sale Pesawat",
    description: "Promo terbatas! Diskon hingga 30% untuk rute Jakarta - Bali. Segera pesan sebelum kehabisan.",
    discount: "30%",
    type: "pesawat",
    icon: Plane,
    validUntil: "15 Des 2024",
    bgColor: "from-purple-500 to-pink-500",
    code: "FLASH30",
    terms: ["Hanya berlaku untuk rute JKT-DPS", "Kuota terbatas 100 tiket", "First come first served"],
  },
  {
    id: 5,
    title: "Weekend Getaway",
    description: "Liburan akhir pekan jadi lebih hemat! Diskon khusus untuk perjalanan Sabtu-Minggu.",
    discount: "15%",
    type: "hotel",
    icon: Building2,
    validUntil: "28 Feb 2025",
    bgColor: "from-cyan-500 to-blue-500",
    code: "WEEKEND15",
    terms: ["Berlaku untuk check-in hari Sabtu", "Minimal menginap 1 malam", "Berlaku di hotel partner"],
  },
  {
    id: 6,
    title: "Kombo Kereta + Hotel",
    description: "Pesan tiket kereta dan hotel sekaligus, dapatkan diskon tambahan untuk paket perjalanan lengkap.",
    discount: "20%",
    type: "kereta",
    icon: Train,
    validUntil: "31 Mar 2025",
    bgColor: "from-amber-500 to-orange-500",
    code: "KOMBO20",
    terms: ["Wajib pesan kereta dan hotel", "Minimal nilai transaksi Rp 1.000.000", "Diskon berlaku untuk total pemesanan"],
  },
];

export default function Promo() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-red-600 via-red-700 to-red-800 py-12">
          <div className="container mx-auto px-4 text-center text-white">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2">
              <Tag className="h-4 w-4" />
              <span className="text-sm font-medium">Promo Spesial</span>
            </div>
            <h1 className="mb-4 text-3xl font-bold md:text-4xl" data-testid="text-promo-page-title">
              Promo & Penawaran Terbaik
            </h1>
            <p className="mx-auto max-w-2xl text-white/90">
              Temukan berbagai promo menarik untuk perjalanan Anda. Hemat lebih banyak dengan kode promo eksklusif!
            </p>
          </div>
        </section>

        {/* Promo Code Input */}
        <section className="border-b bg-card py-6">
          <div className="container mx-auto px-4">
            <div className="mx-auto flex max-w-md items-center gap-2">
              <Input
                placeholder="Masukkan kode promo"
                className="flex-1"
                data-testid="input-promo-code"
              />
              <Button data-testid="button-apply-promo">Terapkan</Button>
            </div>
          </div>
        </section>

        {/* Promo List */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {promos.map((promo) => (
                <Card key={promo.id} className="group overflow-hidden border-0 hover-elevate" data-testid={`card-promo-detail-${promo.id}`}>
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
                  <CardContent className="space-y-4 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>Berlaku s/d {promo.validUntil}</span>
                      </div>
                      <Badge variant="outline" className="font-mono">
                        {promo.code}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium">Syarat & Ketentuan:</p>
                      <ul className="list-inside list-disc space-y-1 text-xs text-muted-foreground">
                        {promo.terms.map((term, index) => (
                          <li key={index}>{term}</li>
                        ))}
                      </ul>
                    </div>

                    <Link href={`/${promo.type}`}>
                      <Button className="w-full gap-2" variant="outline">
                        Gunakan Promo
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-2xl font-bold">Cara Menggunakan Kode Promo</h2>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    1
                  </div>
                  <h3 className="font-semibold">Pilih Layanan</h3>
                  <p className="text-sm text-muted-foreground">
                    Pilih tiket pesawat, kereta, atau hotel sesuai kebutuhan Anda
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    2
                  </div>
                  <h3 className="font-semibold">Masukkan Kode</h3>
                  <p className="text-sm text-muted-foreground">
                    Masukkan kode promo saat checkout untuk mendapatkan diskon
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    3
                  </div>
                  <h3 className="font-semibold">Nikmati Diskon</h3>
                  <p className="text-sm text-muted-foreground">
                    Diskon akan otomatis teraplikasi pada total pembayaran
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
