import { useState } from "react";
import { useParams, useLocation, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plane, Train, Building2, ArrowLeft, Users, Plus, Trash2, Clock, MapPin, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Flight, Train as TrainType, Hotel, Booking as BookingType } from "@shared/schema";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
};

const passengerSchema = z.object({
  title: z.enum(["Tn", "Ny", "Nn"]),
  fullName: z.string().min(3, "Nama minimal 3 karakter"),
  idNumber: z.string().min(10, "Nomor identitas minimal 10 digit"),
});

const bookingFormSchema = z.object({
  customerName: z.string().min(3, "Nama minimal 3 karakter"),
  customerEmail: z.string().email("Email tidak valid"),
  customerPhone: z.string().min(10, "Nomor telepon minimal 10 digit"),
  passengers: z.array(passengerSchema).min(1, "Minimal 1 penumpang"),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

export default function Booking() {
  const { type, id } = useParams<{ type: string; id: string }>();
  const [location, navigate] = useLocation();
  const searchParams = new URLSearchParams(location.split("?")[1] || "");
  
  const passengersCount = parseInt(searchParams.get("passengers") || searchParams.get("guests") || "1");
  const rooms = parseInt(searchParams.get("rooms") || "1");
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";

  const nights = checkIn && checkOut
    ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 1;

  const { data: flight, isLoading: flightLoading } = useQuery<Flight>({
    queryKey: ["/api/flights", id],
    enabled: type === "flight",
  });

  const { data: train, isLoading: trainLoading } = useQuery<TrainType>({
    queryKey: ["/api/trains", id],
    enabled: type === "train",
  });

  const { data: hotel, isLoading: hotelLoading } = useQuery<Hotel>({
    queryKey: ["/api/hotels", id],
    enabled: type === "hotel",
  });

  const isLoading = flightLoading || trainLoading || hotelLoading;
  const item = flight || train || hotel;

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      passengers: Array.from({ length: passengersCount }, () => ({
        title: "Tn" as const,
        fullName: "",
        idNumber: "",
      })),
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "passengers",
  });

  const createBookingMutation = useMutation({
    mutationFn: async (data: BookingFormValues) => {
      const bookingData = {
        bookingType: type,
        itemId: id,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        passengerCount: data.passengers.length,
        totalPrice: calculateTotal(),
        status: "pending",
        notes: JSON.stringify(data.passengers),
      };
      return apiRequest("POST", "/api/bookings", bookingData);
    },
    onSuccess: async (response) => {
      const booking = await response.json();
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      navigate(`/payment/${booking.id}`);
    },
  });

  const calculateTotal = () => {
    if (type === "flight" && flight) {
      return flight.price * passengersCount;
    }
    if (type === "train" && train) {
      return train.price * passengersCount;
    }
    if (type === "hotel" && hotel) {
      return hotel.pricePerNight * nights * rooms;
    }
    return 0;
  };

  const onSubmit = (data: BookingFormValues) => {
    createBookingMutation.mutate(data);
  };

  const getItemIcon = () => {
    if (type === "flight") return <Plane className="h-5 w-5" />;
    if (type === "train") return <Train className="h-5 w-5" />;
    return <Building2 className="h-5 w-5" />;
  };

  const getItemTitle = () => {
    if (type === "flight" && flight) return `${flight.airline} - ${flight.flightNumber}`;
    if (type === "train" && train) return `${train.trainName}`;
    if (type === "hotel" && hotel) return hotel.name;
    return "Memuat...";
  };

  const getItemDetails = () => {
    if (type === "flight" && flight) {
      return (
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{flight.originCity} ({flight.origin})</span>
            <span className="text-muted-foreground">→</span>
            <span>{flight.destinationCity} ({flight.destination})</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{flight.departureTime} - {flight.arrivalTime}</span>
            <Badge variant="outline">{flight.duration}</Badge>
          </div>
          <Badge className="capitalize">{flight.classType}</Badge>
        </div>
      );
    }
    if (type === "train" && train) {
      return (
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{train.origin} ({train.originStation})</span>
            <span className="text-muted-foreground">→</span>
            <span>{train.destination} ({train.destinationStation})</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{train.departureTime} - {train.arrivalTime}</span>
            <Badge variant="outline">{train.duration}</Badge>
          </div>
          <Badge className="capitalize">{train.trainClass}</Badge>
        </div>
      );
    }
    if (type === "hotel" && hotel) {
      return (
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{hotel.address}, {hotel.city}</span>
          </div>
          <p>{hotel.roomType}</p>
          <div className="flex gap-2">
            <Badge variant="outline">{rooms} Kamar</Badge>
            <Badge variant="outline">{nights} Malam</Badge>
          </div>
        </div>
      );
    }
    return null;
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

  if (!item) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center gap-4">
          <p className="text-lg">Item tidak ditemukan</p>
          <Link href="/">
            <Button>Kembali ke Beranda</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-muted/30 py-6">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Button variant="ghost" className="mb-4 gap-2" onClick={() => window.history.back()} data-testid="button-back">
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </Button>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  1
                </div>
                <span className="hidden font-medium sm:inline">Data Pemesanan</span>
              </div>
              <div className="h-px w-8 bg-border sm:w-16" />
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  2
                </div>
                <span className="hidden text-muted-foreground sm:inline">Pembayaran</span>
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

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Contact Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        Data Pemesan
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <FormField
                        control={form.control}
                        name="customerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nama Lengkap</FormLabel>
                            <FormControl>
                              <Input placeholder="Masukkan nama lengkap" {...field} data-testid="input-customer-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="customerEmail"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="email@example.com" {...field} data-testid="input-customer-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="customerPhone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Nomor Telepon</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="08xxxxxxxxxx" {...field} data-testid="input-customer-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Passengers */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Users className="h-5 w-5" />
                          Data {type === "hotel" ? "Tamu" : "Penumpang"}
                        </span>
                        {fields.length < 9 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => append({ title: "Tn", fullName: "", idNumber: "" })}
                            data-testid="button-add-passenger"
                          >
                            <Plus className="mr-1 h-4 w-4" />
                            Tambah
                          </Button>
                        )}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {fields.map((field, index) => (
                        <div key={field.id} className="space-y-4 rounded-lg border p-4">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{type === "hotel" ? "Tamu" : "Penumpang"} {index + 1}</h4>
                            {fields.length > 1 && (
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => remove(index)}
                                data-testid={`button-remove-passenger-${index}`}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            )}
                          </div>

                          <div className="grid gap-4 sm:grid-cols-4">
                            <FormField
                              control={form.control}
                              name={`passengers.${index}.title`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Title</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                      <SelectTrigger data-testid={`select-passenger-title-${index}`}>
                                        <SelectValue />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      <SelectItem value="Tn">Tn.</SelectItem>
                                      <SelectItem value="Ny">Ny.</SelectItem>
                                      <SelectItem value="Nn">Nn.</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name={`passengers.${index}.fullName`}
                              render={({ field }) => (
                                <FormItem className="sm:col-span-2">
                                  <FormLabel>Nama Lengkap</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Sesuai KTP/Paspor" {...field} data-testid={`input-passenger-name-${index}`} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name={`passengers.${index}.idNumber`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>No. KTP/Paspor</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Nomor identitas" {...field} data-testid={`input-passenger-id-${index}`} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full gap-2"
                    disabled={createBookingMutation.isPending}
                    data-testid="button-submit-booking"
                  >
                    {createBookingMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Memproses...
                      </>
                    ) : (
                      <>
                        Lanjutkan ke Pembayaran
                        <CheckCircle2 className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {getItemIcon()}
                    Detail Pesanan
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold" data-testid="text-item-title">{getItemTitle()}</h3>
                    <div className="mt-2">{getItemDetails()}</div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {type === "hotel" ? "Harga per malam" : "Harga per orang"}
                      </span>
                      <span>
                        {formatPrice(
                          type === "flight" && flight ? flight.price :
                          type === "train" && train ? train.price :
                          type === "hotel" && hotel ? hotel.pricePerNight : 0
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {type === "hotel" ? `${rooms} kamar x ${nights} malam` : `${passengersCount} penumpang`}
                      </span>
                      <span>
                        x {type === "hotel" ? rooms * nights : passengersCount}
                      </span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-primary" data-testid="text-total-price">{formatPrice(calculateTotal())}</span>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Harga sudah termasuk pajak dan biaya layanan
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
