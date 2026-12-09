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
  BookOpen,
  TrendingUp,
  CheckCircle2,
  Train,
  Users,
  Mail,
  Info,
  Frame,
} from 'lucide-react';

const Github = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/**
 * ============================================================================
 * REUSABLE UTILITY: Lightweight IntersectionObserver Scroll Reveal
 * Respects prefers-reduced-motion for accessibility.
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
 * Minimal sticky navigation bar with mobile drawer and smooth scrolling.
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
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="text-sm sm:text-base font-semibold tracking-[0.14em] uppercase text-[#171717] hover:text-[#465BDB] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465BDB] rounded-sm"
        >
          ARYAN PANDIT<span className="text-[#465BDB]">.</span>
        </a>

        {/* Desktop Links */}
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
            Get in Touch
          </a>
        </div>

        {/* Mobile Menu Toggle */}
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
            Get in Touch
          </a>
        </div>
      )}
    </header>
  );
};

/**
 * ============================================================================
 * COMPONENT 2: Hero
 * Editorial 12-column hero with interactive Swiss-grid Design Canvas Specimen.
 * ============================================================================
 */
const Hero = () => {
  const [canvasMode, setCanvasMode] = useState('editorial'); // 'editorial' | 'wireframe'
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
          {/* Left 7 Columns: Editorial Typography & CTAs */}
          <div className="lg:col-span-7">
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#E5E5E5] bg-[#FFFFFF]/70 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#465BDB] opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#465BDB]"></span>
              </span>
              <span className="text-xs font-mono tracking-wide text-[#171717]">
                Open to UI/UX Design Internship Opportunities
              </span>
            </div>

            {/* Small Mono Intro */}
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-[#777777] mb-4">
              HELLO, I&apos;M ARYAN PANDIT.
            </p>

            {/* Main Display Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[#171717] mb-7">
              Designing digital experiences where{' '}
              <span className="font-serif italic font-normal text-[#465BDB] tracking-[-0.01em]">
                creativity
              </span>{' '}
              meets technology.
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-[#777777] leading-relaxed max-w-2xl mb-10">
              I&apos;m an Artificial Intelligence undergraduate at IIIT Vadodara, exploring the
              intersection of UI/UX design, visual creativity, and full-stack development. I enjoy
              transforming complex ideas into intuitive and meaningful digital experiences.
            </p>

            {/* Primary & Secondary CTAs */}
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

          {/* Right 5 Columns: Interactive Swiss-Grid Editorial Design Specimen */}
          <div className="lg:col-span-5">
            <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-4 sm:p-5">
              {/* Top Inspector Toolbar */}
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E5E5E5]">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#777777]">
                    Canvas / 01
                  </span>
                </div>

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

              {/* Interactive Drafting Stage */}
              <div
                onMouseMove={handleCanvasMove}
                className="relative h-72 sm:h-80 border border-[#E5E5E5] bg-[#F7F6F2] overflow-hidden select-none p-5 flex flex-col justify-between"
              >
                {/* Optional Swiss Drafting Grid */}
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

                {/* Top Scale Ruler */}
                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#777777]">
                  <span>CRAFT + SYSTEMS</span>
                  <span>
                    X:{String(hoveredCoord.x).padStart(2, '0')} Y:
                    {String(hoveredCoord.y).padStart(2, '0')}
                  </span>
                </div>

                {/* Central Specimen Composition */}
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
                      {/* Wireframe Spec Representation */}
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

                {/* Bottom Spec Metadata */}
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
 * SUB-COMPONENT: Interactive SEMTREK Mockup (Desktop + Mobile Companion)
 * Demonstrates Light/Dark mode and clickable academic tabs.
 * ============================================================================
 */
const SemtrekMockup = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'attendance', label: 'Attendance', icon: CheckCircle2 },
    { id: 'cgpa', label: 'CGPA Predictor', icon: TrendingUp },
    { id: 'timetable', label: 'Timetable', icon: Calendar },
  ];

  const surface = darkMode ? 'bg-[#141416] text-[#F5F5F5]' : 'bg-[#FFFFFF] text-[#171717]';
  const subSurface = darkMode ? 'bg-[#1E1E22] border-[#2E2E34]' : 'bg-[#F7F6F2] border-[#E5E5E5]';
  const muted = darkMode ? 'text-[#A0A0A8]' : 'text-[#777777]';
  const borderCol = darkMode ? 'border-[#2E2E34]' : 'border-[#E5E5E5]';

  return (
    <div className="space-y-4">
      {/* Interactive Preview Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#FFFFFF] border border-[#E5E5E5]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#777777]">
          <Info className="w-3.5 h-3.5 text-[#465BDB]" />
          <span>Interactive Interface Preview — Click tabs &amp; toggle theme</span>
        </div>

        <button
          type="button"
          onClick={() => setDarkMode((d) => !d)}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono border border-[#E5E5E5] hover:border-[#171717] text-[#171717] bg-[#F7F6F2] transition-colors"
        >
          {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          {darkMode ? 'Switch to Light Mode' : 'Preview Dark Mode'}
        </button>
      </div>

      {/* Desktop + Mobile Mockup Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Dashboard Frame (9 Cols) */}
        <div
          className={`lg:col-span-9 border ${borderCol} ${surface} transition-colors duration-300 overflow-hidden`}
        >
          {/* Browser Chrome */}
          <div className={`px-4 py-2.5 border-b ${borderCol} flex items-center justify-between`}>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5E5E5]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5E5E5]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5E5E5]" />
            </div>
            <span className={`text-[11px] font-mono ${muted}`}>semtrek.app / dashboard</span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#465BDB]">
              Desktop UI
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[340px]">
            {/* Sidebar Nav */}
            <div className={`sm:col-span-3 border-b sm:border-b-0 sm:border-r ${borderCol} p-3`}>
              <div className="px-2.5 py-2 mb-2">
                <p className="text-xs font-semibold tracking-wider uppercase">SEMTREK</p>
                <p className={`text-[10px] font-mono ${muted}`}>Academic Workspace</p>
              </div>
              <div className="flex sm:flex-col gap-1 overflow-x-auto">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-2.5 py-2 text-xs text-left whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#465BDB] text-[#FFFFFF] font-medium'
                          : `${muted} hover:text-[#465BDB]`
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Content Area */}
            <div className="sm:col-span-9 p-5">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-[11px] font-mono uppercase ${muted}`}>Semester Overview</p>
                      <h4 className="text-base font-semibold mt-0.5">Academic Dashboard</h4>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 border border-[#465BDB]/40 text-[#465BDB]">
                      Illustrative Data
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className={`p-3 border ${subSurface}`}>
                      <p className={`text-[10px] font-mono uppercase ${muted}`}>Attendance</p>
                      <p className="text-lg font-semibold mt-1">84.5%</p>
                      <p className="text-[10px] text-[#465BDB] mt-0.5">Above 75% target</p>
                    </div>
                    <div className={`p-3 border ${subSurface}`}>
                      <p className={`text-[10px] font-mono uppercase ${muted}`}>Current SPI</p>
                      <p className="text-lg font-semibold mt-1">8.72</p>
                      <p className={`text-[10px] ${muted} mt-0.5`}>5 Core Courses</p>
                    </div>
                    <div className={`p-3 border ${subSurface}`}>
                      <p className={`text-[10px] font-mono uppercase ${muted}`}>Upcoming</p>
                      <p className="text-lg font-semibold mt-1">3 Tasks</p>
                      <p className={`text-[10px] ${muted} mt-0.5`}>Due this week</p>
                    </div>
                  </div>

                  <div className={`p-3.5 border ${subSurface}`}>
                    <p className={`text-[11px] font-mono uppercase ${muted} mb-2.5`}>
                      Today&apos;s Schedule
                    </p>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span>Data Structures &amp; Algorithms</span>
                        <span className={`font-mono text-[11px] ${muted}`}>09:00 – 10:00</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Linear Algebra for AI</span>
                        <span className={`font-mono text-[11px] ${muted}`}>11:00 – 12:00</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'attendance' && (
                <div className="space-y-3.5">
                  <div>
                    <p className={`text-[11px] font-mono uppercase ${muted}`}>Attendance Tracker</p>
                    <h4 className="text-base font-semibold mt-0.5">Course-wise Status</h4>
                  </div>
                  {[
                    { code: 'CS201', name: 'Data Structures', pct: '88%', status: 'Safe (+3 classes)' },
                    { code: 'AI204', name: 'Probability & Statistics', pct: '76%', status: 'Borderline (Attend next)' },
                    { code: 'CS208', name: 'Database Systems', pct: '92%', status: 'Safe (+5 classes)' },
                  ].map((course) => (
                    <div
                      key={course.code}
                      className={`p-3 border ${subSurface} flex items-center justify-between gap-4`}
                    >
                      <div>
                        <p className="text-xs font-medium">
                          <span className="font-mono text-[#465BDB] mr-2">{course.code}</span>
                          {course.name}
                        </p>
                        <p className={`text-[11px] ${muted} mt-0.5`}>{course.status}</p>
                      </div>
                      <span className="text-sm font-mono font-semibold">{course.pct}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'cgpa' && (
                <div className="space-y-4">
                  <div>
                    <p className={`text-[11px] font-mono uppercase ${muted}`}>CGPA Predictor</p>
                    <h4 className="text-base font-semibold mt-0.5">Target Grade Simulation</h4>
                  </div>
                  <div className={`p-4 border ${subSurface} space-y-3`}>
                    <div className="flex items-center justify-between text-xs">
                      <span className={muted}>Current CGPA</span>
                      <span className="font-mono font-semibold">8.60</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className={muted}>Expected Semester SPI</span>
                      <span className="font-mono font-semibold text-[#465BDB]">9.00</span>
                    </div>
                    <div className={`pt-3 border-t ${borderCol} flex items-center justify-between`}>
                      <span className="text-xs font-medium">Projected Cumulative CGPA</span>
                      <span className="text-lg font-mono font-semibold text-[#465BDB]">8.74</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'timetable' && (
                <div className="space-y-3">
                  <div>
                    <p className={`text-[11px] font-mono uppercase ${muted}`}>Weekly Timetable</p>
                    <h4 className="text-base font-semibold mt-0.5">Wednesday Schedule</h4>
                  </div>
                  {[
                    { time: '09:00', title: 'Data Structures Lab', room: 'Lab 02' },
                    { time: '11:00', title: 'Linear Algebra', room: 'LH-104' },
                    { time: '14:30', title: 'Database Management Systems', room: 'LH-201' },
                  ].map((slot) => (
                    <div
                      key={slot.time}
                      className={`p-3 border ${subSurface} flex items-center justify-between text-xs`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[#465BDB]">{slot.time}</span>
                        <span className="font-medium">{slot.title}</span>
                      </div>
                      <span className={`font-mono text-[11px] ${muted}`}>{slot.room}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Companion Mobile Responsive Frame (3 Cols) */}
        <div
          className={`lg:col-span-3 border ${borderCol} ${surface} transition-colors duration-300 p-3.5 max-w-[260px] mx-auto w-full`}
        >
          <div className={`flex items-center justify-between pb-2.5 mb-3 border-b ${borderCol}`}>
            <span className="text-[10px] font-mono uppercase tracking-wider">SEMTREK</span>
            <span className="text-[10px] font-mono text-[#465BDB]">Mobile UI</span>
          </div>

          <div className="space-y-2.5">
            <div className={`p-2.5 border ${subSurface}`}>
              <p className={`text-[10px] font-mono ${muted}`}>ATTENDANCE</p>
              <p className="text-base font-semibold mt-0.5">84.5%</p>
            </div>
            <div className={`p-2.5 border ${subSurface}`}>
              <p className={`text-[10px] font-mono ${muted}`}>NEXT CLASS</p>
              <p className="text-xs font-medium mt-0.5">Linear Algebra</p>
              <p className={`text-[10px] font-mono ${muted}`}>11:00 AM • LH-104</p>
            </div>
            <div className={`p-2.5 border ${subSurface}`}>
              <p className={`text-[10px] font-mono ${muted}`}>CGPA TARGET</p>
              <p className="text-xs font-medium mt-0.5 text-[#465BDB]">8.74 Projected</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * SUB-COMPONENT: Interactive IRCTC Mobile UX Redesign Mockup
 * 3 clean mobile frames + Original vs. Redesigned honest placeholder tab.
 * ============================================================================
 */
const IrctcMockup = () => {
  const [viewMode, setViewMode] = useState('redesigned'); // 'redesigned' | 'comparison'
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
      {/* View Switcher Bar */}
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
        <span className="text-[11px] font-mono text-[#777777]">
          Interactive Concept Screens
        </span>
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

              {/* Interactive Station Swap */}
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

              {/* Date & Class Chips */}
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
                    no: '12957',
                    time: '17:40 → 07:30',
                    status: 'AVL 24',
                    statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
                    fare: '₹1,840',
                  },
                  {
                    name: 'Ashram Express',
                    no: '12915',
                    time: '19:20 → 10:05',
                    status: 'RAC 06',
                    statusColor: 'text-amber-700 bg-amber-50 border-amber-200',
                    fare: '₹1,295',
                  },
                  {
                    name: 'Swarna Jayanti',
                    no: '12957',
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

              {/* Transparent Fare Summary */}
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
        /* Honest Original vs. Redesigned Comparison Frame */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-dashed border-[#777777]/50 bg-[#FFFFFF] p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
            <Frame className="w-7 h-7 text-[#777777] mb-3" />
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] mb-2">
              Original IRCTC Screenshot
            </p>
            <p className="text-sm text-[#777777] max-w-xs">
              Placeholder frame reserved for the original IRCTC mobile app screenshot to enable an
              accurate side-by-side UX comparison.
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
 * COMPONENT 3: ProjectCard / Selected Work Section
 * ============================================================================
 */
const WorkSection = () => {
  return (
    <section id="work" className="py-20 sm:py-28 lg:py-32 border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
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
              {/* Project Header */}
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

              {/* Interactive Desktop + Mobile Preview */}
              <SemtrekMockup />

              {/* 3-Column Editorial Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#E5E5E5]">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#171717] mb-3">
                    Overview &amp; Key Features
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#777777]">
                    <li>• Attendance management</li>
                    <li>• Academic performance tracking</li>
                    <li>• CGPA prediction tools</li>
                    <li>• Timetable and calendar</li>
                    <li>• Student productivity workflows</li>
                    <li>• Cohesive Dark Mode support</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#171717] mb-3">
                    Key Design Decisions
                  </h4>
                  <p className="text-sm text-[#777777] leading-relaxed">
                    Structured dense academic metrics into scannable cards with clear typographic
                    hierarchy, minimized friction in daily attendance checks, and established
                    consistent light and dark surface tokens for late-night study sessions.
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

              {/* Action Links (Placeholders) */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {['Figma Design File', 'Interactive Prototype', 'Live Project'].map((label) => (
                  <a
                    key={label}
                    href="#work"
                    onClick={(e) => e.preventDefault()}
                    title="Placeholder link — URL to be added"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider border border-[#171717] text-[#171717] hover:bg-[#465BDB] hover:border-[#465BDB] hover:text-[#FFFFFF] transition-colors"
                  >
                    {label}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
                <span className="text-[11px] font-mono text-[#777777] ml-1">
                  (Placeholder links — URLs to be added)
                </span>
              </div>
            </article>
          </Reveal>

          {/* Divider */}
          <div className="border-t border-[#E5E5E5]" />

          {/* ================= PROJECT 02: IRCTC RAIL REDESIGN ================= */}
          <Reveal>
            <article className="space-y-10">
              {/* Project Header */}
              <div className="space-y-4">
                {/* Explicit Concept Disclaimer Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#465BDB]/40 bg-[#465BDB]/5 text-[#465BDB] text-[11px] font-mono uppercase tracking-[0.12em]">
                  <Info className="w-3.5 h-3.5" />
                  Self-Initiated Concept Redesign — Not Affiliated with IRCTC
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

              {/* Interactive Mobile Screens + Comparison Tab */}
              <IrctcMockup />

              {/* 3-Column Editorial Breakdown */}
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

              {/* Action Links (Placeholders) */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {['Figma Design File', 'Interactive Prototype'].map((label) => (
                  <a
                    key={label}
                    href="#work"
                    onClick={(e) => e.preventDefault()}
                    title="Placeholder link — URL to be added"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider border border-[#171717] text-[#171717] hover:bg-[#465BDB] hover:border-[#465BDB] hover:text-[#FFFFFF] transition-colors"
                  >
                    {label}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
                <span className="text-[11px] font-mono text-[#777777] ml-1">
                  (Placeholder links — URLs to be added)
                </span>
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
 * Two-column editorial layout with structured metadata table.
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
            {/* Left Column: Structured Metadata Table */}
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

            {/* Right Column: Editorial Prose */}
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

              {/* Typographic Focus Highlights */}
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
 * COMPONENT 5: CreativeGallery ("Beyond the Screen")
 * Selective Dark Section (#171717) with replaceable artwork placeholders.
 * ============================================================================
 */
const CreativeGallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedPiece, setSelectedPiece] = useState(null);

  const categories = ['All', 'Pencil Portraits', 'Charcoal', 'Pen Drawings', 'Apparel Graphics'];

  const artworks = [
    {
      id: 'art-01',
      title: 'Pencil Portrait Study I',
      category: 'Pencil Portraits',
      medium: 'Graphite on Paper',
      aspect: '4 : 5',
      context: 'Observational portrait study focusing on proportion, tonal gradation, and light.',
    },
    {
      id: 'art-02',
      title: 'Charcoal Figure & Contrast Study',
      category: 'Charcoal',
      medium: 'Charcoal on Textured Paper',
      aspect: '4 : 5',
      context: 'Exploring dramatic shadow shapes, high-contrast value ranges, and expressive texture.',
    },
    {
      id: 'art-03',
      title: 'Ink & Ballpoint Sketch',
      category: 'Pen Drawings',
      medium: 'Ballpoint & Ink on Paper',
      aspect: '4 : 5',
      context: 'Direct-to-ink line work emphasizing hatching, contour control, and visual rhythm.',
    },
    {
      id: 'art-04',
      title: 'Argo Gaming Club — Apparel Graphic',
      category: 'Apparel Graphics',
      medium: 'Vector & Print Layout',
      aspect: '4 : 5',
      context: 'Custom club t-shirt and merchandise graphic designed for Argo Gaming Club at IIIT Vadodara.',
    },
    {
      id: 'art-05',
      title: 'Pencil Portrait Study II',
      category: 'Pencil Portraits',
      medium: 'Graphite on Paper',
      aspect: '4 : 5',
      context: 'Detailed facial structure and shading practice on archival sketch paper.',
    },
    {
      id: 'art-06',
      title: 'Argo Gaming Club — Merch Concept',
      category: 'Apparel Graphics',
      medium: 'Apparel Graphic Design',
      aspect: '4 : 5',
      context: 'Typography-driven streetwear graphic exploration for Argo Gaming Club, IIIT Vadodara.',
    },
  ];

  const filtered =
    activeFilter === 'All'
      ? artworks
      : artworks.filter((item) => item.category === activeFilter);

  return (
    <section
      id="creative"
      className="bg-[#171717] text-[#F7F6F2] py-20 sm:py-28 lg:py-32 border-b border-[#2A2A2A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-12 border-b border-[#2A2A2A]">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#465BDB] mb-3">
                03 / Creative Corner
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em]">
                Beyond the{' '}
                <span className="font-serif italic font-normal text-[#F7F6F2]/85">Screen</span>.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#A3A3A3] max-w-md leading-relaxed">
              Traditional illustration sharpens my eye for proportion, light, contrast, and visual
              storytelling—skills that directly inform my approach to digital interfaces.
            </p>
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
                    ? 'border-[#F7F6F2] bg-[#F7F6F2] text-[#171717]'
                    : 'border-[#2A2A2A] text-[#A3A3A3] hover:border-[#777777] hover:text-[#F7F6F2]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Editorial Gallery Grid — Replaceable Artwork Placeholders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((art, index) => (
              <button
                key={art.id}
                type="button"
                onClick={() => setSelectedPiece(art)}
                className="group text-left border border-[#2A2A2A] bg-[#1D1D1D] hover:border-[#465BDB] transition-colors p-4 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465BDB]"
              >
                {/* Architectural Drafting Placeholder Frame */}
                <div className="relative aspect-[4/5] w-full border border-dashed border-[#3A3A3A] bg-[#171717] mb-4 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                  <span className="absolute top-3 left-3 text-[10px] font-mono text-[#777777]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute top-3 right-3 text-[10px] font-mono text-[#777777]">
                    {art.aspect}
                  </span>

                  <Frame className="w-6 h-6 text-[#777777] group-hover:text-[#465BDB] transition-colors mb-3" />
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#A3A3A3]">
                    Replace with Artwork Image
                  </p>
                  <p className="text-[11px] text-[#777777] mt-1">{art.medium}</p>
                </div>

                {/* Metadata Footer */}
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#465BDB] mb-1">
                    {art.category}
                  </p>
                  <h3 className="text-base font-medium text-[#F7F6F2] group-hover:text-[#FFFFFF]">
                    {art.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Artwork Detail Modal */}
      {selectedPiece && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="artwork-modal-title"
          className="fixed inset-0 z-50 bg-[#000000]/80 flex items-center justify-center p-4"
          onClick={() => setSelectedPiece(null)}
        >
          <div
            className="bg-[#171717] border border-[#2A2A2A] max-w-lg w-full p-6 sm:p-8 text-[#F7F6F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#2A2A2A]">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#465BDB]">
                  {selectedPiece.category}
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

            <div className="aspect-[16/10] border border-dashed border-[#3A3A3A] bg-[#1D1D1D] flex flex-col items-center justify-center p-6 text-center mb-5">
              <Frame className="w-7 h-7 text-[#777777] mb-2" />
              <p className="text-xs font-mono uppercase tracking-wider text-[#A3A3A3]">
                Artwork Image Placeholder
              </p>
              <p className="text-xs text-[#777777] mt-1">
                Insert high-resolution scan or photograph of this piece here.
              </p>
            </div>

            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[11px] font-mono uppercase text-[#777777]">Medium</dt>
                <dd className="text-[#F7F6F2] mt-0.5">{selectedPiece.medium}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-mono uppercase text-[#777777]">Context</dt>
                <dd className="text-[#A3A3A3] mt-0.5 leading-relaxed">{selectedPiece.context}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </section>
  );
};

/**
 * ============================================================================
 * COMPONENT 6: Skills
 * Clean 3-column typographic index. No progress bars or percentages.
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
 * Functional mailto, one-click email copy, GitHub, and LinkedIn placeholder.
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

            {/* Direct Contact Channels */}
            <div className="lg:col-span-5">
              <div className="border-y border-[#E5E5E5] divide-y divide-[#E5E5E5]">
                <a
                  href={`mailto:${email}`}
                  className="py-5 flex items-center justify-between group"
                >
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#777777]">
                      Email
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#171717] group-hover:text-[#465BDB] transition-colors mt-0.5">
                      {email}
                    </p>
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
                    <Github className="w-4 h-4 text-[#777777]" />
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

                <div className="py-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-[#777777]" />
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
 * Minimal editorial footer with smooth Back to Top action.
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
      {/* Load Editorial Typography Pairings */}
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
