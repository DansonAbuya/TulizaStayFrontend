'use client';

import { useEffect, useState, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/app/contexts/auth-context';
import { LandingDashboardMockup } from '@/components/landing-dashboard-mockup';
import {
  Building2,
  Calendar,
  Users,
  Sparkles,
  FileText,
  LayoutDashboard,
  Check,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Building2,
    title: 'Manage Apartments',
    description: 'Manage all your properties and units in one place.',
  },
  {
    icon: Calendar,
    title: 'Bookings & Reservations',
    description: 'Track reservations and prevent double bookings.',
  },
  {
    icon: Users,
    title: 'Guest Management',
    description: 'Maintain guest profiles and booking history.',
  },
  {
    icon: Sparkles,
    title: 'Staff & Housekeeping',
    description: 'Assign tasks to cleaners and maintenance staff.',
  },
  {
    icon: FileText,
    title: 'Payments & Invoices',
    description: 'Accept online payments, track transactions.',
  },
  {
    icon: LayoutDashboard,
    title: 'Multi-Property Dashboard',
    description: 'Monitor performance across all your properties.',
  },
];

const STEPS = [
  { title: 'Create Your Account', description: 'Quickly sign up and set up your profile.' },
  { title: 'Add Your Properties & Units', description: 'Easily list your apartments and rooms.' },
  { title: 'Start Managing Bookings & Guests', description: 'Track reservations and check-ins.' },
  { title: 'Assign Staff & Track Operations', description: 'Manage tasks for housekeeping and maintenance.' },
];

const PARTNER_LOGOS = [
  { name: 'Airbnb', src: '/partners/airbnb.png' },
  { name: 'Vrbo', src: '/partners/vrbo.png' },
  { name: 'Booking.com', src: '/partners/bookingcom.png' },
  { name: 'TripAdvisor', src: '/partners/tripadvisor.png' },
  { name: 'Expedia', src: '/partners/expedia.png' },
];

function HomePageContent() {
  const router = useRouter();
  const { isAuthenticated, user, isInitialized } = useAuth();
  const [portalSlug, setPortalSlug] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (isInitialized && isAuthenticated && user) {
      router.push('/dashboard');
    }
  }, [isInitialized, isAuthenticated, user, router]);

  const handlePortalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = portalSlug.trim().toLowerCase().replace(/\s+/g, '-').replace(/^https?:\/\//, '');
    if (slug) {
      router.push(`/login?tenant=${encodeURIComponent(slug)}`);
    } else {
      router.push('/login');
    }
  };

  if (isInitialized && isAuthenticated && user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Spinner />
          <p className="mt-4 text-muted-foreground">Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] overflow-x-hidden">
      {/* Navigation - fixed header, Tuliza Stay #0B6D38, links + Start 7-Day Free Trial; mobile hamburger */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-[#E5E7EB] bg-white">
        <div className="max-w-[1200px] mx-auto flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setMobileNavOpen(false)}>
            <Image src="/logo.png" alt="Tuliza Stay" width={32} height={32} className="object-contain w-8 h-8 sm:w-9 sm:h-9" />
            <span className="font-bold text-[#0B6D38] text-base sm:text-lg">Tuliza Stay</span>
          </Link>
          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <a href="#features" className="text-sm font-medium text-[#1F2933] hover:text-[#0B6D38]">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-[#1F2933] hover:text-[#0B6D38]">How It Works</a>
            <a href="#pricing" className="text-sm font-medium text-[#1F2933] hover:text-[#0B6D38]">Pricing</a>
            <Link href="/login" className="text-sm font-medium text-[#1F2933] hover:text-[#0B6D38]">
              Login
            </Link>
            <Button asChild className="bg-[#0B6D38] hover:bg-[#094d28] text-white rounded-[12px] px-5 py-2.5 text-sm font-medium">
              <Link href="/onboard">Start 7-Day Free Trial</Link>
            </Button>
          </nav>
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileNavOpen((o) => !o)}
            className="md:hidden p-2 rounded-lg text-[#1F2933] hover:bg-[#F5F7F6]"
            aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileNavOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {/* Mobile nav overlay */}
        {mobileNavOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-[#E5E7EB] shadow-lg px-4 py-4">
            <nav className="flex flex-col gap-1">
              <a href="#features" className="py-3 px-2 text-sm font-medium text-[#1F2933] hover:text-[#0B6D38] rounded-lg hover:bg-[#F5F7F6]" onClick={() => setMobileNavOpen(false)}>Features</a>
              <a href="#how-it-works" className="py-3 px-2 text-sm font-medium text-[#1F2933] hover:text-[#0B6D38] rounded-lg hover:bg-[#F5F7F6]" onClick={() => setMobileNavOpen(false)}>How It Works</a>
              <a href="#pricing" className="py-3 px-2 text-sm font-medium text-[#1F2933] hover:text-[#0B6D38] rounded-lg hover:bg-[#F5F7F6]" onClick={() => setMobileNavOpen(false)}>Pricing</a>
              <Link href="/login" className="py-3 px-2 text-sm font-medium text-[#1F2933] hover:text-[#0B6D38] rounded-lg hover:bg-[#F5F7F6]" onClick={() => setMobileNavOpen(false)}>
                Login
              </Link>
              <Button asChild className="mt-2 bg-[#0B6D38] hover:bg-[#094d28] text-white rounded-[12px] py-3 text-sm font-medium w-full justify-center">
                <Link href="/onboard" onClick={() => setMobileNavOpen(false)}>Start 7-Day Free Trial</Link>
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero - responsive headline and spacing; two-column on lg */}
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-white pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-12 lg:pb-16 xl:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-5 sm:space-y-6 lg:space-y-8 order-2 lg:order-1">
              <h1 className="text-2xl min-[400px]:text-3xl sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem] xl:text-[56px] font-bold leading-[1.15] text-[#1F2933]">
                Manage Your Airbnb & Short-Stay Apartments in One Place
              </h1>
              <p className="text-base sm:text-lg text-[#6B7280] max-w-[520px]">
                Tuliza Stay helps property owners manage bookings, guests, staff, and payments across multiple apartments from one dashboard.
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <Button asChild className="bg-[#0B6D38] hover:bg-[#094d28] text-white rounded-[12px] py-3 px-5 sm:py-[14px] sm:px-7 text-sm sm:text-base font-medium w-full min-[400px]:w-auto">
                  <Link href="/onboard">Start 7-Day Free Trial</Link>
                </Button>
                <Button variant="outline" asChild className="bg-white border border-[#E5E7EB] text-[#1F2933] hover:bg-[#F5F7F6] rounded-[12px] py-3 px-5 sm:py-[14px] sm:px-7 w-full min-[400px]:w-auto">
                  <Link href="/login">Book a Demo</Link>
                </Button>
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end order-1 lg:order-2 min-h-0">
              <LandingDashboardMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Integration / Platform logos - responsive wrap and sizing */}
      <section className="bg-[#F5F7F6] py-6 sm:py-8 border-b border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12">
            <button
              type="button"
              onClick={() => document.getElementById('find-your-portal')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 text-[#6B7280] hover:text-[#1F2933] font-medium text-sm sm:text-base shrink-0 w-full justify-center sm:w-auto"
            >
              Find Your Portal
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
            {PARTNER_LOGOS.map((partner) => (
              <div key={partner.name} className="flex items-center justify-center h-7 sm:h-8">
                <Image
                  src={partner.src}
                  alt={partner.name}
                  width={100}
                  height={36}
                  className="h-5 w-auto max-w-[80px] sm:h-6 sm:max-w-[100px] object-contain object-center opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features - responsive grid and card padding */}
      <section id="features" className="bg-white py-8 sm:py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8 lg:mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2933]">Key Features</h2>
            <p className="mt-2 sm:mt-3 text-base sm:text-lg text-[#6B7280] px-2">
              Everything You Need to Manage Your Properties
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-[16px] sm:rounded-[20px] bg-white p-4 sm:p-5 lg:p-6 border border-[#E5E7EB] shadow-[0px_10px_30px_rgba(0,0,0,0.08)]"
              >
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl text-[#83B540]">
                  <feature.icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />
                </div>
                <h3 className="mt-3 sm:mt-4 font-bold text-[#1F2933] text-base sm:text-lg">{feature.title}</h3>
                <p className="mt-1.5 sm:mt-2 text-[#6B7280] text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - vertical on mobile, horizontal from lg */}
      <section id="how-it-works" className="bg-[#F5F7F6] py-8 sm:py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8 lg:mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2933]">How It Works</h2>
            <p className="mt-2 sm:mt-3 text-base sm:text-lg text-[#6B7280]">
              Get Started in a Few Simple Steps
            </p>
          </div>
          <div className="flex flex-col lg:flex-row lg:flex-nowrap lg:justify-center lg:items-stretch gap-0 lg:gap-2 xl:gap-3">
            {STEPS.map((step, i) => (
              <div key={step.title} className="flex flex-col lg:flex-row items-stretch lg:flex-1 lg:min-w-0 lg:max-w-[280px]">
                <div className="flex items-center gap-3 sm:gap-4 rounded-[16px] sm:rounded-[20px] bg-white p-4 border border-[#E5E7EB] shadow-[0px_10px_30px_rgba(0,0,0,0.08)] w-full min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#83B540] text-white text-sm font-bold">
                    {i + 1}
                  </div>
                  <div className="text-left min-w-0 flex-1">
                    <h3 className="font-bold text-[#1F2933] text-sm sm:text-base leading-tight">{step.title}</h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#6B7280] leading-snug">{step.description}</p>
                  </div>
                </div>
                {i < STEPS.length - 1 && (
                  <>
                    <div className="hidden lg:flex items-center shrink-0 px-0.5 xl:px-1 self-center">
                      <ArrowRight className="h-5 w-5 text-[#9CA3AF]" strokeWidth={2} />
                    </div>
                    <div className="lg:hidden flex justify-center py-1">
                      <ArrowRight className="h-5 w-5 text-[#9CA3AF] rotate-90" strokeWidth={2} />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portal Access - responsive padding and form */}
      <section id="find-your-portal" className="bg-[#F5F7F6] py-8 sm:py-12 lg:py-16 border-t border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1F2933]">
              Already a Client? Find Your Portal
            </h2>
            <form onSubmit={handlePortalSubmit} className="mt-4 sm:mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4 sm:items-stretch">
              <div className="flex flex-1 rounded-[12px] border border-[#E5E7EB] bg-white overflow-hidden h-11 sm:h-12 min-w-0">
                <span className="inline-flex items-center px-2 sm:px-3 text-[#6B7280] border-r border-[#E5E7EB] text-xs sm:text-sm shrink-0">
                  https://
                </span>
                <input
                  type="text"
                  placeholder="your company name…"
                  value={portalSlug}
                  onChange={(e) => setPortalSlug(e.target.value)}
                  className="flex-1 min-w-0 h-full px-3 sm:px-4 text-sm sm:text-base bg-transparent outline-none placeholder:text-[#9CA3AF]"
                />
              </div>
              <Button type="submit" className="bg-[#0B6D38] hover:bg-[#094d28] text-white h-11 sm:h-12 px-6 sm:px-8 rounded-[12px] font-medium shrink-0">
                Go to Portal
              </Button>
            </form>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-[#6B7280]">
              Example: yourcompany.tulizastay.com
            </p>
          </div>
        </div>
      </section>

      {/* Pricing - responsive card padding and headings */}
      <section id="pricing" className="bg-white py-8 sm:py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8 lg:mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2933]">Pricing Plans</h2>
            <p className="mt-2 sm:mt-4 text-base sm:text-lg text-[#6B7280]">
              Select the plan that fits your property&apos;s needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto">
            <div className="rounded-[16px] sm:rounded-[20px] bg-white p-5 sm:p-6 lg:p-8 border border-[#E5E7EB] shadow-[0px_10px_30px_rgba(0,0,0,0.08)]">
              <h3 className="font-bold text-[#1F2933] text-lg sm:text-xl">Startup</h3>
              <p className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-[#1F2933]">$29<span className="text-sm sm:text-base font-normal text-[#6B7280]">/month</span></p>
              <ul className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
                {['Up to 10 units', 'Basic booking management'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <Check className="h-4 w-4 shrink-0 text-[#83B540]" strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-6 sm:mt-8 w-full rounded-[12px] border-[#E5E7EB] text-[#1F2933] hover:bg-[#F5F7F6] py-2.5 sm:py-3">
                <Link href="/onboard">Get Started</Link>
              </Button>
            </div>

            <div className="rounded-[16px] sm:rounded-[20px] bg-white p-5 sm:p-6 lg:p-8 border-2 border-[#83B540] shadow-[0px_10px_30px_rgba(0,0,0,0.08)] relative">
              <div className="absolute top-0 left-0 right-0 rounded-t-[16px] sm:rounded-t-[20px] h-1 bg-[#83B540]" />
              <h3 className="font-bold text-[#1F2933] text-lg sm:text-xl">Professional</h3>
              <p className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-[#1F2933]">$99<span className="text-sm sm:text-base font-normal text-[#6B7280]">/month</span></p>
              <ul className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
                {['Advanced booking features'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <Check className="h-4 w-4 shrink-0 text-[#83B540]" strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-6 sm:mt-8 w-full bg-[#0B6D38] hover:bg-[#094d28] text-white rounded-[12px] font-medium py-2.5 sm:py-3">
                <Link href="/onboard">Start 7-Day Free Trial</Link>
              </Button>
            </div>

            <div className="rounded-[16px] sm:rounded-[20px] bg-white p-5 sm:p-6 lg:p-8 border border-[#E5E7EB] shadow-[0px_10px_30px_rgba(0,0,0,0.08)]">
              <h3 className="font-bold text-[#1F2933] text-lg sm:text-xl">Enterprise</h3>
              <p className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-[#1F2933]">Contact Us</p>
              <ul className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
                {['Unlimited units', 'Premium support'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <Check className="h-4 w-4 shrink-0 text-[#83B540]" strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant="outline" asChild className="mt-6 sm:mt-8 w-full rounded-[12px] border-[#E5E7EB] text-[#1F2933] hover:bg-[#F5F7F6] py-2.5 sm:py-3">
                <Link href="/login">Contact Sales</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - responsive grid and padding */}
      <footer className="bg-[#0B6D38] text-white py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <h4 className="font-bold text-white mb-3 sm:mb-4 text-sm sm:text-base">Product</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-white/90 text-xs sm:text-sm">
                <li><Link href="#features" className="hover:text-white">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-white">Pricing</Link></li>
                <li><Link href="/onboard" className="hover:text-white">Start 7-Day Free Trial</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 sm:mb-4 text-sm sm:text-base">Company</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-white/90 text-xs sm:text-sm">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 sm:mb-4 text-sm sm:text-base">Support</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-white/90 text-xs sm:text-sm">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 sm:mb-4 text-sm sm:text-base">Legal</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-white/90 text-xs sm:text-sm">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-4 sm:pt-6 border-t border-white/20 text-center text-xs sm:text-sm text-white/80">
            © Tuliza Stay
          </div>
        </div>
      </footer>

    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    }>
      <HomePageContent />
    </Suspense>
  );
}

function Spinner() {
  return (
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
  );
}
