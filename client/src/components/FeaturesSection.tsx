import { Shield, Clock, Wallet, Headphones, CheckCircle2, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Shield,
    title: "Transaksi Aman",
    description: "Pembayaran terjamin aman dengan enkripsi data dan verifikasi ganda untuk setiap transaksi.",
  },
  {
    icon: Wallet,
    title: "Harga Transparan",
    description: "Tidak ada biaya tersembunyi. Harga yang Anda lihat adalah harga yang Anda bayar.",
  },
  {
    icon: Clock,
    title: "Proses Cepat",
    description: "Pemesanan hanya dalam 5 langkah mudah. Konfirmasi instan setelah pembayaran terverifikasi.",
  },
  {
    icon: Headphones,
    title: "Layanan 24/7",
    description: "Tim customer service kami siap membantu Anda kapan saja, di mana saja.",
  },
];

const stats = [
  { value: "500K+", label: "Pengguna Aktif" },
  { value: "1M+", label: "Tiket Terjual" },
  { value: "99%", label: "Kepuasan Pelanggan" },
  { value: "24/7", label: "Dukungan" },
];

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl" data-testid="text-features-title">
            Mengapa Memilih <span className="text-primary">Nusantara Travel</span>?
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Kami berkomitmen memberikan pengalaman perjalanan terbaik dengan layanan yang dapat diandalkan.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="group border-border/50 hover-elevate">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-red-100 to-red-50 dark:from-red-900/30 dark:to-red-800/20">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-red-800 p-8 md:p-12">
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-3xl font-bold text-white md:text-4xl" data-testid={`text-stat-value-${index}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-white/80" data-testid={`text-stat-label-${index}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
            <span>Terdaftar Resmi</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-5 w-5 text-blue-500" />
            <span>Pembayaran Aman</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Star className="h-5 w-5 text-yellow-500" />
            <span>Rating 4.9/5</span>
          </div>
        </div>
      </div>
    </section>
  );
}
