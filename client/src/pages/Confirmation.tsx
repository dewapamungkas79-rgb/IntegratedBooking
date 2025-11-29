import { useParams, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Clock, Copy, Download, Home, Loader2, Mail, MessageCircle, Phone, Plane, Train, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { Booking } from "@shared/schema";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
};

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  pending: { label: "Menunggu Pembayaran", color: "bg-yellow-500", icon: Clock },
  paid: { label: "Pembayaran Diterima", color: "bg-blue-500", icon: CheckCircle2 },
  confirmed: { label: "Dikonfirmasi", color: "bg-green-500", icon: CheckCircle2 },
  cancelled: { label: "Dibatalkan", color: "bg-red-500", icon: Clock },
};

const timelineSteps = [
  { id: 1, title: "Pemesanan Dibuat", description: "Data pemesanan telah kami terima", completed: true },
  { id: 2, title: "Pembayaran Diterima", description: "Bukti transfer telah diupload", completed: false },
  { id: 3, title: "Verifikasi Pembayaran", description: "Tim kami sedang memverifikasi pembayaran", completed: false },
  { id: 4, title: "E-Tiket Dikirim", description: "E-tiket akan dikirim via email", completed: false },
];

export default function Confirmation() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();

  const { data: booking, isLoading } = useQuery<Booking>({
    queryKey: ["/api/bookings", id],
  });

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Tersalin!",
      description: "Kode booking telah disalin",
    });
  };

  const getTypeIcon = (type: string) => {
    if (type === "flight") return <Plane className="h-5 w-5" />;
    if (type === "train") return <Train className="h-5 w-5" />;
    return <Building2 className="h-5 w-5" />;
  };

  const getTypeLabel = (type: string) => {
    if (type === "flight") return "Pesawat";
    if (type === "train") return "Kereta Api";
    return "Hotel";
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center gap-4">
          <p className="text-lg">Pesanan tidak ditemukan</p>
          <Link href="/">
            <Button>Kembali ke Beranda</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const status = statusConfig[booking.status] || statusConfig.pending;
  const isPaid = booking.status === "paid" || booking.paymentProof;
  
  const currentTimeline = timelineSteps.map((step, index) => ({
    ...step,
    completed: index === 0 || (index === 1 && isPaid) || (index === 2 && booking.status === "confirmed") || (index === 3 && booking.status === "confirmed"),
    current: (index === 1 && !isPaid) || (index === 2 && isPaid && booking.status !== "confirmed") || (index === 3 && booking.status === "confirmed"),
  }));

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-muted/30 py-6">
        <div className="container mx-auto max-w-4xl px-4">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <span className="hidden font-medium sm:inline">Data Pemesanan</span>
              </div>
              <div className="h-px w-8 bg-primary sm:w-16" />
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <span className="hidden font-medium sm:inline">Pembayaran</span>
              </div>
              <div className="h-px w-8 bg-primary sm:w-16" />
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  3
                </div>
                <span className="hidden font-medium sm:inline">Konfirmasi</span>
              </div>
            </div>
          </div>

          {/* Success Message */}
          <Card className="mb-6 border-0 bg-gradient-to-r from-red-600 to-red-700 text-white">
            <CardContent className="flex flex-col items-center py-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h1 className="mb-2 text-2xl font-bold" data-testid="text-success-title">
                {isPaid ? "Pembayaran Berhasil!" : "Pemesanan Berhasil!"}
              </h1>
              <p className="mb-4 text-white/90">
                {isPaid
                  ? "Terima kasih! Pesanan Anda sedang diproses."
                  : "Silakan selesaikan pembayaran untuk melanjutkan."}
              </p>
              <div className="flex items-center gap-2 rounded-lg bg-white/20 px-4 py-2">
                <span className="text-sm">Kode Booking:</span>
                <span className="font-mono text-lg font-bold" data-testid="text-booking-code-display">
                  {booking.bookingCode}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-white hover:bg-white/20"
                  onClick={() => copyToClipboard(booking.bookingCode)}
                  data-testid="button-copy-code"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Order Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getTypeIcon(booking.bookingType)}
                  Detail Pesanan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge className={`${status.color} text-white`}>
                    <status.icon className="mr-1 h-3 w-3" />
                    {status.label}
                  </Badge>
                </div>
                <Separator />
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tipe</span>
                    <span className="font-medium">{getTypeLabel(booking.bookingType)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Nama Pemesan</span>
                    <span className="font-medium">{booking.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email</span>
                    <span className="font-medium">{booking.customerEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Telepon</span>
                    <span className="font-medium">{booking.customerPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Jumlah</span>
                    <span className="font-medium">{booking.passengerCount} orang</span>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total Pembayaran</span>
                  <span className="text-primary">{formatPrice(booking.totalPrice)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Status Verifikasi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative space-y-6">
                  {currentTimeline.map((step, index) => (
                    <div key={step.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                            step.completed
                              ? "border-green-500 bg-green-500 text-white"
                              : step.current
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-muted-foreground/30 bg-muted text-muted-foreground"
                          }`}
                        >
                          {step.completed ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <span className="text-sm font-medium">{step.id}</span>
                          )}
                        </div>
                        {index < currentTimeline.length - 1 && (
                          <div
                            className={`mt-2 h-12 w-0.5 ${
                              step.completed ? "bg-green-500" : "bg-muted-foreground/30"
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <h4
                          className={`font-medium ${
                            step.completed || step.current ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {step.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <Card className="mt-6">
            <CardContent className="flex flex-col items-center gap-4 py-6 sm:flex-row sm:justify-center">
              <Link href="/">
                <Button variant="outline" className="w-full gap-2 sm:w-auto" data-testid="button-back-home">
                  <Home className="h-4 w-4" />
                  Kembali ke Beranda
                </Button>
              </Link>
              {!isPaid && (
                <Link href={`/payment/${id}`}>
                  <Button className="w-full gap-2 sm:w-auto" data-testid="button-complete-payment">
                    Selesaikan Pembayaran
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card className="mt-6">
            <CardContent className="py-6">
              <h3 className="mb-4 text-center font-semibold">Butuh Bantuan?</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="outline" className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Button>
                <Button variant="outline" className="gap-2">
                  <Mail className="h-4 w-4" />
                  Email
                </Button>
                <Button variant="outline" className="gap-2">
                  <Phone className="h-4 w-4" />
                  0838-3196-9909
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
