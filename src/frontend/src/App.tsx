import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, IndianRupee, MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";

const galleryImages = [
  {
    id: "stadium",
    url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&q=80",
    alt: "Cricket Stadium",
  },
  {
    id: "bat",
    url: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=400&q=80",
    alt: "Cricket Bat",
  },
  {
    id: "match",
    url: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=400&q=80",
    alt: "Cricket Match",
  },
  {
    id: "field",
    url: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&q=80",
    alt: "Cricket Field",
  },
  {
    id: "action",
    url: "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=400&q=80",
    alt: "Cricket Action",
  },
  {
    id: "team",
    url: "https://images.unsplash.com/photo-1599474924187-334a4ae5bd3c?w=400&q=80",
    alt: "Cricket Team",
  },
];

const rules = [
  { id: "overs", text: "10 overs per match" },
  { id: "format", text: "Knockout format" },
  { id: "players", text: "Maximum 11 players per team" },
  { id: "umpire", text: "Umpire decision is final" },
  { id: "reporting", text: "Reporting time: 30 minutes before match" },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="WhatsApp"
      viewBox="0 0 24 24"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>WhatsApp</title>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

interface RegistrationForm {
  teamName: string;
  captainName: string;
  email: string;
  phone: string;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [upiClicked, setUpiClicked] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [form, setForm] = useState<RegistrationForm>({
    teamName: "",
    captainName: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Partial<RegistrationForm>>({});

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Prizes", href: "#prizes" },
    { label: "Rules", href: "#rules" },
    { label: "Payment", href: "#payment" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  function closeMobileMenuAndNavigate(href: string) {
    setMobileMenuOpen(false);
    window.location.href = href;
  }

  function validateForm(): boolean {
    const newErrors: Partial<RegistrationForm> = {};
    if (!form.teamName.trim()) newErrors.teamName = "Team name is required";
    if (!form.captainName.trim())
      newErrors.captainName = "Captain name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(form.phone.replace(/\s/g, "")))
      newErrors.phone = "Enter a valid 10-digit number";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleProceedToPayment() {
    if (!validateForm()) return;
    setShowRegistrationModal(false);
    setUpiClicked(false);
    setPaymentConfirmed(false);
    setShowPaymentModal(true);
  }

  function handleUpiClick() {
    // Open UPI link externally, then reveal the confirmation button
    window.open(
      "upi://pay?pa=prasadvenkatesh30@oksbi&pn=CricketTournament&am=10&cu=INR",
      "_blank",
    );
    setUpiClicked(true);
  }

  function buildWhatsAppLink(): string {
    const message = `Hi, I have completed the payment for Cricket Tournament. Here are my details:%0ATeam Name: ${encodeURIComponent(form.teamName)}%0ACaptain Name: ${encodeURIComponent(form.captainName)}%0AEmail: ${encodeURIComponent(form.email)}%0APhone: ${encodeURIComponent(form.phone)}`;
    return `https://wa.me/919663848939?text=${message}`;
  }

  return (
    <div className="min-h-screen bg-offwhite font-body">
      {/* ── STICKY NAV ── */}
      <header className="sticky top-0 z-40 bg-forest shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              <span className="font-heading font-bold text-gold text-sm sm:text-base leading-tight">
                CLCT 2026
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={`nav.${link.label.toLowerCase()}.link`}
                  className="text-white/80 hover:text-gold text-xs font-semibold uppercase tracking-widest transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#payment"
                data-ocid="nav.register.button"
                className="hidden sm:inline-flex items-center px-4 py-2 rounded bg-gold text-forest-dark font-bold text-xs uppercase tracking-wider hover:bg-gold-light transition-colors shadow"
              >
                Register Now
              </a>
              <button
                type="button"
                className="md:hidden text-white p-1"
                onClick={() => setMobileMenuOpen((v) => !v)}
                data-ocid="nav.mobile_menu.toggle"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 pt-2 border-t border-white/10">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => closeMobileMenuAndNavigate(link.href)}
                  className="block w-full text-left py-2 text-white/80 hover:text-gold text-sm font-semibold uppercase tracking-wider transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => closeMobileMenuAndNavigate("#payment")}
                className="mt-3 inline-block px-4 py-2 rounded bg-gold text-forest-dark font-bold text-xs uppercase tracking-wider"
              >
                Register Now
              </button>
            </div>
          )}
        </div>
      </header>

      {/* ── HERO ── */}
      <section
        className="relative min-h-[90vh] flex items-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(22,60,43,0.82), rgba(15,47,34,0.9)), url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl">
            <div className="inline-block mb-4 px-3 py-1 rounded-full bg-gold/20 border border-gold/40">
              <span className="text-gold text-xs font-bold uppercase tracking-widest">
                🏏 Season 2026
              </span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase leading-tight tracking-tight mb-5">
              Champions League
              <br />
              <span className="text-gold">Cricket Tournament</span>
              <br />
              2026
            </h1>
            <p className="text-white/80 text-base sm:text-lg mb-8 max-w-xl leading-relaxed">
              Join the most exciting local cricket tournament. Compete, win
              prizes, and showcase your talent.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center gap-2 text-white/90 text-sm">
                <Calendar size={16} className="text-gold shrink-0" />
                <span>15th March 2026</span>
              </div>
              <div className="flex items-center gap-2 text-white/90 text-sm">
                <MapPin size={16} className="text-gold shrink-0" />
                <span>Greenfield Cricket Ground, Bangalore</span>
              </div>
              <div className="flex items-center gap-2 text-white/90 text-sm">
                <IndianRupee size={16} className="text-gold shrink-0" />
                <span>₹999 per team</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#payment"
                data-ocid="hero.register.primary_button"
                className="inline-flex justify-center items-center px-8 py-3 rounded bg-gold text-forest-dark font-bold text-sm uppercase tracking-wider shadow-lg hover:bg-gold-light transition-colors"
              >
                Register Now
              </a>
              <button
                type="button"
                onClick={() => setShowRegistrationModal(true)}
                data-ocid="hero.paynow.secondary_button"
                className="inline-flex justify-center items-center px-8 py-3 rounded border-2 border-white text-white font-bold text-sm uppercase tracking-wider hover:bg-white/10 transition-colors"
              >
                Pay Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="bg-offwhite py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-forest uppercase tracking-tight mb-4">
            About the Tournament
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-8 rounded-full" />
          <p className="text-foreground/70 text-base sm:text-lg leading-relaxed">
            An exciting cricket tournament open for all local teams. Organized
            to promote competitive spirit, sportsmanship, and community
            engagement.
            <strong className="text-forest"> Limited slots available.</strong>{" "}
            Register today and bring your A-game to the grandest cricket stage
            in Bangalore!
          </p>
        </div>
      </section>

      {/* ── PRIZES ── */}
      <section id="prizes" className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-forest uppercase tracking-tight mb-4">
              Prize Pool
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              data-ocid="prizes.item.1"
              className="rounded-xl p-8 text-center shadow-prize border-2 bg-white"
              style={{ borderColor: "oklch(0.74 0.14 85)" }}
            >
              <div className="text-6xl mb-4">🥇</div>
              <div
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "oklch(0.62 0.13 85)" }}
              >
                Winner
              </div>
              <div
                className="font-heading text-3xl font-extrabold mb-2"
                style={{ color: "oklch(0.62 0.13 85)" }}
              >
                ₹25,000
              </div>
              <div className="text-forest/70 text-sm">+ Champion Trophy</div>
              <div
                className="mt-4 h-px w-12 mx-auto rounded"
                style={{ backgroundColor: "oklch(0.74 0.14 85)" }}
              />
            </div>

            <div
              data-ocid="prizes.item.2"
              className="rounded-xl p-8 text-center shadow-prize border-2 bg-white"
              style={{ borderColor: "oklch(0.76 0.01 250)" }}
            >
              <div className="text-6xl mb-4">🥈</div>
              <div
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "oklch(0.55 0.02 250)" }}
              >
                Runner-up
              </div>
              <div
                className="font-heading text-3xl font-extrabold mb-2"
                style={{ color: "oklch(0.55 0.02 250)" }}
              >
                ₹10,000
              </div>
              <div className="text-forest/70 text-sm">+ Runner-up Trophy</div>
              <div
                className="mt-4 h-px w-12 mx-auto rounded"
                style={{ backgroundColor: "oklch(0.76 0.01 250)" }}
              />
            </div>

            <div
              data-ocid="prizes.item.3"
              className="rounded-xl p-8 text-center shadow-prize border-2 bg-white"
              style={{ borderColor: "oklch(0.62 0.1 55)" }}
            >
              <div className="text-6xl mb-4">🏅</div>
              <div
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "oklch(0.5 0.1 55)" }}
              >
                Special Awards
              </div>
              <div
                className="font-heading text-xl font-extrabold mb-2"
                style={{ color: "oklch(0.5 0.1 55)" }}
              >
                Cash Prizes
              </div>
              <div className="text-forest/70 text-sm">
                Man of the Match
                <br />
                Best Batsman Award
              </div>
              <div
                className="mt-4 h-px w-12 mx-auto rounded"
                style={{ backgroundColor: "oklch(0.62 0.1 55)" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── RULES ── */}
      <section id="rules" className="bg-offwhite py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-forest uppercase tracking-tight mb-4">
              Tournament Rules
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
          </div>

          <ul className="space-y-4">
            {rules.map((rule, i) => (
              <li
                key={rule.id}
                data-ocid={`rules.item.${i + 1}`}
                className="flex items-start gap-4 bg-white rounded-lg px-6 py-4 shadow-xs border border-border"
              >
                <span className="text-gold font-bold text-lg mt-0.5">🏏</span>
                <span className="text-forest/80 font-medium text-base">
                  {rule.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── PAYMENT ── */}
      <section id="payment" className="bg-white py-20">
        <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
          <div className="mb-10">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-forest uppercase tracking-tight mb-4">
              Registration &amp; Payment
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
          </div>

          <div className="rounded-2xl border-2 border-gold/40 bg-offwhite p-10 shadow-prize">
            <div className="text-forest/60 text-sm uppercase tracking-widest mb-2">
              Entry Fee
            </div>
            <div className="font-heading text-6xl font-extrabold text-forest mb-2">
              ₹999
            </div>
            <div className="text-forest/60 text-sm mb-8">per team</div>

            <ul className="text-left text-forest/70 text-sm space-y-2 mb-8">
              <li className="flex items-center gap-2">
                <span className="text-gold">✓</span> Full tournament
                participation
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gold">✓</span> Kit &amp; refreshments
                included
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gold">✓</span> Certificate for all
                participants
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setShowRegistrationModal(true)}
              data-ocid="payment.pay.primary_button"
              className="w-full py-4 rounded-lg bg-gold text-forest-dark font-bold text-base uppercase tracking-wider shadow-lg hover:bg-gold-light transition-colors"
            >
              Pay Now — ₹999
            </button>
          </div>
        </div>
      </section>

      {/* ── REGISTRATION MODAL ── */}
      <Dialog
        open={showRegistrationModal}
        onOpenChange={setShowRegistrationModal}
      >
        <DialogContent data-ocid="registration.dialog" className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl font-extrabold text-forest uppercase tracking-tight">
              Team Registration
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            <div className="space-y-1">
              <Label
                htmlFor="teamName"
                className="text-forest font-semibold text-sm"
              >
                Team Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="teamName"
                placeholder="Enter your team name"
                value={form.teamName}
                onChange={(e) => setForm({ ...form, teamName: e.target.value })}
                className={errors.teamName ? "border-red-400" : ""}
              />
              {errors.teamName && (
                <p className="text-red-500 text-xs">{errors.teamName}</p>
              )}
            </div>

            <div className="space-y-1">
              <Label
                htmlFor="captainName"
                className="text-forest font-semibold text-sm"
              >
                Captain Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="captainName"
                placeholder="Enter captain's name"
                value={form.captainName}
                onChange={(e) =>
                  setForm({ ...form, captainName: e.target.value })
                }
                className={errors.captainName ? "border-red-400" : ""}
              />
              {errors.captainName && (
                <p className="text-red-500 text-xs">{errors.captainName}</p>
              )}
            </div>

            <div className="space-y-1">
              <Label
                htmlFor="email"
                className="text-forest font-semibold text-sm"
              >
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="captain@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={errors.email ? "border-red-400" : ""}
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email}</p>
              )}
            </div>

            <div className="space-y-1">
              <Label
                htmlFor="phone"
                className="text-forest font-semibold text-sm"
              >
                Phone Number <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={errors.phone ? "border-red-400" : ""}
              />
              {errors.phone && (
                <p className="text-red-500 text-xs">{errors.phone}</p>
              )}
            </div>

            <Button
              onClick={handleProceedToPayment}
              data-ocid="registration.proceed.button"
              className="w-full bg-gold text-forest-dark hover:bg-gold-light font-bold uppercase tracking-wider mt-2"
            >
              Proceed to Payment
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── PAYMENT MODAL ── */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent
          data-ocid="payment.dialog"
          className="max-w-md text-center"
        >
          <DialogHeader>
            <DialogTitle className="font-heading text-xl font-extrabold text-forest uppercase tracking-tight">
              Complete Payment
            </DialogTitle>
          </DialogHeader>

          <div className="mt-4 space-y-4">
            {/* Amount + UPI Button */}
            <div className="rounded-xl border-2 border-gold/40 bg-offwhite p-6">
              <div className="text-forest/60 text-xs uppercase tracking-widest mb-1">
                Amount to Pay
              </div>
              <div className="font-heading text-4xl font-extrabold text-forest mb-4">
                ₹10
              </div>
              <button
                type="button"
                onClick={handleUpiClick}
                data-ocid="payment.upi.button"
                className="block w-full py-3 rounded-lg bg-gold text-forest-dark font-bold text-sm uppercase tracking-wider shadow-lg hover:bg-gold-light transition-colors"
              >
                Pay via UPI
              </button>
            </div>

            {/* Step 2: shown only after UPI clicked */}
            {upiClicked && !paymentConfirmed && (
              <div className="rounded-xl border-2 border-red-200 bg-red-50 p-5 space-y-3">
                <p className="text-red-700 text-sm font-semibold leading-relaxed">
                  ⚠️ Only click &quot;I have completed payment&quot; after
                  successfully completing the payment. Fake submissions will not
                  be accepted.
                </p>
                <button
                  type="button"
                  onClick={() => setPaymentConfirmed(true)}
                  data-ocid="payment.confirm.button"
                  className="w-full py-3 rounded-lg border-2 border-forest text-forest font-bold text-sm uppercase tracking-wider hover:bg-forest hover:text-white transition-colors"
                >
                  I have completed payment
                </button>
              </div>
            )}

            {/* Step 3: shown only after payment confirmed */}
            {paymentConfirmed && (
              <div className="space-y-3">
                <p className="text-forest/70 text-sm leading-relaxed">
                  Send your payment screenshot along with your details on
                  WhatsApp to confirm your registration.
                </p>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="payment.whatsapp_confirm.button"
                  className="flex items-center justify-center gap-3 w-full py-3 rounded-lg font-bold text-sm uppercase tracking-wider text-white shadow-lg transition-all hover:scale-105"
                  style={{ backgroundColor: "oklch(0.6 0.18 145)" }}
                >
                  <WhatsAppIcon className="w-5 h-5 fill-white" />
                  Confirm on WhatsApp
                </a>
              </div>
            )}

            {/* Warning always visible */}
            <div className="rounded-lg bg-amber-50 border border-amber-300 px-4 py-3">
              <p className="text-amber-800 text-xs font-medium leading-relaxed">
                Registration will be confirmed only after payment verification.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── GALLERY ── */}
      <section id="gallery" className="bg-offwhite py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-forest uppercase tracking-tight mb-4">
              Gallery
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <div
                key={img.id}
                data-ocid={`gallery.item.${i + 1}`}
                className="overflow-hidden rounded-xl aspect-square shadow-xs group"
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        className="py-20"
        style={{ backgroundColor: "oklch(0.28 0.09 155)" }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight mb-4">
            Contact Us
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto rounded-full mb-10" />

          <div className="space-y-4 mb-10">
            <div className="flex items-center justify-center gap-3 text-white/80">
              <Phone size={18} className="text-gold" />
              <span className="text-base">WhatsApp: +91 9663848939</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white/80">
              <Phone size={18} className="text-gold" />
              <span className="text-base">Call: +91 9663848939</span>
            </div>
          </div>

          <a
            href="https://wa.me/919663848939"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="contact.whatsapp.button"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider text-white shadow-lg transition-all hover:scale-105"
            style={{ backgroundColor: "oklch(0.6 0.18 145)" }}
          >
            <WhatsAppIcon className="w-5 h-5 fill-white" />
            Contact on WhatsApp
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-8 text-center"
        style={{ backgroundColor: "oklch(0.22 0.09 155)" }}
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-gold font-heading font-bold text-base mb-2">
            🏆 Champions League Cricket Tournament 2026
          </div>
          <p className="text-white/50 text-xs">
            © {new Date().getFullYear()} All Rights Reserved. ·{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition-colors"
            >
              Built with ❤️ using caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {/* ── FLOATING WHATSAPP FAB ── */}
      <a
        href="https://wa.me/919663848939"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="whatsapp.fab.button"
        aria-label="Chat on WhatsApp"
        className="whatsapp-pulse fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-110"
        style={{ backgroundColor: "oklch(0.6 0.18 145)" }}
      >
        <WhatsAppIcon className="w-7 h-7 fill-white" />
      </a>
    </div>
  );
}
