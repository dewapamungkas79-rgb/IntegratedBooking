import { useState, useCallback } from "react";
import { useParams, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ArrowLeft, Upload, CheckCircle2, AlertCircle, Copy, Clock, Loader2, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Booking } from "@shared/schema";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
};

const DANA_NUMBER = "083831969909";
const DANA_NAME = "Admin Nusantara Travel";

export default function Payment() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const { data: booking, isLoading } = useQuery<Booking>({
    queryKey: ["/api/bookings", id],
  });

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("paymentProof", file);
      formData.append("bookingId", id!);
      
      const response = await fetch("/api/upload-payment", {
        method: "POST",
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error("Upload gagal");
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings", id] });
      toast({
        title: "Berhasil!",
        description: "Bukti pembayaran telah diupload. Menunggu verifikasi.",
      });
    },
    onError: () => {
      toast({
        title: "Gagal",
        description: "Gagal mengupload bukti pembayaran. Silakan coba lagi.",
        variant: "destructive",
      });
    },
  });

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, []);

  const handleFileSelect = (file: File) => {
    const validTypes = ["image/jpeg", "image/png", "image/jpg"];
    const maxSize = 2 * 1024 * 1024; // 2MB

    if (!validTypes.includes(file.type)) {
      toast({
        title: "Format tidak valid",
        description: "Hanya file JPG dan PNG yang diperbolehkan",
        variant: "destructive",
      });
      return;
    }

    if (file.size > maxSize) {
      toast({
        title: "Ukuran file terlalu besar",
        description: "Maksimal ukuran file adalah 2MB",
        variant: "destructive",
      });
      return;
    }

    setUploadedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleUpload = () => {
    if (uploadedFile) {
      uploadMutation.mutate(uploadedFile);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Tersalin!",
      description: "Nomor DANA telah disalin ke clipboard",
    });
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

  const isPaid = booking.status === "paid" || booking.paymentProof;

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
                  2
                </div>
                <span className="hidden font-medium sm:inline">Pembayaran</span>
              </div>
              <div className="h-px w-8 bg-border sm:w-16" />
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  3
                </div>
                <span className="hidden text-muted-foreground sm:inline">Konfirmasi</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Payment Instructions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="flex h-8 w-14 items-center justify-center rounded bg-blue-600 text-xs font-bold text-white">
                    DANA
                  </div>
                  Instruksi Pembayaran
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Total Amount */}
                <div className="rounded-lg bg-gradient-to-r from-red-600 to-red-700 p-4 text-white">
                  <p className="text-sm opacity-90">Total Pembayaran</p>
                  <p className="text-2xl font-bold" data-testid="text-payment-total">{formatPrice(booking.totalPrice)}</p>
                </div>

                {/* DANA Details */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Nomor DANA</p>
                      <p className="text-lg font-semibold" data-testid="text-dana-number">{DANA_NUMBER}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(DANA_NUMBER)}
                      data-testid="button-copy-dana"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="rounded-lg border p-4">
                    <p className="text-sm text-muted-foreground">Atas Nama</p>
                    <p className="font-semibold" data-testid="text-dana-name">{DANA_NAME}</p>
                  </div>
                </div>

                {/* Steps */}
                <div className="space-y-3">
                  <h3 className="font-semibold">Cara Pembayaran:</h3>
                  <ol className="list-inside list-decimal space-y-2 text-sm text-muted-foreground">
                    <li>Buka aplikasi DANA di smartphone Anda</li>
                    <li>Pilih menu "Kirim" atau "Transfer"</li>
                    <li>Masukkan nomor DANA: <span className="font-medium text-foreground">{DANA_NUMBER}</span></li>
                    <li>Masukkan jumlah: <span className="font-medium text-foreground">{formatPrice(booking.totalPrice)}</span></li>
                    <li>Konfirmasi dan selesaikan pembayaran</li>
                    <li>Screenshot bukti pembayaran</li>
                    <li>Upload bukti pembayaran di kolom sebelah</li>
                  </ol>
                </div>

                <Alert>
                  <Clock className="h-4 w-4" />
                  <AlertDescription>
                    Selesaikan pembayaran dalam <span className="font-semibold">24 jam</span> untuk menghindari pembatalan otomatis
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Upload Bukti Pembayaran
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isPaid ? (
                  <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-green-500 bg-green-50 p-8 dark:bg-green-900/20">
                    <CheckCircle2 className="mb-4 h-12 w-12 text-green-500" />
                    <p className="text-center font-semibold text-green-700 dark:text-green-400">
                      Bukti pembayaran telah diterima
                    </p>
                    <p className="mt-2 text-center text-sm text-muted-foreground">
                      Pesanan Anda sedang diverifikasi
                    </p>
                    <Link href={`/confirmation/${id}`}>
                      <Button className="mt-4" data-testid="button-view-confirmation">
                        Lihat Konfirmasi
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <>
                    <div
                      className={`relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors ${
                        isDragging
                          ? "border-primary bg-primary/5"
                          : previewUrl
                          ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                          : "border-muted-foreground/25 hover:border-primary/50"
                      }`}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                    >
                      {previewUrl ? (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-2 top-2"
                            onClick={removeFile}
                            data-testid="button-remove-file"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                          <img
                            src={previewUrl}
                            alt="Preview"
                            className="mb-4 max-h-48 rounded-lg object-contain"
                          />
                          <p className="text-sm font-medium text-green-700 dark:text-green-400">
                            {uploadedFile?.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {uploadedFile && (uploadedFile.size / 1024).toFixed(1)} KB
                          </p>
                        </>
                      ) : (
                        <>
                          <ImageIcon className="mb-4 h-12 w-12 text-muted-foreground" />
                          <p className="mb-2 text-center text-sm font-medium">
                            Drag & drop atau klik untuk upload
                          </p>
                          <p className="text-center text-xs text-muted-foreground">
                            Format: JPG, PNG (Maks. 2MB)
                          </p>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/jpg"
                        onChange={handleFileChange}
                        className="absolute inset-0 cursor-pointer opacity-0"
                        data-testid="input-payment-proof"
                      />
                    </div>

                    <Button
                      onClick={handleUpload}
                      disabled={!uploadedFile || uploadMutation.isPending}
                      className="w-full gap-2"
                      size="lg"
                      data-testid="button-upload-proof"
                    >
                      {uploadMutation.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Mengupload...
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4" />
                          Upload Bukti Pembayaran
                        </>
                      )}
                    </Button>
                  </>
                )}

                <Separator />

                {/* Order Summary */}
                <div className="space-y-3">
                  <h3 className="font-semibold">Ringkasan Pesanan</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Kode Booking</span>
                      <span className="font-mono font-medium" data-testid="text-booking-code">{booking.bookingCode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tipe</span>
                      <Badge variant="outline" className="capitalize">{booking.bookingType}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Nama</span>
                      <span>{booking.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Jumlah</span>
                      <span>{booking.passengerCount} orang</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="text-primary">{formatPrice(booking.totalPrice)}</span>
                    </div>
                  </div>
                </div>

                <Alert variant="destructive" className="bg-destructive/10">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Pastikan nominal transfer sesuai hingga 3 digit terakhir untuk mempercepat verifikasi
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
