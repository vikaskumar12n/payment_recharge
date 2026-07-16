import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, ChevronRight, LogIn } from "lucide-react";
import React from 'react'
import { Link } from "react-router-dom";

/**
 * Logistics Mitra — Transparent Overlay Header
 * Sits directly on top of the dark hero section (position: fixed, transparent).
 * Once the user scrolls past the hero, it becomes a solid white bar for readability
 * over lighter page content below.
 */

const NAV_LINKS = [
    { label: "Features", href: "#" },
    { label: "Why Us", href: "#" },
    { label: "Compliance", href: "#" },
    { label: "Contact", href: "#" },
];

export default function LogisticsHeader() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const solid = scrolled || menuOpen;

    return (
        <>
            <style>{`
        @keyframes lm-fade-down {
          from { opacity: 0; transform: translateY(-14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes lm-chat-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.45); }
          50%      { box-shadow: 0 0 0 8px rgba(34,197,94,0); }
        }
        @keyframes lm-slide-in {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes lm-logo-ring {
          0%, 100% { box-shadow: 0 0 0 0 rgba(247,148,29,0.4); }
          50%      { box-shadow: 0 0 0 6px rgba(247,148,29,0); }
        }
        .lm-animate-item {
          opacity: 0;
          animation: lm-fade-down 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .lm-chat-btn { animation: lm-chat-pulse 2.6s ease-out infinite; }
        .lm-mobile-item {
          opacity: 0;
          animation: lm-slide-in 0.35s ease-out forwards;
        }
        .lm-logo-wrap { animation: lm-logo-ring 3.2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .lm-animate-item, .lm-chat-btn, .lm-mobile-item, .lm-logo-wrap {
            animation: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>

            <header
                className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${solid
                    ? "border-b border-slate-200 bg-white/90 shadow-[0_4px_20px_-6px_rgba(27,42,91,0.15)] backdrop-blur-md"
                    : "border-b border-white/10 to-transparent"
                    }`}
            >
                <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
                    {/* Logo - Left */}
                    <a
                        href="#home"
                        className="lm-animate-item group flex shrink-0 items-center gap-3"
                        style={{ animationDelay: "0.05s" }}
                    >
                        <span
                            className={`lm-logo-wrap flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ease-out group-hover:-rotate-3 group-hover:scale-105 sm:h-12 sm:w-12 ${solid ? "bg-white ring-1 ring-slate-200" : "bg-white/95 ring-1 ring-white/40"
                                }`}
                        >
                            <img
                                src="/logo.png"
                                alt="Logistics Mitra"
                                className="h-20 w-20 object-contain sm:h-20 sm:w-20"
                            />
                        </span>
                    </a>

                    {/* Desktop nav - Centered */}
                    <nav className="hidden lg:flex items-center justify-center gap-9 flex-1">
                        {NAV_LINKS.map((link, i) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className={`lm-animate-item group relative text-[15px] font-semibold transition-colors duration-200 ${solid
                                    ? "text-[#1B2A5B]/80 hover:text-[#1B2A5B]"
                                    : "text-black hover:text-white"
                                    }`}
                                style={{ animationDelay: `${0.1 + i * 0.06}s` }}
                            >
                                {link.label}
                                <span
                                    className={`absolute -bottom-1.5 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r transition-all duration-300 ease-out group-hover:w-full ${solid ? "from-[#F7941D] to-[#1B2A5B]" : "from-[#F7941D] to-amber-300"
                                        }`}
                                />
                            </a>
                        ))}
                    </nav>

                    {/* Desktop actions - Right side fixed */}
                    <div className="hidden items-center gap-3 lg:flex">
                        <button
                            className={`lm-animate-item group relative overflow-hidden rounded-xl border-2 px-5 py-2.5 text-[15px] font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 ${solid
                                ? "border-[#1B2A5B] text-[#1B2A5B]"
                                : "border-black text-black backdrop-blur-sm"
                                }`}
                            style={{ animationDelay: "0.32s" }}
                        >
                            <span className="relative z-10">Request Free Demo</span>
                            <span
                                className={`absolute inset-0 -z-0 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${solid ? "bg-[#1B2A5B]/[0.06]" : "bg-white/10"
                                    }`}
                            />
                        </button>

                        <button
                            className={`lm-animate-item group flex items-center gap-2 rounded-xl px-4 py-2.5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${solid
                                ? "text-[#1B2A5B] hover:bg-[#1B2A5B]/5"
                                : "text-black hover:bg-white/10"
                                }`}
                            style={{ animationDelay: "0.36s" }}
                        >
                            <LogIn className="h-[18px] w-[18px]" />
                            <Link to="/login">Login</Link>
                        </button>
                    </div>

                    {/* Mobile toggle */}
                    <button
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        onClick={() => setMenuOpen((v) => !v)}
                        className={`lm-animate-item relative flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden ${solid ? "text-[#1B2A5B] hover:bg-[#1B2A5B]/5" : "text-white hover:bg-white/10"
                            }`}
                    >
                        <Menu
                            className={`absolute h-6 w-6 transition-all duration-300 ${menuOpen ? "rotate-90 opacity-0 scale-75" : "rotate-0 opacity-100 scale-100"
                                }`}
                        />
                        <X
                            className={`absolute h-6 w-6 transition-all duration-300 ${menuOpen ? "rotate-0 opacity-100 scale-100" : "-rotate-90 opacity-0 scale-75"
                                }`}
                        />
                    </button>
                </div>

                {/* Mobile menu */}
                <div
                    className={`grid overflow-hidden border-t border-slate-100 bg-white transition-[grid-template-rows] duration-300 ease-out lg:hidden ${menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                >
                    <div className="min-h-0">
                        <nav className="flex flex-col gap-1 px-5 py-4">
                            {NAV_LINKS.map((link, i) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className={`lm-mobile-item flex items-center justify-between rounded-lg px-3 py-3 text-[15px] font-semibold text-[#1B2A5B] transition-colors hover:bg-orange-50 ${menuOpen ? "" : "!opacity-0"
                                        }`}
                                    style={{ animationDelay: menuOpen ? `${0.08 * i}s` : "0s" }}
                                >
                                    {link.label}
                                    <ChevronRight className="h-4 w-4 text-[#1B2A5B]/40" />
                                </a>
                            ))}
                            <div className="mt-2 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
                                <button className="rounded-xl border-2 border-[#1B2A5B] px-5 py-2.5 text-[15px] font-bold text-[#1B2A5B] transition-colors hover:bg-[#1B2A5B]/5">
                                    Request Free Demo
                                </button>
                                <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 px-5 py-2.5 text-[15px] font-bold text-white shadow-md shadow-emerald-500/20">
                                    <MessageCircle className="h-[18px] w-[18px]" />
                                    Chat With Us
                                </button>
                            </div>
                        </nav>
                    </div>
                </div>
            </header>
        </>
    );
}