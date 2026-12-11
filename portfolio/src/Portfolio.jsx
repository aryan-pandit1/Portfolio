import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  Copy,
  Check,
  Sun,
  Moon,
  Grid,
  Layers,
  ArrowLeftRight,
  Calendar,
  Clock,
  Train,
  Users,
  Mail,
  Info,
  Frame,
  Bell,
  GraduationCap,
  MapPin,
  Monitor,
  Smartphone,
  RotateCcw,
} from 'lucide-react';

/**
 * ============================================================================
 * INLINE BRAND SVG ICONS
 * Defined locally so the app never breaks on newer lucide-react versions
 * where brand icons were removed.
 * ============================================================================
 */
const GithubIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FigmaIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
  </svg>
);

/**
 * ============================================================================
 * REUSABLE UTILITY: Lightweight Scroll Reveal
 * Uses IntersectionObserver and respects prefers-reduced-motion.
 * ============================================================================
 */
const Reveal = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * ============================================================================
 * COMPONENT 1: Navbar
 * ============================================================================
 */
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Creative', href: '#creative' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F7F6F2]/90 backdrop-blur-md border-b border-[#E5E5E5]">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="text-sm sm:text-base font-semibold tracking-[0.14em] uppercase text-[#171717] hover:text-[#465BDB] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465BDB] rounded-sm"
        >
          ARYAN PANDIT<span className="text-[#465BDB]">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {navLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-sm text-[#777777] hover:text-[#171717] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465BDB] rounded-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="text-xs font-mono uppercase tracking-[0.12em] px-4 py-2.5 border border-[#171717] text-[#171717] hover:bg-[#465BDB] hover:border-[#465BDB] hover:text-[#F7F6F2] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465BDB]"
          >
            Let&apos;s Connect
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2.5 -mr-2 text-[#171717] hover:text-[#465BDB] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465BDB]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F7F6F2] border-b border-[#E5E5E5] px-5 pb-6 pt-2">
          <ul className="flex flex-col divide-y divide-[#E5E5E5]">
            {navLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block py-3.5 text-base font-medium text-[#171717] hover:text-[#465BDB] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="mt-4 block w-full text-center text-xs font-mono uppercase tracking-[0.12em] px-4 py-3 bg-[#171717] text-[#F7F6F2] hover:bg-[#465BDB] transition-colors"
          >
            Let&apos;s Connect
          </a>
        </div>
      )}
    </header>
  );
};

/**
 * ============================================================================
 * COMPONENT 2: Hero
 * Editorial 12-column hero with interactive Swiss-grid drafting specimen.
 * ============================================================================
 */
const Hero = () => {
  const [canvasMode, setCanvasMode] = useState('editorial');
  const [showGrid, setShowGrid] = useState(true);
  const [hoveredCoord, setHoveredCoord] = useState({ x: 48, y: 32 });

  const handleCanvasMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setHoveredCoord({ x, y });
  };

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative border-b border-[#E5E5E5] pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left 7 Columns */}
          <div className="lg:col-span-7">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#E5E5E5] bg-[#FFFFFF]/80 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#465BDB] opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#465BDB]"></span>
              </span>
              <span className="text-xs font-mono tracking-wide text-[#171717]">
                Open to UI/UX Design Internship Opportunities
              </span>
            </div>

            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-[#777777] mb-4">
              HELLO, I&apos;M ARYAN PANDIT.
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[#171717] mb-7">
              Designing digital experiences where{' '}
              <span className="font-serif italic font-normal text-[#465BDB] tracking-[-0.01em]">
                creativity
              </span>{' '}
              meets technology.
            </h1>

            <p className="text-base sm:text-lg text-[#777777] leading-relaxed max-w-2xl mb-10">
              I&apos;m an Artificial Intelligence undergraduate at IIIT Vadodara, exploring the
              intersection of UI/UX design, visual creativity, and full-stack development. I enjoy
              transforming complex ideas into intuitive and meaningful digital experiences.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('#work')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#171717] text-[#F7F6F2] text-sm font-medium hover:bg-[#465BDB] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465BDB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2]"
              >
                Explore My Work
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#171717] text-[#171717] text-sm font-medium hover:border-[#465BDB] hover:text-[#465BDB] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465BDB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2]"
              >
                Let&apos;s Connect
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Interactive Swiss-Grid Drafting Specimen */}
          <div className="lg:col-span-5">
            <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-4 sm:p-5">
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E5E5E5]">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#777777]">
                  Canvas / 01
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setCanvasMode((m) => (m === 'editorial' ? 'wireframe' : 'editorial'))
                    }
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono border transition-colors ${
                      canvasMode === 'wireframe'
                        ? 'border-[#465BDB] bg-[#465BDB] text-[#F7F6F2]'
                        : 'border-[#E5E5E5] text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    {canvasMode === 'editorial' ? 'Editorial' : 'Wireframe'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowGrid((g) => !g)}
                    aria-label="Toggle drafting grid overlay"
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono border transition-colors ${
                      showGrid
                        ? 'border-[#171717] bg-[#171717] text-[#F7F6F2]'
                        : 'border-[#E5E5E5] text-[#777777] hover:border-[#171717]'
                    }`}
                  >
                    <Grid className="w-3 h-3" />
                    Grid
                  </button>
                </div>
              </div>

              <div
                onMouseMove={handleCanvasMove}
                className="relative h-72 sm:h-80 border border-[#E5E5E5] bg-[#F7F6F2] overflow-hidden select-none p-5 flex flex-col justify-between"
              >
                {showGrid && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none opacity-60"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, #E5E5E5 1px, transparent 1px), linear-gradient(to bottom, #E5E5E5 1px, transparent 1px)',
                      backgroundSize: '28px 28px',
                    }}
                  />
                )}

                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#777777]">
                  <span>CRAFT + SYSTEMS</span>
                  <span>
                    X:{String(hoveredCoord.x).padStart(2, '0')} Y:
                    {String(hoveredCoord.y).padStart(2, '0')}
                  </span>
                </div>

                <div className="relative z-10 my-auto">
                  {canvasMode === 'editorial' ? (
                    <div className="space-y-4">
                      <div className="flex items-baseline justify-between border-b border-[#171717]/15 pb-3">
                        <span className="font-serif italic text-4xl sm:text-5xl text-[#171717] leading-none">
                          Aa
                        </span>
                        <span className="text-[11px] font-mono text-[#465BDB]">
                          Instrument Serif / Plus Jakarta
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5">
                        <div className="p-2.5 bg-[#FFFFFF] border border-[#E5E5E5]">
                          <div className="w-4 h-4 bg-[#171717] mb-2" />
                          <p className="text-[10px] font-mono text-[#777777]">#171717</p>
                          <p className="text-[11px] font-medium text-[#171717]">Ink</p>
                        </div>
                        <div className="p-2.5 bg-[#FFFFFF] border border-[#E5E5E5]">
                          <div className="w-4 h-4 bg-[#465BDB] mb-2" />
                          <p className="text-[10px] font-mono text-[#777777]">#465BDB</p>
                          <p className="text-[11px] font-medium text-[#171717]">Cobalt</p>
                        </div>
                        <div className="p-2.5 bg-[#FFFFFF] border border-[#E5E5E5]">
                          <div className="w-4 h-4 bg-[#F7F6F2] border border-[#E5E5E5] mb-2" />
                          <p className="text-[10px] font-mono text-[#777777]">#F7F6F2</p>
                          <p className="text-[11px] font-medium text-[#171717]">Paper</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="border border-dashed border-[#465BDB] p-3 bg-[#FFFFFF]/80">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono text-[#465BDB]">
                            COMPONENT: HERO_HEADER
                          </span>
                          <span className="text-[10px] font-mono text-[#777777]">12-COL</span>
                        </div>
                        <div className="h-3 w-3/4 bg-[#E5E5E5] mb-1.5" />
                        <div className="h-2 w-1/2 bg-[#E5E5E5]" />
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="border border-dashed border-[#171717]/40 p-2.5 bg-[#FFFFFF]/60">
                          <span className="text-[10px] font-mono text-[#777777] block mb-1.5">
                            UX / FLOW
                          </span>
                          <div className="h-2 w-full bg-[#E5E5E5]" />
                        </div>
                        <div className="border border-dashed border-[#171717]/40 p-2.5 bg-[#FFFFFF]/60">
                          <span className="text-[10px] font-mono text-[#777777] block mb-1.5">
                            CODE / REACT
                          </span>
                          <div className="h-2 w-4/5 bg-[#E5E5E5]" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[#E5E5E5] text-[10px] font-mono text-[#777777]">
                  <span>ILLUSTRATION → UI → CODE</span>
                  <span className="text-[#171717]">IIIT VADODARA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * SUB-COMPONENT: Circular SVG Progress Ring (Used in Real Semtrek UI)
 * ============================================================================
 */
const CircularRing = ({ percentage, color = '#10B981', trackColor = '#E2E8F0', size = 84 }) => {
  const strokeWidth = 7;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <span className="absolute text-sm font-bold tracking-tight">{clamped}%</span>
    </div>
  );
};

/**
 * ============================================================================
 * SUB-COMPONENT: Real SEMTREK Interactive Preview (Desktop & Mobile)
 * Faithfully modeled after the real Semtrek Semester 3 Dashboard UI.
 * ============================================================================
 */
const SemtrekMockup = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [viewport, setViewport] = useState('desktop'); // 'desktop' | 'mobile'
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [simulatedCgpa, setSimulatedCgpa] = useState(8.7);

  // Real baseline stats from Semtrek Semester 3
  const [schedule, setSchedule] = useState([
    {
      id: 'maths',
      name: 'Maths',
      time: '01:45 PM - 03:15 PM',
      room: '2113',
      status: null, // null | 'present' | 'absent'
    },
    {
      id: 'evs',
      name: 'EVS',
      time: '11:15 AM - 12:30 PM',
      room: '2118',
      status: null,
    },
  ]);

  const basePresent = 85;
  const baseAbsent = 6;

  const addedPresent = schedule.filter((c) => c.status === 'present').length;
  const addedAbsent = schedule.filter((c) => c.status === 'absent').length;

  const totalPresent = basePresent + addedPresent;
  const totalAbsent = baseAbsent + addedAbsent;
  const totalClasses = totalPresent + totalAbsent;
  const attendancePct = Math.round((totalPresent / totalClasses) * 100);
  const remainingCount = schedule.filter((c) => c.status === null).length;

  const markClass = (id, status) => {
    setSchedule((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: item.status === status ? null : status } : item
      )
    );
  };

  const markAllAbsent = () => {
    setSchedule((prev) => prev.map((item) => ({ ...item, status: 'absent' })));
  };

  const resetSchedule = () => {
    setSchedule((prev) => prev.map((item) => ({ ...item, status: null })));
  };

  const navTabs = ['Dashboard', 'Attendance', 'GPA Calculator', 'Internals'];

  const appBg = darkMode
    ? 'bg-[#0F1117] text-[#F1F5F9]'
    : 'bg-gradient-to-br from-[#F4F6FD] via-[#F7F6FC] to-[#EEF2FF] text-[#1E293B]';
  const cardBg = darkMode
    ? 'bg-[#181B24] border-[#262B38]'
    : 'bg-[#FFFFFF]/95 border-[#E2E8F0] shadow-sm';
  const subCardBg = darkMode
    ? 'bg-[#1E2230] border-[#2B3142]'
    : 'bg-[#F8FAFC] border-[#E2E8F0]';
  const mutedText = darkMode ? 'text-[#94A3B8]' : 'text-[#64748B]';

  return (
    <div className="space-y-4">
      {/* External Preview Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#FFFFFF] border border-[#E5E5E5]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#777777]">
          <Info className="w-3.5 h-3.5 text-[#465BDB]" />
          <span>Interactive Semtrek UI — Click Present / Absent to update live attendance rings</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Desktop / Mobile Switcher */}
          <div className="inline-flex border border-[#E5E5E5] bg-[#F7F6F2]">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono transition-colors ${
                viewport === 'desktop'
                  ? 'bg-[#171717] text-[#F7F6F2]'
                  : 'text-[#777777] hover:text-[#171717]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono transition-colors ${
                viewport === 'mobile'
                  ? 'bg-[#171717] text-[#F7F6F2]'
                  : 'text-[#777777] hover:text-[#171717]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Mobile
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#E5E5E5] hover:border-[#171717] text-[#171717] bg-[#F7F6F2] transition-colors"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>

      {/* App Preview Frame */}
      <div
        className={`mx-auto transition-all duration-300 border border-[#E5E5E5] overflow-hidden ${
          viewport === 'mobile' ? 'max-w-[390px] rounded-2xl shadow-lg' : 'w-full'
        }`}
      >
        <div className={`${appBg} p-4 sm:p-6 transition-colors duration-300`}>
          {/* Floating Pill Top Navbar (Exact Semtrek Layout) */}
          <div
            className={`mx-auto max-w-4xl rounded-full border px-4 py-2 mb-6 flex items-center justify-between gap-3 ${cardBg}`}
          >
            {/* Brand */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-7 h-7 rounded-lg bg-[#1E293B] text-[#FBBF24] flex items-center justify-center">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold tracking-tight">Semtrek</p>
                {viewport === 'desktop' && (
                  <p className={`text-[9px] ${mutedText}`}>Your Academic Companion</p>
                )}
              </div>
            </div>

            {/* Center Pill Tabs */}
            {viewport === 'desktop' && (
              <div className="hidden md:flex items-center gap-1">
                {navTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      activeTab === tab
                        ? 'bg-[#2563EB]/12 text-[#2563EB] font-semibold'
                        : `${mutedText} hover:text-[#2563EB]`
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            )}

            {/* Right Utility Icons */}
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <Bell className={`w-4 h-4 ${mutedText}`} />
                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#EF4444] text-white text-[9px] font-bold flex items-center justify-center">
                  8
                </span>
              </div>
              {viewport === 'desktop' && (
                <>
                  <Calendar className={`w-4 h-4 hidden sm:block ${mutedText}`} />
                  <Grid className={`w-4 h-4 hidden sm:block ${mutedText}`} />
                </>
              )}
              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                aria-label="Toggle Semtrek dark mode"
                className={`p-1 rounded-full hover:bg-black/5 ${mutedText}`}
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
              <div className="flex items-center gap-1.5 pl-1">
                <span className="w-6 h-6 rounded-full bg-[#171717] text-white text-[10px] font-semibold flex items-center justify-center">
                  A
                </span>
                {viewport === 'desktop' && (
                  <span className="text-xs font-semibold hidden sm:inline">Aryan</span>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Tab Strip */}
          {viewport === 'mobile' && (
            <div className="flex gap-1.5 overflow-x-auto pb-3 mb-3">
              {navTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1 rounded-full text-[11px] whitespace-nowrap font-medium ${
                    activeTab === tab
                      ? 'bg-[#2563EB] text-white'
                      : `${cardBg} ${mutedText}`
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}

          {/* Dashboard Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h4 className="text-xl sm:text-2xl font-bold tracking-tight">
                {activeTab === 'Dashboard' ? 'Dashboard' : activeTab}
              </h4>
              <p className={`text-xs ${mutedText}`}>Welcome back, @aryan 👋</p>
            </div>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#2563EB]/10 text-[#2563EB]">
              Active: Semester 3
            </span>
          </div>

          {/* TAB: GPA Calculator Interactive Mini-View */}
          {activeTab === 'GPA Calculator' ? (
            <div className={`rounded-2xl border p-5 ${cardBg} space-y-4`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                    Interactive CGPA Simulator
                  </p>
                  <p className="text-sm font-semibold mt-0.5">Adjust expected Semester 3 SPI</p>
                </div>
                <span className="text-2xl font-bold text-[#2563EB]">
                  {simulatedCgpa.toFixed(1)}
                  <span className={`text-xs font-normal ${mutedText}`}>/10</span>
                </span>
              </div>
              <input
                type="range"
                min="6.0"
                max="10.0"
                step="0.1"
                value={simulatedCgpa}
                onChange={(e) => setSimulatedCgpa(parseFloat(e.target.value))}
                className="w-full accent-[#2563EB]"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#64748B]">
                <span>6.0</span>
                <span>Target: 8.5+</span>
                <span>10.0</span>
              </div>
            </div>
          ) : (
            <>
              {/* 4 Top Metric Cards */}
              <div
                className={`grid gap-3.5 mb-4 ${
                  viewport === 'mobile' ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4'
                }`}
              >
                {/* Card 1: Overall Attendance */}
                <div className={`rounded-2xl border p-4 flex flex-col items-center text-center ${cardBg}`}>
                  <p className={`text-[10px] font-bold uppercase tracking-wider mb-2.5 ${mutedText}`}>
                    OVERALL ATTENDANCE (SEM 3)
                  </p>
                  <CircularRing
                    percentage={attendancePct}
                    color={attendancePct >= 75 ? '#10B981' : '#EF4444'}
                    trackColor={darkMode ? '#262B38' : '#E2E8F0'}
                    size={76}
                  />
                  <span
                    className={`mt-2 text-[10px] font-bold uppercase tracking-wider ${
                      attendancePct >= 75 ? 'text-[#10B981]' : 'text-[#EF4444]'
                    }`}
                  >
                    {attendancePct >= 75 ? 'GOOD STANDING' : 'BELOW 75%'}
                  </span>
                </div>

                {/* Card 2: CGPA */}
                <div className={`rounded-2xl border p-4 flex flex-col justify-between ${cardBg}`}>
                  <p className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                    CGPA
                  </p>
                  <div className="my-3">
                    <span className="text-2xl font-bold text-[#EF4444]">
                      {simulatedCgpa.toFixed(1)}
                    </span>
                    <span className={`text-xs ${mutedText}`}>/10</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('GPA Calculator')}
                    className="text-[10px] text-left text-[#2563EB] hover:underline font-medium"
                  >
                    Simulate in GPA Calculator →
                  </button>
                </div>

                {/* Card 3: Average Internals */}
                <div className={`rounded-2xl border p-4 flex flex-col justify-between ${cardBg}`}>
                  <p className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                    AVERAGE INTERNALS
                  </p>
                  <div className="my-3">
                    <span className="text-2xl font-bold">0</span>
                    <span className={`text-xs ${mutedText}`}>/100</span>
                  </div>
                  <p className={`text-[10px] ${mutedText}`}>Mid-sem scores pending</p>
                </div>

                {/* Card 4: Total Courses */}
                <div className={`rounded-2xl border p-4 flex flex-col justify-between ${cardBg}`}>
                  <p className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                    TOTAL COURSES
                  </p>
                  <div className="my-3 flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold">8</span>
                    <span className={`text-xs ${mutedText}`}>Courses</span>
                  </div>
                  <p className={`text-[10px] ${mutedText}`}>👉 Click to view &amp; manage</p>
                </div>
              </div>

              {/* Green Health Banner */}
              <div
                className={`rounded-xl border-l-4 border-l-[#10B981] border px-4 py-2.5 mb-5 text-xs font-medium flex items-center justify-between gap-2 ${
                  darkMode
                    ? 'bg-[#10B981]/10 border-[#10B981]/25 text-[#6EE7B7]'
                    : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                }`}
              >
                <span>
                  ✅ Your active semester attendance is healthy at{' '}
                  <strong className="font-bold">{attendancePct}%</strong>. Keep it up!
                </span>
              </div>

              {/* Bottom 2-Column Grid: Today's Schedule + Attendance Overview */}
              <div
                className={`grid gap-4 ${
                  viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
                }`}
              >
                {/* Left: Today's Schedule */}
                <div className={viewport === 'mobile' ? '' : 'lg:col-span-7'}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <h5 className="text-sm font-bold">Today&apos;s Schedule</h5>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#2563EB]/10 text-[#2563EB]">
                        {remainingCount} Remaining
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={resetSchedule}
                        className="px-2.5 py-1 rounded-lg bg-[#F59E0B] text-white text-[10px] font-semibold hover:bg-[#D97706] transition-colors inline-flex items-center gap-1"
                      >
                        {remainingCount < 2 && <RotateCcw className="w-2.5 h-2.5" />}
                        Day Off
                      </button>
                      <button
                        type="button"
                        onClick={markAllAbsent}
                        className="px-2.5 py-1 rounded-lg bg-[#EF4444] text-white text-[10px] font-semibold hover:bg-[#DC2626] transition-colors"
                      >
                        Absent All
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {schedule.map((course) => (
                      <div
                        key={course.id}
                        className={`rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-3 ${cardBg}`}
                      >
                        <div>
                          <p className="text-sm font-bold">{course.name}</p>
                          <div className={`flex items-center gap-1.5 text-[11px] mt-0.5 ${mutedText}`}>
                            <Clock className="w-3 h-3" />
                            <span>{course.time}</span>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded text-[10px] font-medium ${subCardBg}`}
                          >
                            <MapPin className="w-2.5 h-2.5 text-[#2563EB]" />
                            {course.room}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => markClass(course.id, 'present')}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wide transition-all ${
                              course.status === 'present'
                                ? 'bg-[#059669] text-white ring-2 ring-[#10B981]/50'
                                : 'bg-[#10B981] text-white hover:bg-[#059669]'
                            }`}
                          >
                            PRESENT
                          </button>
                          <button
                            type="button"
                            onClick={() => markClass(course.id, 'absent')}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wide transition-all ${
                              course.status === 'absent'
                                ? 'bg-[#B91C1C] text-white ring-2 ring-[#EF4444]/50'
                                : 'bg-[#EF4444] text-white hover:bg-[#DC2626]'
                            }`}
                          >
                            ABSENT
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Attendance Overview (Sem 3) */}
                <div
                  className={`${
                    viewport === 'mobile' ? '' : 'lg:col-span-5'
                  } rounded-2xl border p-4 flex flex-col justify-between ${cardBg}`}
                >
                  <p className={`text-[11px] font-bold uppercase tracking-wider mb-3 ${mutedText}`}>
                    ATTENDANCE OVERVIEW (SEM 3)
                  </p>

                  <div className="flex justify-center my-2">
                    <CircularRing
                      percentage={attendancePct}
                      color="#2563EB"
                      trackColor={darkMode ? '#262B38' : '#E2E8F0'}
                      size={88}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <div className={`rounded-lg border px-3 py-2 flex items-center justify-between text-xs ${subCardBg}`}>
                      <span className={mutedText}>Present:</span>
                      <span className="font-bold">{totalPresent}</span>
                    </div>
                    <div className={`rounded-lg border px-3 py-2 flex items-center justify-between text-xs ${subCardBg}`}>
                      <span className={mutedText}>Absent:</span>
                      <span className="font-bold">{totalAbsent}</span>
                    </div>
                    <div className={`rounded-lg border px-3 py-2 flex items-center justify-between text-xs ${subCardBg}`}>
                      <span className={mutedText}>Total Classes:</span>
                      <span className="font-bold">{totalClasses}</span>
                    </div>
                    <div className={`rounded-lg border px-3 py-2 flex items-center justify-between text-xs ${subCardBg}`}>
                      <span className={mutedText}>Active Courses:</span>
                      <span className="font-bold">8</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * SUB-COMPONENT: Interactive IRCTC Mobile UX Redesign Mockup
 * ============================================================================
 */
const IrctcMockup = () => {
  const [viewMode, setViewMode] = useState('redesigned');
  const [fromStation, setFromStation] = useState({ code: 'ADI', name: 'Ahmedabad Jn' });
  const [toStation, setToStation] = useState({ code: 'NDLS', name: 'New Delhi' });
  const [selectedClass, setSelectedClass] = useState('3A');
  const [selectedBerth, setSelectedBerth] = useState('Lower');

  const swapStations = () => {
    setFromStation(toStation);
    setToStation(fromStation);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#FFFFFF] border border-[#E5E5E5]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('redesigned')}
            className={`px-3 py-1.5 text-xs font-mono transition-colors ${
              viewMode === 'redesigned'
                ? 'bg-[#171717] text-[#F7F6F2]'
                : 'text-[#777777] hover:text-[#171717]'
            }`}
          >
            Redesigned Screens (3)
          </button>
          <button
            type="button"
            onClick={() => setViewMode('comparison')}
            className={`px-3 py-1.5 text-xs font-mono transition-colors ${
              viewMode === 'comparison'
                ? 'bg-[#171717] text-[#F7F6F2]'
                : 'text-[#777777] hover:text-[#171717]'
            }`}
          >
            Original vs. Redesigned
          </button>
        </div>
        <span className="text-[11px] font-mono text-[#777777]">Interactive Concept Screens</span>
      </div>

      {viewMode === 'redesigned' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* SCREEN 01: Search Home */}
          <div className="bg-[#FFFFFF] border border-[#E5E5E5] p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5E5E5]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#465BDB]">
                  01 / Search Home
                </span>
                <Train className="w-3.5 h-3.5 text-[#777777]" />
              </div>

              <h4 className="text-sm font-semibold text-[#171717] mb-3">Plan your journey</h4>

              <div className="relative space-y-2 mb-4">
                <div className="p-2.5 bg-[#F7F6F2] border border-[#E5E5E5]">
                  <p className="text-[10px] font-mono text-[#777777]">FROM</p>
                  <p className="text-xs font-semibold text-[#171717]">
                    {fromStation.code} — {fromStation.name}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={swapStations}
                  aria-label="Swap departure and arrival stations"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 bg-[#171717] text-[#F7F6F2] hover:bg-[#465BDB] flex items-center justify-center transition-colors"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                </button>

                <div className="p-2.5 bg-[#F7F6F2] border border-[#E5E5E5]">
                  <p className="text-[10px] font-mono text-[#777777]">TO</p>
                  <p className="text-xs font-semibold text-[#171717]">
                    {toStation.code} — {toStation.name}
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-[10px] font-mono text-[#777777] mb-1.5">TRAVEL CLASS</p>
                <div className="flex gap-1.5">
                  {['SL', '3A', '2A', '1A'].map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setSelectedClass(cls)}
                      className={`flex-1 py-1.5 text-[11px] font-mono border transition-colors ${
                        selectedClass === cls
                          ? 'border-[#465BDB] bg-[#465BDB] text-[#FFFFFF]'
                          : 'border-[#E5E5E5] text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E5E5]">
              <div className="w-full py-2.5 bg-[#171717] text-[#F7F6F2] text-center text-xs font-medium">
                Search Trains ({selectedClass})
              </div>
            </div>
          </div>

          {/* SCREEN 02: Train Results */}
          <div className="bg-[#FFFFFF] border border-[#E5E5E5] p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5E5E5]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#465BDB]">
                  02 / Train Results
                </span>
                <Clock className="w-3.5 h-3.5 text-[#777777]" />
              </div>

              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-semibold">
                  {fromStation.code} → {toStation.code}
                </span>
                <span className="font-mono text-[10px] text-[#777777]">Fri, 14 Nov</span>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    name: 'Rajdhani Express',
                    time: '17:40 → 07:30',
                    status: 'AVL 24',
                    statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
                    fare: '₹1,840',
                  },
                  {
                    name: 'Ashram Express',
                    time: '19:20 → 10:05',
                    status: 'RAC 06',
                    statusColor: 'text-amber-700 bg-amber-50 border-amber-200',
                    fare: '₹1,295',
                  },
                  {
                    name: 'Swarna Jayanti',
                    time: '21:10 → 11:45',
                    status: 'WL 12',
                    statusColor: 'text-rose-700 bg-rose-50 border-rose-200',
                    fare: '₹1,260',
                  },
                ].map((train, i) => (
                  <div key={i} className="p-2.5 bg-[#F7F6F2] border border-[#E5E5E5] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#171717]">{train.name}</span>
                      <span className="text-xs font-mono font-semibold">{train.fare}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono text-[#777777]">{train.time}</span>
                      <span className={`px-1.5 py-0.5 text-[10px] font-mono border ${train.statusColor}`}>
                        {train.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#777777] pt-3 mt-3 border-t border-[#E5E5E5]">
              Clear color-coded AVL / RAC / WL hierarchy
            </p>
          </div>

          {/* SCREEN 03: Passenger & Berth Selection */}
          <div className="bg-[#FFFFFF] border border-[#E5E5E5] p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5E5E5]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#465BDB]">
                  03 / Passenger &amp; Berth
                </span>
                <Users className="w-3.5 h-3.5 text-[#777777]" />
              </div>

              <div className="p-2.5 bg-[#F7F6F2] border border-[#E5E5E5] mb-3">
                <p className="text-[10px] font-mono text-[#777777]">PASSENGER 01</p>
                <p className="text-xs font-medium text-[#171717] mt-0.5">Aryan Pandit • 20, M</p>
              </div>

              <div className="mb-4">
                <p className="text-[10px] font-mono text-[#777777] mb-1.5">BERTH PREFERENCE</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {['Lower', 'Side Lower', 'Upper', 'No Pref'].map((berth) => (
                    <button
                      key={berth}
                      type="button"
                      onClick={() => setSelectedBerth(berth)}
                      className={`py-1.5 text-[11px] font-mono border transition-colors ${
                        selectedBerth === berth
                          ? 'border-[#465BDB] bg-[#465BDB] text-[#FFFFFF]'
                          : 'border-[#E5E5E5] text-[#171717]'
                      }`}
                    >
                      {berth}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-2.5 border border-[#E5E5E5] space-y-1 text-[11px]">
                <div className="flex justify-between text-[#777777]">
                  <span>Base Fare ({selectedClass})</span>
                  <span className="font-mono">₹1,750</span>
                </div>
                <div className="flex justify-between text-[#777777]">
                  <span>GST &amp; Convenience</span>
                  <span className="font-mono">₹90</span>
                </div>
                <div className="flex justify-between font-semibold text-[#171717] pt-1.5 border-t border-[#E5E5E5]">
                  <span>Total Payable</span>
                  <span className="font-mono">₹1,840</span>
                </div>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-[#E5E5E5]">
              <div className="w-full py-2.5 bg-[#465BDB] text-[#FFFFFF] text-center text-xs font-medium">
                Continue to Payment
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-dashed border-[#777777]/50 bg-[#FFFFFF] p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
            <Frame className="w-7 h-7 text-[#777777] mb-3" />
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] mb-2">
              Original IRCTC Screenshot
            </p>
            <p className="text-sm text-[#777777] max-w-xs">
              Reserved frame for original IRCTC app screenshots to show an accurate side-by-side
              comparison.
            </p>
          </div>

          <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-6 flex flex-col justify-between min-h-[300px]">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#465BDB]">
                Redesigned Concept — Key Improvements
              </span>
              <h4 className="text-lg font-semibold text-[#171717] mt-2 mb-4">
                Reduced Cognitive Load &amp; Clearer Hierarchy
              </h4>
              <ul className="space-y-2.5 text-sm text-[#777777]">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#465BDB] font-mono text-xs mt-0.5">01</span>
                  <span>
                    Replaced dense promotional banners with a focused station &amp; date entry card.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#465BDB] font-mono text-xs mt-0.5">02</span>
                  <span>
                    Introduced scannable color-coded badges for AVL, RAC, and WL train states.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#465BDB] font-mono text-xs mt-0.5">03</span>
                  <span>
                    Surfaced itemized fare breakdown upfront before the final payment step.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * ============================================================================
 * COMPONENT 3: Selected Work Section
 * ============================================================================
 */
const WorkSection = () => {
  return (
    <section id="work" className="py-20 sm:py-28 lg:py-32 border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 mb-16 border-b border-[#E5E5E5]">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#465BDB] mb-3">
                01 / Selected Work
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#171717]">
                Featured Case Studies
              </h2>
            </div>
            <p className="text-sm text-[#777777] max-w-sm">
              A focused selection of product design and full-stack engineering work, clearly
              distinguishing built platforms from conceptual UX studies.
            </p>
          </div>
        </Reveal>

        <div className="space-y-24 lg:space-y-32">
          {/* ================= PROJECT 01: SEMTREK ================= */}
          <Reveal>
            <article className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#465BDB]">
                      Project 01
                    </span>
                    <span className="text-[#E5E5E5]">/</span>
                    <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 border border-[#E5E5E5] bg-[#FFFFFF] text-[#171717]">
                      Product Design &amp; Full-Stack Development
                    </span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#171717]">
                    SEMTREK
                  </h3>
                  <p className="text-sm font-mono text-[#777777] mt-1">
                    Student Academic Management Platform
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
                  {['React.js', 'Vite', 'Django REST Framework', 'PostgreSQL'].map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-1 border border-[#E5E5E5] text-[#777777]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-base sm:text-lg text-[#777777] leading-relaxed max-w-3xl">
                A student-focused platform that brings academic information, attendance, performance
                tracking, and student productivity tools into one place.
              </p>

              {/* Real Interactive Semtrek Preview */}
              <SemtrekMockup />

              {/* 3-Column Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#E5E5E5]">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#171717] mb-3">
                    Overview &amp; Key Features
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#777777]">
                    <li>• Attendance management &amp; standing alerts</li>
                    <li>• Academic performance &amp; internals tracking</li>
                    <li>• CGPA prediction calculator</li>
                    <li>• Today&apos;s schedule &amp; timetable</li>
                    <li>• Student productivity workflows</li>
                    <li>• Light &amp; Dark mode support</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#171717] mb-3">
                    Design Decisions
                  </h4>
                  <p className="text-sm text-[#777777] leading-relaxed">
                    Designed a floating pill navigation bar and clear circular attendance rings so
                    students can check their semester standing at a glance and mark daily classes
                    Present or Absent in a single tap.
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#171717] mb-3">
                    My Contribution
                  </h4>
                  <p className="text-sm text-[#777777] leading-relaxed">
                    Worked on frontend development, application logic, interface organization,
                    navigation architecture, and user-facing features across desktop and mobile
                    viewports.
                  </p>
                </div>
              </div>

              {/* Real External Links */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://semtrek.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-wider bg-[#171717] text-[#F7F6F2] hover:bg-[#465BDB] transition-colors"
                >
                  Live Project
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://www.figma.com/design/1fy58BsZrQG7yttDKTALx4/Semtrek?node-id=0-1&p=f&t=xX9Lyo0j3dMXa4Ft-0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider border border-[#171717] text-[#171717] hover:bg-[#465BDB] hover:border-[#465BDB] hover:text-[#FFFFFF] transition-colors"
                >
                  <FigmaIcon className="w-3.5 h-3.5" />
                  Figma Design File
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://github.com/aryan-pandit1/Semtrek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider border border-[#171717] text-[#171717] hover:bg-[#465BDB] hover:border-[#465BDB] hover:text-[#FFFFFF] transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  GitHub Repository
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          </Reveal>

          <div className="border-t border-[#E5E5E5]" />

          {/* ================= PROJECT 02: IRCTC RAIL REDESIGN ================= */}
          <Reveal>
            <article className="space-y-10">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#465BDB]/40 bg-[#465BDB]/5 text-[#465BDB] text-[11px] font-mono uppercase tracking-[0.12em]">
                  <Info className="w-3.5 h-3.5" />
                  Self-Initiated UI/UX Concept Project — Not Affiliated with IRCTC
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#465BDB]">
                        Project 02
                      </span>
                      <span className="text-[#E5E5E5]">/</span>
                      <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 border border-[#E5E5E5] bg-[#FFFFFF] text-[#171717]">
                        UI/UX Designer
                      </span>
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#171717]">
                      IRCTC RAIL — MOBILE UX REDESIGN
                    </h3>
                    <p className="text-sm font-mono text-[#777777] mt-1">
                      Self-Initiated UI/UX Concept Project
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-base sm:text-lg text-[#777777] leading-relaxed max-w-3xl">
                A conceptual redesign of the train-booking experience focused on reducing visual
                clutter, improving information hierarchy, and making train availability and booking
                details easier to understand.
              </p>

              <IrctcMockup />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#E5E5E5]">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#171717] mb-3">
                    Design Goals
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#777777]">
                    <li>• Simplified booking journey</li>
                    <li>• Better visual hierarchy</li>
                    <li>• Clear availability indicators</li>
                    <li>• Improved route and date presentation</li>
                    <li>• Transparent fare summary</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#171717] mb-3">
                    Design Process
                  </h4>
                  <p className="text-sm text-[#777777] leading-relaxed">
                    Conducted a friction audit of the core ticket-booking journey, restructured
                    information architecture across Search, Results, and Passenger screens, and
                    iterated from low-fidelity wireframes to high-fidelity mobile UI.
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#171717] mb-3">
                    Key UX Decisions
                  </h4>
                  <p className="text-sm text-[#777777] leading-relaxed">
                    Applied progressive disclosure for fare breakdowns, standardized color-coded
                    availability badges (AVL / RAC / WL), and positioned primary booking actions
                    within comfortable thumb reach.
                  </p>
                </div>
              </div>

              {/* Real Figma Link */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://www.figma.com/design/t7g0TzeFnt77ZKa06zy16q/IRCTC?node-id=0-1&p=f&t=uJkS3sG6FwyTfoP8-0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-wider bg-[#171717] text-[#F7F6F2] hover:bg-[#465BDB] transition-colors"
                >
                  <FigmaIcon className="w-3.5 h-3.5" />
                  Figma Design File
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * COMPONENT 4: About
 * ============================================================================
 */
const About = () => {
  const highlights = [
    'IIIT Vadodara',
    'Artificial Intelligence',
    'UI/UX Design',
    'Full-Stack Development',
    'Traditional Illustration',
  ];

  return (
    <section id="about" className="py-20 sm:py-28 lg:py-32 border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#465BDB] mb-3">
            02 / About
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#171717] mb-14 max-w-3xl">
            A little about the person behind the{' '}
            <span className="font-serif italic font-normal text-[#465BDB]">pixels</span>.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <dl className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
                <div className="py-5">
                  <dt className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] mb-1.5">
                    Education
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-[#171717]">
                    B.Tech in Artificial Intelligence
                  </dd>
                  <dd className="text-sm text-[#777777] mt-0.5">IIIT Vadodara (2025–2029)</dd>
                </div>

                <div className="py-5">
                  <dt className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] mb-1.5">
                    Focus Areas
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-[#171717]">
                    UI/UX Design, Product Design &amp; Full-Stack Development
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] mb-1.5">
                    Creative Practice
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-[#171717]">
                    Traditional Illustration &amp; Visual Composition
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg text-[#171717] leading-relaxed">
                I&apos;m Aryan, an Artificial Intelligence undergraduate at IIIT Vadodara. My
                interests go beyond programming. I enjoy drawing, exploring visual composition,
                understanding how people interact with technology, and creating useful digital
                experiences.
              </p>
              <p className="text-base sm:text-lg text-[#777777] leading-relaxed">
                My development background helps me understand implementation constraints, while my
                creative interests influence how I approach visual design and user experiences.
              </p>

              <div className="pt-6 border-t border-[#E5E5E5]">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] mb-3.5">
                  Core Intersections
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {highlights.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-mono px-3 py-1.5 border border-[#E5E5E5] bg-[#FFFFFF] text-[#171717]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * SUB-COMPONENT: Artwork Card with Graceful Studio Archival Fallback
 * Renders local /artworks/*.jpg if present; falls back cleanly if not yet added.
 * ============================================================================
 */
const ArtworkCard = ({ art, index, onSelect }) => {
  const [imgError, setImgError] = useState(!art.image);

  return (
    <button
      type="button"
      onClick={() => onSelect(art)}
      className="group text-left border border-[#262626] bg-[#1B1B1B] hover:border-[#465BDB] transition-colors p-4 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465BDB]"
    >
      <div className="relative aspect-[4/5] w-full bg-[#141414] border border-[#262626] mb-4 overflow-hidden">
        {!imgError && art.image ? (
          <img
            src={art.image}
            alt={`${art.title} — ${art.medium} by Aryan Pandit`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col justify-between p-5 border border-dashed border-[#333333]">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#777777]">
              <span>ARCHIVE / {String(index + 1).padStart(2, '0')}</span>
              <span>{art.category.toUpperCase()}</span>
            </div>

            <div className="my-auto text-center px-2">
              <Frame className="w-6 h-6 text-[#465BDB] mx-auto mb-3 opacity-80" />
              <p className="font-serif italic text-xl text-[#F7F6F2] mb-1.5">{art.title}</p>
              <p className="text-[11px] font-mono text-[#A3A3A3]">{art.medium}</p>
              <p className="text-xs text-[#777777] mt-2 leading-relaxed line-clamp-3">
                {art.description}
              </p>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-[#777777] pt-3 border-t border-[#262626]">
              <span>@aryan_art.z</span>
              <span className="text-[#465BDB] group-hover:underline">View Details →</span>
            </div>
          </div>
        )}
      </div>

      <div>
        <p className="text-[11px] font-mono uppercase tracking-wider text-[#465BDB] mb-1">
          {art.medium}
        </p>
        <h3 className="text-base font-medium text-[#F7F6F2] group-hover:text-[#FFFFFF]">
          {art.title}
        </h3>
      </div>
    </button>
  );
};

/**
 * ============================================================================
 * COMPONENT 5: CreativeGallery ("Beyond the Screen")
 * Selective dark section (#141414) showcasing Aryan's real artwork collection.
 * ============================================================================
 */
const CreativeGallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedPiece, setSelectedPiece] = useState(null);

  const categories = ['All', 'Portraits', 'Colored Pencil', 'Ballpoint Pen', 'Apparel Graphics'];

  const artworks = [
    {
      id: 'einstein',
      title: 'Albert Einstein',
      category: 'Portraits',
      medium: 'Graphite & Charcoal Portrait',
      image: '/artworks/einstein.jpg',
      description:
        'Hyper-realistic portrait study focusing on fine hair strands, spectacles, and tonal sweater texture.',
    },
    {
      id: 'bee',
      title: 'Honeybee Macro Study',
      category: 'Colored Pencil',
      medium: 'Colored Pencil Illustration',
      image: '/artworks/bee.jpg',
      description:
        'Macro realism study exploring translucent veined wings, fine fur texture, and grounded cast shadow.',
    },
    {
      id: 'shiva',
      title: 'Lord Shiva',
      category: 'Ballpoint Pen',
      medium: 'Black Ballpoint Pen Illustration',
      image: '/artworks/shiva.jpg',
      description:
        'High-contrast chiaroscuro shading executed entirely with black ballpoint pen.',
    },
    {
      id: 'luffy',
      title: 'Monkey D. Luffy',
      category: 'Ballpoint Pen',
      medium: 'Ballpoint Pen Sketch',
      image: '/artworks/luffy.jpg',
      description:
        'Expressive cross-hatched character portrait study rendered directly in a spiral sketchbook.',
    },
    {
      id: 'elder',
      title: 'Elder Portrait',
      category: 'Portraits',
      medium: 'Colored Pencil Realism',
      image: '/artworks/elder-portrait.jpg',
      description:
        'Observational realism study focused on lens refraction, layered skin tones, and beard texture.',
    },
    {
      id: 'pennywise',
      title: 'Pennywise',
      category: 'Colored Pencil',
      medium: 'Oil Pastel & Colored Pencil',
      image: '/artworks/pennywise.jpg',
      description:
        'Bold complementary color theory study contrasting cool cyan highlights against warm shadows.',
    },
    {
      id: 'spiderman',
      title: 'Iron Spider-Man (WIP)',
      category: 'Colored Pencil',
      medium: 'Colored Pencil & Pen',
      image: '/artworks/spiderman.jpg',
      description:
        'Work-in-progress studio shot highlighting metallic suit layering and crisp ink detailing.',
    },
    {
      id: 'argo-apparel',
      title: 'Argo Gaming Club Apparel',
      category: 'Apparel Graphics',
      medium: 'Graphic & Merch Design',
      image: null,
      description:
        'Custom t-shirt and merchandise graphics designed for Argo Gaming Club at IIIT Vadodara.',
    },
  ];

  const filtered =
    activeFilter === 'All'
      ? artworks
      : artworks.filter((item) => item.category === activeFilter);

  return (
    <section
      id="creative"
      className="bg-[#141414] text-[#F7F6F2] py-20 sm:py-28 lg:py-32 border-b border-[#262626]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-12 border-b border-[#262626]">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#465BDB] mb-3">
                03 / Creative Corner
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em]">
                Beyond the{' '}
                <span className="font-serif italic font-normal text-[#F7F6F2]/85">Screen</span>.
              </h2>
              <p className="text-sm sm:text-base text-[#A3A3A3] max-w-xl leading-relaxed mt-4">
                Traditional illustration sharpens my eye for proportion, light, contrast, and visual
                storytelling—skills that directly inform my approach to digital interfaces.
              </p>
            </div>

            <a
              href="https://www.instagram.com/aryan_art.z/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 border border-[#F7F6F2]/30 text-[#F7F6F2] hover:bg-[#465BDB] hover:border-[#465BDB] transition-colors text-xs font-mono uppercase tracking-wider shrink-0 self-start lg:self-end"
            >
              <InstagramIcon className="w-4 h-4" />
              Follow @aryan_art.z on Instagram
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-2 text-xs font-mono transition-colors border ${
                  activeFilter === cat
                    ? 'border-[#F7F6F2] bg-[#F7F6F2] text-[#141414]'
                    : 'border-[#262626] text-[#A3A3A3] hover:border-[#777777] hover:text-[#F7F6F2]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Editorial Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((art, index) => (
              <ArtworkCard key={art.id} art={art} index={index} onSelect={setSelectedPiece} />
            ))}
          </div>
        </Reveal>
      </div>

      {/* Editorial Lightbox Modal */}
      {selectedPiece && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="artwork-modal-title"
          className="fixed inset-0 z-50 bg-[#000000]/85 flex items-center justify-center p-4"
          onClick={() => setSelectedPiece(null)}
        >
          <div
            className="bg-[#141414] border border-[#262626] max-w-lg w-full p-6 sm:p-8 text-[#F7F6F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#262626]">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#465BDB]">
                  {selectedPiece.medium}
                </p>
                <h3 id="artwork-modal-title" className="text-xl font-semibold mt-1">
                  {selectedPiece.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPiece(null)}
                aria-label="Close artwork details"
                className="p-1.5 text-[#A3A3A3] hover:text-[#F7F6F2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#A3A3A3] leading-relaxed mb-6">
              {selectedPiece.description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#262626]">
              <span className="text-xs font-mono text-[#777777]">@aryan_art.z</span>
              <a
                href="https://www.instagram.com/aryan_art.z/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#465BDB] text-[#FFFFFF] text-xs font-mono uppercase tracking-wider hover:bg-[#3A4DC4] transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                View More on Instagram
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/**
 * ============================================================================
 * COMPONENT 6: Skills
 * Clean 3-column typographic index (no progress bars or percentages).
 * ============================================================================
 */
const Skills = () => {
  const skillGroups = [
    {
      index: '01',
      title: 'Design',
      items: [
        'UI/UX Design Fundamentals',
        'Wireframing',
        'User Flows',
        'Typography',
        'Color Theory',
        'Visual Hierarchy',
        'Responsive Design',
        'Figma',
      ],
    },
    {
      index: '02',
      title: 'Development',
      items: [
        'React.js',
        'JavaScript',
        'HTML',
        'CSS',
        'Python',
        'Django REST Framework',
        'PostgreSQL',
        'Git and GitHub',
      ],
    },
    {
      index: '03',
      title: 'Creative',
      items: ['Illustration', 'Visual Composition', 'Layout Design', 'Apparel Graphics'],
    },
  ];

  return (
    <section id="skills" className="py-20 sm:py-28 lg:py-32 border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="pb-10 mb-14 border-b border-[#E5E5E5]">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#465BDB] mb-3">
              04 / Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#171717]">
              Skills &amp; Disciplines
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {skillGroups.map((group) => (
              <div key={group.title} className="space-y-6">
                <div className="flex items-baseline justify-between pb-3 border-b border-[#171717]">
                  <h3 className="text-lg font-semibold uppercase tracking-[0.06em] text-[#171717]">
                    {group.title}
                  </h3>
                  <span className="text-xs font-mono text-[#777777]">{group.index}</span>
                </div>

                <ul className="divide-y divide-[#E5E5E5]">
                  {group.items.map((skill) => (
                    <li key={skill} className="py-3 text-sm sm:text-base text-[#171717]">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * COMPONENT 7: Contact
 * ============================================================================
 */
const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = 'aryanpandit5267@gmail.com';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#465BDB] mb-3">
                05 / Contact
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#171717] mb-6">
                Have an idea? Let&apos;s make it{' '}
                <span className="font-serif italic font-normal text-[#465BDB]">happen</span>.
              </h2>
              <p className="text-base sm:text-lg text-[#777777] leading-relaxed max-w-xl mb-8">
                I&apos;m interested in collaborating, learning from experienced designers, and
                contributing to meaningful digital products.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#171717] text-[#F7F6F2] text-sm font-medium hover:bg-[#465BDB] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Send an Email
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#E5E5E5] bg-[#FFFFFF] text-[#171717] text-sm font-mono hover:border-[#171717] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#465BDB]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border-y border-[#E5E5E5] divide-y divide-[#E5E5E5]">
                <a
                  href={`mailto:${email}`}
                  className="py-5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#777777]" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#777777]">
                        Email
                      </p>
                      <p className="text-sm sm:text-base font-medium text-[#171717] group-hover:text-[#465BDB] transition-colors mt-0.5">
                        {email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#465BDB]" />
                </a>

                <a
                  href="https://github.com/aryan-pandit1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="w-4 h-4 text-[#777777]" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#777777]">
                        GitHub
                      </p>
                      <p className="text-sm sm:text-base font-medium text-[#171717] group-hover:text-[#465BDB] transition-colors mt-0.5">
                        github.com/aryan-pandit1
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#465BDB]" />
                </a>

                <a
                  href="https://www.instagram.com/aryan_art.z/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <InstagramIcon className="w-4 h-4 text-[#777777]" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#777777]">
                        Instagram (Art)
                      </p>
                      <p className="text-sm sm:text-base font-medium text-[#171717] group-hover:text-[#465BDB] transition-colors mt-0.5">
                        @aryan_art.z
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#465BDB]" />
                </a>

                <div className="py-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="w-4 h-4 text-[#777777]" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#777777]">
                        LinkedIn
                      </p>
                      <p className="text-sm font-mono text-[#777777] mt-0.5">
                        [ADD LINK] — Placeholder
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * COMPONENT 8: Footer
 * ============================================================================
 */
const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E5E5E5] py-8 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#777777]">
        <p className="uppercase tracking-[0.12em] text-[#171717]">
          ARYAN PANDIT — B.Tech AI, IIIT Vadodara
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-[#171717] hover:text-[#465BDB] transition-colors uppercase tracking-[0.12em]"
        >
          Back to Top
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};

/**
 * ============================================================================
 * MAIN APPLICATION ENTRY
 * ============================================================================
 */
export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#171717] antialiased selection:bg-[#465BDB] selection:text-[#FFFFFF]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        html {
          scroll-behavior: smooth;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .font-serif {
          font-family: 'Instrument Serif', Georgia, serif;
        }
        .font-mono {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
        }
      `}</style>

      <Navbar />
      <main>
        <Hero />
        <WorkSection />
        <About />
        <CreativeGallery />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}