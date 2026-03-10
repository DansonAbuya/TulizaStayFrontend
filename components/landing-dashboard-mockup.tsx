'use client';

import Image from 'next/image';
import {
  LayoutDashboard,
  Calendar,
  Home,
  Users,
  Sparkles,
  CreditCard,
  BarChart3,
  Settings,
  HelpCircle,
  Search,
  User,
  ChevronDown,
  Share2,
  TrendingUp,
} from 'lucide-react';

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Home, label: 'Properties' },
  { icon: Calendar, label: 'Bookings' },
  { icon: Users, label: 'Guests' },
  { icon: Sparkles, label: 'Staff' },
  { icon: CreditCard, label: 'Payments' },
  { icon: BarChart3, label: 'Reports' },
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help' },
];

/** Line chart with shaded area - data points for trend */
const CHART_POINTS = [30, 50, 42, 68, 55, 72, 62, 78, 70, 85];

/** Dark blue/grey for sidebar and app bar (screenshot style). */
const DASHBOARD_DARK = '#2B3B4B';
const DASHBOARD_DARK_HOVER = 'rgba(255,255,255,0.08)';

/** Dashboard mockup matching screenshot: content header, 3 top cards (third with chart), 2 bottom list cards. */
export function LandingDashboardMockup() {
  const maxY = Math.max(...CHART_POINTS);
  const points = CHART_POINTS.map((y, i) => {
    const x = (i / (CHART_POINTS.length - 1)) * 100;
    const yPct = 100 - (y / maxY) * 80;
    return `${x},${yPct}`;
  }).join(' ');
  const areaPoints = `0,100 ${points} 100,100`;

  return (
    <div className="relative w-full max-w-[280px] min-[380px]:max-w-[340px] sm:max-w-[400px] md:max-w-[480px] lg:max-w-[520px] mx-auto">
      {/* Laptop frame - white */}
      <div className="rounded-lg sm:rounded-xl border border-border bg-white shadow-xl sm:shadow-2xl overflow-hidden">
        {/* Laptop notch */}
        <div className="h-5 sm:h-6 md:h-7 bg-neutral-200 flex items-center justify-center">
          <div className="w-12 sm:w-14 md:w-16 h-1.5 sm:h-2 rounded-full bg-neutral-400/60" />
        </div>
        {/* Screen content - dashboard UI */}
        <div className="flex flex-col bg-white min-h-[200px] sm:min-h-[260px] md:min-h-[320px]">
          {/* Dashboard header bar - dark grey, logo left, profile + search right */}
          <header
            className="flex-shrink-0 h-9 sm:h-10 px-2 sm:px-3 flex items-center justify-between border-b border-white/10"
            style={{ backgroundColor: DASHBOARD_DARK }}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <Image src="/logo.png" alt="" width={18} height={18} className="shrink-0" />
              <span className="text-[10px] sm:text-xs font-semibold text-[#0B6D38] truncate">TulizaStay</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 text-white/85">
              <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <User className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </header>
          <div className="flex flex-1 min-h-0">
            {/* Sidebar - dark grey/black same as screenshot */}
            <aside
              className="w-14 sm:w-16 flex-shrink-0 flex flex-col py-1.5 border-r border-white/10"
              style={{ backgroundColor: DASHBOARD_DARK }}
            >
              <nav className="flex-1 flex flex-col gap-0.5">
                {SIDEBAR_ITEMS.map((item, i) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-md text-[10px] sm:text-xs text-white/90"
                    style={i === 0 ? { backgroundColor: DASHBOARD_DARK_HOVER } : undefined}
                  >
                    <item.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                ))}
              </nav>
            </aside>
            {/* Main: content header, 3 cards (third with chart), 2 list cards */}
            <main className="flex-1 min-w-0 p-2 sm:p-2.5 flex flex-col gap-2 bg-white overflow-hidden">
              <div className="flex items-center justify-between gap-1 flex-shrink-0">
                <h2 className="text-sm sm:text-base font-bold text-neutral-900">Dashboard</h2>
                <div className="flex items-center gap-1">
                  <span className="text-[9px] sm:text-[10px] text-neutral-500 flex items-center gap-0.5">
                    Property <ChevronDown className="h-3 w-3" />
                  </span>
                  <div className="flex rounded-md overflow-hidden border border-neutral-200">
                    <span className="px-1.5 py-0.5 text-[8px] sm:text-[9px] bg-neutral-100 text-neutral-600">Week</span>
                    <span className="px-1.5 py-0.5 text-[8px] sm:text-[9px] bg-neutral-200 text-neutral-800 font-medium">Month</span>
                    <span className="px-1.5 py-0.5 text-[8px] sm:text-[9px] bg-[#0B6D38] text-white">Year</span>
                  </div>
                  <div className="flex items-center gap-1 pl-0.5">
                    <div className="w-5 h-5 rounded-full bg-neutral-300 flex items-center justify-center">
                      <User className="h-2.5 w-2.5 text-neutral-600" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] text-neutral-700 truncate max-w-[48px]">Admin</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5 flex-shrink-0">
                <div className="rounded-lg border border-neutral-200 bg-white p-1.5 shadow-sm">
                  <p className="text-[8px] sm:text-[9px] text-neutral-500">Revenue</p>
                  <p className="text-[10px] sm:text-xs font-bold text-neutral-900">$16,887</p>
                  <p className="text-[7px] sm:text-[8px] text-[#0B6D38] flex items-center gap-0.5 mt-0.5">
                    <TrendingUp className="h-2.5 w-2.5" /> USD ↑ 12%
                  </p>
                </div>
                <div className="rounded-lg border border-neutral-200 bg-white p-1.5 shadow-sm">
                  <p className="text-[8px] sm:text-[9px] text-neutral-500">Bookings</p>
                  <p className="text-[10px] sm:text-xs font-bold text-neutral-900">$1,950</p>
                  <p className="text-[7px] sm:text-[8px] text-[#0B6D38] flex items-center gap-0.5 mt-0.5">
                    <TrendingUp className="h-2.5 w-2.5" /> USD ↑ 8%
                  </p>
                </div>
                <div className="rounded-lg border border-neutral-200 bg-white p-1.5 shadow-sm overflow-hidden">
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <p className="text-[8px] sm:text-[9px] text-neutral-500">Performance</p>
                      <p className="text-[10px] sm:text-xs font-bold text-neutral-900">$10,900</p>
                      <p className="text-[7px] sm:text-[8px] text-[#0B6D38] flex items-center gap-0.5">
                        <TrendingUp className="h-2.5 w-2.5" /> USD ↑ 5%
                      </p>
                    </div>
                    <button type="button" className="text-[7px] text-neutral-500 flex items-center gap-0.5 shrink-0">
                      <Share2 className="h-2.5 w-2.5" /> Share
                    </button>
                  </div>
                  <div className="mt-1 h-10 rounded border border-neutral-100 overflow-hidden bg-neutral-50/80">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full block">
                      <defs>
                        <linearGradient id="landingChartFill" x1="0" y1="1" x2="0" y2="0">
                          <stop offset="0%" stopColor="#0B6D38" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#0B6D38" stopOpacity="0.03" />
                        </linearGradient>
                      </defs>
                      <polygon points={areaPoints} fill="url(#landingChartFill)" />
                      <polyline points={points} fill="none" stroke="#0B6D38" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-[6px] text-neutral-400 mt-0.5">Day 1 · Day 2 · Day 3 · …</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1.5 flex-1 min-h-0">
                <div className="rounded-lg border border-neutral-200 bg-white p-1.5 shadow-sm overflow-hidden">
                  <p className="text-[9px] font-semibold text-neutral-800 mb-1">Transactions</p>
                  <ul className="space-y-0.5 text-[8px] sm:text-[9px]">
                    <li className="flex justify-between"><span className="text-neutral-600">Revenue</span><span className="text-blue-600 font-medium">42,000</span></li>
                    <li className="flex justify-between"><span className="text-neutral-600">Bookings</span><span className="text-[#0B6D38] font-medium">42,000</span></li>
                    <li className="flex justify-between"><span className="text-neutral-600">Pending</span><span className="text-red-600 font-medium">10,000</span></li>
                  </ul>
                  <button type="button" className="text-[7px] text-blue-600 mt-1 font-medium">View all</button>
                </div>
                <div className="rounded-lg border border-neutral-200 bg-white p-1.5 shadow-sm overflow-hidden">
                  <p className="text-[9px] font-semibold text-neutral-800 mb-1">Quick stats</p>
                  <ul className="space-y-0.5 text-[8px] sm:text-[9px] text-neutral-600">
                    <li className="flex justify-between"><span>Occupancy</span><span className="text-neutral-800 font-medium">100%</span></li>
                    <li className="flex justify-between"><span>Check-ins</span><span className="text-neutral-800 font-medium">10</span></li>
                    <li className="flex justify-between"><span>Guests</span><span className="text-neutral-800 font-medium">24</span></li>
                  </ul>
                </div>
              </div>
            </main>
          </div>
        </div>
        {/* Laptop base */}
        <div className="h-2 sm:h-3 bg-neutral-200 rounded-b-lg" />
      </div>
    </div>
  );
}
