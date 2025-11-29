import { Link } from "wouter";
import { Plane, Phone, Mail, MapPin, Clock, Share2, MessageCircle, Heart, Send } from "lucide-react";
import { SiInstagram, SiFacebook, SiWhatsapp } from "react-icons/si";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-red-600 to-red-700">
                <Plane className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground">Nusantara Travel</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Satu platform untuk semua kebutuhan perjalanan Anda. Pesan tiket pesawat, kereta api, dan hotel dengan mudah dan cepat.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-muted hover-elevate"
                data-testid="link-instagram"
              >
                <SiInstagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-muted hover-elevate"
                data-testid="link-facebook"
              >
                <SiFacebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-muted hover-elevate"
                data-testid="link-twitter"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-muted hover-elevate"
                data-testid="link-whatsapp"
              >
                <SiWhatsapp className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Layanan</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/pesawat" className="text-muted-foreground transition-colors hover:text-foreground" data-testid="footer-link-pesawat">
                  Tiket Pesawat
                </Link>
              </li>
              <li>
                <Link href="/kereta" className="text-muted-foreground transition-colors hover:text-foreground" data-testid="footer-link-kereta">
                  Tiket Kereta Api
                </Link>
              </li>
              <li>
                <Link href="/hotel" className="text-muted-foreground transition-colors hover:text-foreground" data-testid="footer-link-hotel">
                  Reservasi Hotel
                </Link>
              </li>
              <li>
                <Link href="/promo" className="text-muted-foreground transition-colors hover:text-foreground" data-testid="footer-link-promo">
                  Promo & Diskon
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Informasi</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground" data-testid="footer-link-tentang">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground" data-testid="footer-link-cara-pesan">
                  Cara Pemesanan
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground" data-testid="footer-link-syarat">
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground" data-testid="footer-link-privasi">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground" data-testid="footer-link-refund">
                  Kebijakan Refund
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Hubungi Kami</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Customer Service</p>
                  <p className="text-muted-foreground">0838-3196-9909</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-muted-foreground">cs@nusantaratravel.id</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Jam Operasional</p>
                  <p className="text-muted-foreground">24/7 Customer Support</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center text-sm text-muted-foreground md:flex-row">
          <p>&copy; 2024 Nusantara Travel. Semua hak dilindungi.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <div className="flex h-6 w-10 items-center justify-center rounded bg-blue-600 text-[10px] font-bold text-white">
                DANA
              </div>
              Transfer Aman
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
