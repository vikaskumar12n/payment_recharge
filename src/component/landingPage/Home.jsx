import React, { useState, useMemo } from "react";
import {
    Signal,
    Smartphone,
    ShieldCheck,
    Zap,
    Gift,
    Headphones,
    Star,
    ArrowRight,
    Check,
    Wifi,
    Menu,
    X,
} from "lucide-react";
import { Link } from "react-router-dom";
/* ------------------------------------------------------------------ */
/*  Design tokens (plain CSS, since custom hex values aren't part of  */
/*  the core Tailwind palette available in this environment)          */
/* ------------------------------------------------------------------ */
const Tokens = () => (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');

    :root{
      --ink:#0B1220;
      --ink-soft:#141d33;
      --base:#FFF9F2;
      --primary:#f4901c;
      --primary-soft:#ffb74d;
      --signal:#ffeb3b;
      --muted:#6B7280;
    }
    .font-display{ font-family:'Space Grotesk', sans-serif; }
    .font-body{ font-family:'Inter', sans-serif; }
    .font-mono{ font-family:'JetBrains Mono', monospace; }

    .bg-ink{ background-color: var(--ink); }
    .bg-ink-soft{ background-color: var(--ink-soft); }
    .bg-base{ background-color: var(--base); }
    .bg-primary{ background-color: var(--primary); }
    .bg-primary-soft{ background-color: var(--primary-soft); }
    .bg-signal{ background-color: var(--signal); }
    .text-primary{ color: var(--primary); }
    .text-signal{ color: var(--signal); }
    .text-muted{ color: var(--muted); }
    .text-ink{ color: var(--ink); }
    .border-signal{ border-color: var(--signal); }
    .border-primary{ border-color: var(--primary); }
    .ring-signal{ --tw-ring-color: var(--signal); }

    .bg-hero-gradient{
      background: radial-gradient(120% 140% at 100% 0%, var(--primary-soft) 0%, var(--primary) 45%, var(--ink) 100%);
    }
    .bg-cta-gradient{
      background: linear-gradient(135deg, var(--primary) 0%, #e65100 100%);
    }
    .text-gradient{
      background: linear-gradient(90deg, #ffffff 0%, var(--signal) 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    /* Attractive Animations */
    .glow-border {
      box-shadow: 0 0 15px rgba(244, 144, 28, 0.4);
      border: 1px solid rgba(244, 144, 28, 0.5);
      transition: all 0.3s ease;
    }
    .glow-border:hover {
      box-shadow: 0 0 25px rgba(244, 144, 28, 0.7);
      transform: translateY(-3px);
    }
    
    .pulse-ring {
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(244, 144, 28, 0.4); }
      70% { box-shadow: 0 0 0 10px rgba(244, 144, 28, 0); }
      100% { box-shadow: 0 0 0 0 rgba(244, 144, 28, 0); }
    }

    @keyframes riseBar{
      0%{ transform: scaleY(0.15); opacity:.4; }
      100%{ transform: scaleY(1); opacity:1; }
    }
    .bar-rise{ animation: riseBar 900ms cubic-bezier(.2,.8,.2,1) forwards; transform-origin: bottom; }

    @keyframes floatY{
      0%,100%{ transform: translateY(0px); }
      50%{ transform: translateY(-10px); }
    }
    .float{ animation: floatY 4.5s ease-in-out infinite; }

    @media (prefers-reduced-motion: reduce){
      .bar-rise, .float{ animation: none !important; }
    }
  `}</style>
);

/* ------------------------------------------------------------------ */
/*  Signature element: rising signal bars — the literal, load-bearing */
/*  motif for a recharge/connectivity product.                        */
/* ------------------------------------------------------------------ */
function SignalBars({ size = "md", tone = "light" }) {
    const heights = [10, 16, 22, 28, 34];
    const dims = size === "sm" ? { w: 3, gap: 2 } : size === "lg" ? { w: 6, gap: 4 } : { w: 4, gap: 3 };
    const barColor = tone === "light" ? "bg-white/90" : "bg-primary";
    const tipColor = "bg-signal";
    return (
        <div className="flex items-end" style={{ gap: dims.gap }}>
            {heights.map((h, i) => (
                <span
                    key={i}
                    className={`bar-rise rounded-sm ${i === heights.length - 1 ? tipColor : barColor}`}
                    style={{
                        width: dims.w,
                        height: h,
                        animationDelay: `${i * 90}ms`,
                    }}
                />
            ))}
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Navbar                                                             */
/* ------------------------------------------------------------------ */
function Navbar() {
    const [open, setOpen] = useState(false);
    const links = ["Recharge", "Bill pay", "Plans", "Offers", "Support"];
    return (
        <header className="sticky top-0 z-50 bg-black backdrop-blur border-b border-white/10">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <SignalBars size="sm" tone="light" />
                    <span className="font-display font-700 text-white text-lg tracking-tight">Surge</span>
                </div>

                <nav className="hidden md:flex items-center gap-8">
                    {/* Minimal navigation */}
                </nav>

                <div className="hidden md:flex items-center gap-3">
                    <button className="font-body text-sm text-white/90 px-4 py-2 rounded-full hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                        <Link to="/login">Log in</Link>
                    </button>
                    <button className="font-body text-sm font-semibold text-ink bg-signal px-4 py-2 rounded-full hover:brightness-95 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                        Sign up
                    </button>
                </div>

                <button
                    className="md:hidden text-white p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded"
                    onClick={() => setOpen((o) => !o)}
                    aria-label="Toggle menu"
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {open && (
                <div className="md:hidden bg-ink-soft border-t border-white/10 px-5 py-4 flex flex-col gap-4">
                    {/* Minimal mobile navigation */}
                    <div className="flex gap-3 pt-2">
                        <button className="flex-1 font-body text-sm text-white border border-white/20 px-4 py-2 rounded-full">
                            Log in
                        </button>
                        <button className="flex-1 font-body text-sm font-semibold text-ink bg-signal px-4 py-2 rounded-full">
                            Sign up
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}

/* ------------------------------------------------------------------ */
/*  Hero + quick recharge form                                         */
/* ------------------------------------------------------------------ */
function detectOperator(number) {
    if (!number || number.length < 2) return null;
    const map = {
        6: "Jio",
        7: "Jio",
        8: "Airtel",
        9: "Vi",
    };
    const first = number[0];
    return map[first] || "BSNL";
}

function ProcessSteps() {
    return (
        <div className="bg-white/10 backdrop-blur-md rounded-2xl glow-border p-6 sm:p-8 w-full max-w-md relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-signal/20 rounded-full blur-3xl"></div>

            <h3 className="font-display font-600 text-white text-xl mb-6 relative z-10">How it works</h3>
            
            <div className="space-y-6 relative z-10">
                <div className="flex gap-4 items-start group">
                    <div className="w-10 h-10 rounded-full bg-signal text-ink flex items-center justify-center font-bold shrink-0 transition-transform group-hover:scale-110 shadow-lg shadow-signal/30">1</div>
                    <div>
                        <h4 className="font-body font-semibold text-white group-hover:text-signal transition-colors">Log in or Sign up</h4>
                        <p className="font-body text-sm text-white/70 mt-1">Create an account or login to access your dashboard.</p>
                    </div>
                </div>
                
                <div className="flex gap-4 items-start group">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shrink-0 transition-transform group-hover:scale-110 shadow-lg shadow-primary/30 pulse-ring">2</div>
                    <div>
                        <h4 className="font-body font-semibold text-white group-hover:text-primary transition-colors">Enter Mobile Details</h4>
                        <p className="font-body text-sm text-white/70 mt-1">Provide your 10-digit mobile number and select operator.</p>
                    </div>
                </div>
                
                <div className="flex gap-4 items-start group">
                    <div className="w-10 h-10 rounded-full bg-white text-ink flex items-center justify-center font-bold shrink-0 transition-transform group-hover:scale-110 shadow-lg shadow-white/30">3</div>
                    <div>
                        <h4 className="font-body font-semibold text-white">Choose Plan & Pay</h4>
                        <p className="font-body text-sm text-white/70 mt-1">Select a suitable plan and complete the payment securely.</p>
                    </div>
                </div>
            </div>
            
            <Link to="/login" className="relative z-10 mt-8 w-full bg-cta-gradient text-white font-body font-semibold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 shadow-xl shadow-primary/40 hover:shadow-primary/60 hover:-translate-y-1">
                Get Started
                <ArrowRight size={16} />
            </Link>
        </div>
    );
}

function Hero() {
    return (
        <section className="bg-hero-gradient relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-24 lg:pt-20 lg:pb-28 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                <div>
                    <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3.5 py-1.5 mb-6">
                        <SignalBars size="sm" />
                        <span className="font-body text-xs text-white/85">Full signal, every recharge</span>
                    </div>

                    <h1 className="font-display font-700 text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] text-white mb-5">
                        Recharge in seconds.
                        <br />
                        <span className="text-gradient">Stay connected, always.</span>
                    </h1>

                    <p className="font-body text-white/75 text-base sm:text-lg max-w-md mb-8">
                        One screen for prepaid recharge, bill pay, and plans — across every
                        operator in the country. Built for how you actually use your phone.
                    </p>

                    <div className="flex items-center gap-6">
                        <div>
                            <p className="font-display font-700 text-2xl text-white">12M+</p>
                            <p className="font-body text-xs text-white/60">recharges / month</p>
                        </div>
                        <div className="w-px h-8 bg-white/15" />
                        <div>
                            <p className="font-display font-700 text-2xl text-white">4.8<span className="text-signal">★</span></p>
                            <p className="font-body text-xs text-white/60">average rating</p>
                        </div>
                        <div className="w-px h-8 bg-white/15" />
                        <div>
                            <p className="font-display font-700 text-2xl text-white">&lt;10s</p>
                            <p className="font-body text-xs text-white/60">avg. recharge time</p>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center lg:justify-end">
                    <div className="float">
                        <ProcessSteps />
                    </div>
                </div>
            </div>

            {/* ambient signal bars, decorative */}
            <div className="absolute -bottom-6 left-0 right-0 flex justify-center gap-3 opacity-10 pointer-events-none">
                {Array.from({ length: 18 }).map((_, i) => (
                    <span
                        key={i}
                        className="bg-white rounded-t-sm"
                        style={{ width: 10, height: 20 + (i % 5) * 14 }}
                    />
                ))}
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/*  Operator selector strip                                            */
/* ------------------------------------------------------------------ */
function OperatorStrip() {
    const [selected, setSelected] = useState("Jio");
    const operators = ["Jio", "Airtel", "Vi", "BSNL"];
    return (
        <section className="bg-base py-10">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <p className="font-body text-xs font-semibold text-muted uppercase tracking-wide mb-4">
                    Works with every major operator
                </p>
                <div className="flex flex-wrap gap-3">
                    {operators.map((op) => (
                        <button
                            key={op}
                            onClick={() => setSelected(op)}
                            className={`font-body text-sm font-medium px-5 py-2.5 rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${selected === op
                                ? "bg-ink text-white border-ink"
                                : "bg-white text-ink border-gray-200 hover:border-ink/40"
                                }`}
                        >
                            {op}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/*  Plans                                                              */
/* ------------------------------------------------------------------ */
function PlanCard({ price, validity, data, calls, tag, featured }) {
    return (
        <div
            className={`rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 ${featured
                ? "bg-ink border-primary text-white shadow-2xl shadow-primary/40 glow-border"
                : "bg-white border-gray-200 text-ink hover:shadow-xl hover:border-primary/40"
                }`}
        >
            {tag && (
                <span
                    className={`inline-block font-body text-[11px] font-semibold px-2.5 py-1 rounded-full mb-4 ${featured ? "bg-signal text-ink" : "bg-primary/10 text-primary"
                        }`}
                >
                    {tag}
                </span>
            )}
            <p className="font-mono font-700 text-3xl mb-1">
                ₹{price}
            </p>
            <p className={`font-body text-xs mb-5 ${featured ? "text-white/60" : "text-muted"}`}>
                {validity} validity
            </p>

            <ul className="space-y-2.5 mb-6">
                <li className="flex items-center gap-2 font-body text-sm">
                    <Check size={15} className={featured ? "text-signal" : "text-primary"} />
                    {data} data / day
                </li>
                <li className="flex items-center gap-2 font-body text-sm">
                    <Check size={15} className={featured ? "text-signal" : "text-primary"} />
                    {calls}
                </li>
                <li className="flex items-center gap-2 font-body text-sm">
                    <Check size={15} className={featured ? "text-signal" : "text-primary"} />
                    100 SMS / day
                </li>
            </ul>

            <button
                className={`w-full font-body text-sm font-semibold py-2.5 rounded-xl transition focus:outline-none focus-visible:ring-2 ${featured
                    ? "bg-signal text-ink hover:brightness-95 focus-visible:ring-white"
                    : "bg-ink text-white hover:bg-ink-soft focus-visible:ring-primary"
                    }`}
            >
                Choose plan
            </button>
        </div>
    );
}

function PlansSection() {
    const plans = [
        { price: "199", validity: "28 days", data: "1.5GB", calls: "Unlimited calls", tag: null, featured: false },
        { price: "299", validity: "28 days", data: "2GB", calls: "Unlimited calls", tag: "Most popular", featured: true },
        { price: "599", validity: "84 days", data: "1.5GB", calls: "Unlimited calls", tag: null, featured: false },
        { price: "839", validity: "84 days", data: "2GB", calls: "Unlimited calls", tag: "Best value", featured: false },
    ];
    return (
        <section className="bg-base py-20">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <div className="max-w-xl mb-12">
                    <p className="font-body text-xs font-semibold text-primary uppercase tracking-wide mb-3">Plans</p>
                    <h2 className="font-display font-700 text-3xl sm:text-4xl text-ink mb-3">
                        Pick a plan that matches how you scroll, stream, and call.
                    </h2>
                    <p className="font-body text-muted text-sm">
                        Every plan updates instantly on your line — no waiting, no separate confirmation step.
                    </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {plans.map((p, i) => (
                        <PlanCard key={i} {...p} />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/*  Features                                                           */
/* ------------------------------------------------------------------ */
function FeaturesSection() {
    const features = [
        {
            icon: Zap,
            title: "Instant activation",
            desc: "Recharges land on your number in seconds, with a live status you can actually watch.",
        },
        {
            icon: ShieldCheck,
            title: "Secure by default",
            desc: "Bank-grade encryption on every transaction, with no card details ever stored on our side.",
        },
        {
            icon: Gift,
            title: "Cashback & rewards",
            desc: "Earn back a share of every recharge as wallet credit, redeemable on your next one.",
        },
        {
            icon: Headphones,
            title: "Support that answers",
            desc: "Real people, around the clock, for the rare recharge that needs a human touch.",
        },
    ];
    return (
        <section className="bg-white py-20">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map(({ icon: Icon, title, desc }, i) => (
                        <div key={i}>
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 transition-transform hover:scale-110 shadow-lg shadow-primary/10">
                                <Icon size={20} className="text-primary" />
                            </div>
                            <h3 className="font-display font-600 text-ink text-base mb-2">{title}</h3>
                            <p className="font-body text-sm text-muted leading-relaxed">{desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/*  Testimonials                                                       */
/* ------------------------------------------------------------------ */
function TestimonialsSection() {
    const quotes = [
        {
            text: "Switched from my bank's app to this for recharges. It's just faster — the operator detection alone saves the guesswork.",
            name: "Ananya R.",
            city: "Bengaluru",
        },
        {
            text: "The cashback actually shows up before my next recharge, not three weeks later. Small thing, but it's why I stayed.",
            name: "Farhan K.",
            city: "Lucknow",
        },
        {
            text: "I manage recharges for my whole family from one login now. Bill reminders are the feature I didn't know I needed.",
            name: "Priya M.",
            city: "Pune",
        },
    ];
    return (
        <section className="bg-base py-20">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <h2 className="font-display font-700 text-3xl text-ink mb-10">What people are saying</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {quotes.map((q, i) => (
                        <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-full"></div>
                            <div className="flex gap-0.5 mb-4">
                                {Array.from({ length: 5 }).map((_, s) => (
                                    <Star key={s} size={14} className="text-signal fill-current" />
                                ))}
                            </div>
                            <p className="font-body text-sm text-ink/80 leading-relaxed mb-5">"{q.text}"</p>
                            <p className="font-body text-sm font-semibold text-ink">{q.name}</p>
                            <p className="font-body text-xs text-muted">{q.city}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/*  App download CTA                                                   */
/* ------------------------------------------------------------------ */
function AppCTA() {
    return (
        <section className="bg-cta-gradient py-16">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="text-center lg:text-left">
                    <h2 className="font-display font-700 text-2xl sm:text-3xl text-white mb-2">
                        Take it to your home screen.
                    </h2>
                    <p className="font-body text-white/75 text-sm max-w-md">
                        Faster recharges, push alerts before your plan expires, and one-tap repeat orders.
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-white text-ink font-body text-sm font-semibold px-5 py-3 rounded-xl hover:bg-white/90 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                        <Smartphone size={16} />
                        Download for iOS
                    </button>
                    <button className="flex items-center gap-2 bg-ink text-white font-body text-sm font-semibold px-5 py-3 rounded-xl hover:bg-ink-soft transition focus:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                        <Wifi size={16} />
                        Download for Android
                    </button>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */
function Footer() {
    return (
        <footer className="bg-ink pt-16 pb-8">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-12 border-b border-white/10">
                    <div>
                        <div className="flex items-center gap-2.5 mb-4">
                            <SignalBars size="sm" />
                            <span className="font-display font-700 text-white text-lg">Surge</span>
                        </div>
                        <p className="font-body text-sm text-white/60 max-w-xs">
                            Prepaid recharge and bill pay, built to be the fastest screen you open all day.
                        </p>
                    </div>
                    
                    <div>
                        <p className="font-body text-xs font-semibold text-white/40 uppercase tracking-wide mb-4">
                            How it works
                        </p>
                        <ul className="space-y-2.5">
                            <li><span className="font-body text-sm text-white/70">1. Sign up for an account</span></li>
                            <li><span className="font-body text-sm text-white/70">2. Enter your number</span></li>
                            <li><span className="font-body text-sm text-white/70">3. Select a plan</span></li>
                            <li><span className="font-body text-sm text-white/70">4. Enjoy instant recharge!</span></li>
                        </ul>
                    </div>

                    <div>
                        <p className="font-body text-xs font-semibold text-white/40 uppercase tracking-wide mb-4">
                            Support
                        </p>
                        <ul className="space-y-2.5">
                            <li><a href="#" className="font-body text-sm text-white/70 hover:text-white transition-colors">Help Center</a></li>
                            <li><a href="#" className="font-body text-sm text-white/70 hover:text-white transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="font-body text-xs text-white/40">© 2026 Surge Recharge. All rights reserved.</p>
                    <div className="flex items-center gap-1.5">
                        <Signal size={13} className="text-signal" />
                        <span className="font-mono text-[11px] text-white/40">All systems normal</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

/* ------------------------------------------------------------------ */
/*  Page                                                                */
/* ------------------------------------------------------------------ */
export default function RechargeHomePage() {
    return (
        <div className="font-body bg-base min-h-screen">
            <Tokens />
            <Navbar />
            <Hero />
            <OperatorStrip />
            <PlansSection />
            <FeaturesSection />
            <TestimonialsSection />
            <AppCTA />
            <Footer />
        </div>
    );
}