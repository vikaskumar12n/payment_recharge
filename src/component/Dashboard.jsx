import React, { useState, useMemo } from 'react';
import {
    Smartphone,
    CreditCard,
    Wallet,
    LogOut,
    User,
    Bell,
    ArrowRight,
    CheckCircle,
    Clock,
    TrendingUp,
    Zap,
    ChevronRight,
    Signal,
} from 'lucide-react';
import { Link } from 'react-router-dom';

/* ─── Inline styles / animations ─── */
const DashStyles = () => (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');

    :root {
      --orange: #f4901c;
      --orange-dark: #d4780e;
      --orange-light: #fff3e0;
      --ink: #0B1220;
      --ink-soft: #1f2b47;
    }

    .dash-root { font-family: 'Inter', sans-serif; }
    .font-display { font-family: 'Space Grotesk', sans-serif; }
    .font-mono { font-family: 'JetBrains Mono', monospace; }

    @keyframes slideIn {
      from { opacity:0; transform:translateY(16px); }
      to   { opacity:1; transform:translateY(0); }
    }
    @keyframes pulseOrng {
      0%,100% { box-shadow: 0 0 0 0 rgba(244,144,28,.45); }
      60%      { box-shadow: 0 0 0 10px rgba(244,144,28,0); }
    }
    @keyframes shimmer {
      0%   { background-position: -400px 0; }
      100% { background-position: 400px 0; }
    }
    @keyframes floatCard {
      0%,100% { transform: translateY(0px); }
      50%      { transform: translateY(-6px); }
    }

    .slide-in    { animation: slideIn .45s cubic-bezier(.2,.8,.2,1) both; }
    .pulse-orng  { animation: pulseOrng 2.2s ease-in-out infinite; }
    .float-card  { animation: floatCard 4s ease-in-out infinite; }

    /* sidebar active */
    .sidebar-btn { transition: all .2s; border-radius: .75rem; }
    .sidebar-btn.active {
      background: linear-gradient(135deg,#f4901c,#d4780e);
      color: #fff;
      box-shadow: 0 4px 14px rgba(244,144,28,.4);
    }
    .sidebar-btn:not(.active):hover { background: #fff3e0; color: #f4901c; }

    /* glow card */
    .orange-glow {
      box-shadow: 0 8px 32px rgba(244,144,28,.25);
      transition: box-shadow .3s, transform .3s;
    }
    .orange-glow:hover { box-shadow: 0 12px 40px rgba(244,144,28,.4); transform: translateY(-2px); }

    /* input focus */
    .orng-input:focus-within {
      border-color: #f4901c !important;
      box-shadow: 0 0 0 3px rgba(244,144,28,.15);
    }

    /* status badges */
    .badge-success { background:#e6f9f0; color:#1a7a4a; }
    .badge-pending { background:#fff3e0; color:#c47010; }
    .badge-failed  { background:#ffeaea; color:#c0392b; }

    /* stat card hover */
    .stat-card { transition: transform .2s, box-shadow .2s; }
    .stat-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(244,144,28,.2); }
  `}</style>
);

/* ─── Detect operator ─── */
function detectOperator(number) {
    if (!number || number.length < 2) return null;
    const map = { 6: 'Jio', 7: 'Jio', 8: 'Airtel', 9: 'Vi' };
    return map[number[0]] || 'BSNL';
}

/* ─── Recharge Form ─── */
function RechargeForm() {
    const [number, setNumber] = useState('');
    const [amount, setAmount]  = useState('299');
    const [done, setDone]      = useState(false);
    const operator = useMemo(() => detectOperator(number), [number]);
    const plans = [
        { a: '149', label: '28 days • 1GB/day' },
        { a: '299', label: '28 days • 2GB/day' },
        { a: '599', label: '84 days • 1.5GB/day' },
        { a: '839', label: '84 days • 2GB/day' },
    ];

    if (done) return (
        <div className="bg-white rounded-2xl orange-glow p-10 w-full max-w-lg text-center slide-in">
            <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-5 pulse-orng">
                <CheckCircle size={40} style={{ color: '#f4901c' }} />
            </div>
            <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">Recharge Successful!</h3>
            <p className="text-gray-500 text-sm mb-1">₹{amount} recharged to <span className="font-semibold text-gray-800">{number || 'XXXXXXXXXX'}</span></p>
            <p className="text-gray-400 text-xs mb-6">{operator && `Operator: ${operator}`}</p>
            <button onClick={() => { setDone(false); setNumber(''); setAmount('299'); }}
                className="px-8 py-3 rounded-xl text-white font-semibold text-sm transition hover:opacity-90"
                style={{ background: 'linear-gradient(135deg,#f4901c,#d4780e)' }}>
                Recharge Again
            </button>
        </div>
    );

    return (
        <div className="bg-white rounded-2xl orange-glow p-6 sm:p-8 w-full max-w-lg slide-in">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-semibold text-gray-900 text-xl">Mobile Recharge</h3>
                {operator && (
                    <span className="text-xs font-semibold px-3 py-1 rounded-full"
                        style={{ background: '#fff3e0', color: '#f4901c' }}>
                        {operator} detected
                    </span>
                )}
            </div>

            <label className="block text-sm font-medium text-gray-600 mb-2">Mobile Number</label>
            <div className="orng-input flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3.5 mb-5 transition-all">
                <Smartphone size={18} className="text-gray-400 shrink-0" />
                <input type="tel" inputMode="numeric" maxLength={10} value={number}
                    onChange={e => setNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 10-digit number"
                    className="font-mono text-base text-gray-900 w-full outline-none placeholder:text-gray-400" />
            </div>

            <label className="block text-sm font-medium text-gray-600 mb-3">Choose Plan</label>
            <div className="grid grid-cols-2 gap-3 mb-6">
                {plans.map(({ a, label }) => (
                    <button key={a} onClick={() => setAmount(a)}
                        className={`rounded-xl py-3 px-3 border text-left transition-all ${amount === a
                            ? 'text-white border-transparent shadow-lg'
                            : 'bg-white text-gray-700 border-gray-200 hover:border-orange-300'}`}
                        style={amount === a ? { background: 'linear-gradient(135deg,#f4901c,#d4780e)' } : {}}>
                        <p className="font-mono font-bold text-base">₹{a}</p>
                        <p className={`text-xs mt-0.5 ${amount === a ? 'text-orange-100' : 'text-gray-400'}`}>{label}</p>
                    </button>
                ))}
            </div>

            <button onClick={() => setDone(true)}
                className="w-full text-white font-semibold text-base py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg"
                style={{ background: 'linear-gradient(135deg,#f4901c,#d4780e)', boxShadow: '0 6px 20px rgba(244,144,28,.4)' }}>
                <Zap size={18} /> Recharge ₹{amount}
                <ArrowRight size={18} />
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">🔒 256-bit Encrypted · No hidden charges</p>
        </div>
    );
}

/* ─── Dummy recharge history ─── */
const HISTORY = [
    { id: 1, number: '9876543210', operator: 'Airtel', amount: 299, date: '16 Jul 2026, 10:45 AM', status: 'success', validity: '28 days' },
    { id: 2, number: '7654321098', operator: 'Jio',    amount: 599, date: '14 Jul 2026, 03:20 PM', status: 'success', validity: '84 days' },
    { id: 3, number: '9876543210', operator: 'Airtel', amount: 149, date: '10 Jul 2026, 09:10 AM', status: 'pending', validity: '28 days' },
    { id: 4, number: '8765432109', operator: 'Vi',     amount: 839, date: '05 Jul 2026, 07:55 PM', status: 'failed',  validity: '84 days' },
    { id: 5, number: '9876543210', operator: 'Airtel', amount: 299, date: '01 Jul 2026, 12:00 PM', status: 'success', validity: '28 days' },
];

function HistoryList() {
    const statusBadge = (s) =>
        s === 'success' ? 'badge-success' : s === 'pending' ? 'badge-pending' : 'badge-failed';
    const statusLabel = (s) =>
        s === 'success' ? 'Success' : s === 'pending' ? 'Pending' : 'Failed';

    return (
        <div className="slide-in space-y-4">
            <div className="flex items-center justify-between mb-2">
                <h2 className="font-display font-bold text-gray-900 text-lg">Recharge History</h2>
                <span className="text-xs text-gray-400">{HISTORY.length} transactions</span>
            </div>
            <div className="bg-white rounded-2xl orange-glow overflow-hidden">
                {HISTORY.map((t, i) => (
                    <div key={t.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-orange-50 transition-colors ${i !== HISTORY.length - 1 ? 'border-b border-gray-100' : ''}`}>
                        <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                            style={{ background: '#fff3e0' }}>
                            <Smartphone size={18} style={{ color: '#f4901c' }} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <p className="font-semibold text-gray-900 text-sm">{t.operator} • ₹{t.amount}</p>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusBadge(t.status)}`}>
                                    {statusLabel(t.status)}
                                </span>
                            </div>
                            <p className="text-gray-400 text-xs mt-0.5">{t.number} • {t.validity}</p>
                        </div>
                        <div className="text-right shrink-0">
                            <p className="font-mono font-bold text-base" style={{ color: t.status === 'failed' ? '#c0392b' : '#f4901c' }}>
                                {t.status === 'failed' ? 'Failed' : `₹${t.amount}`}
                            </p>
                            <p className="text-gray-400 text-[10px]">{t.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Wallet Section ─── */
function WalletSection() {
    return (
        <div className="slide-in space-y-6">
            <div className="rounded-2xl p-7 text-white float-card" style={{
                background: 'linear-gradient(135deg,#f4901c 0%,#d4780e 60%,#b8600a 100%)',
                boxShadow: '0 10px 40px rgba(244,144,28,.45)'
            }}>
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-2">
                        <Signal size={18} className="text-orange-200" />
                        <span className="font-display font-bold text-lg">Surge Wallet</span>
                    </div>
                    <span className="text-xs bg-white/20 px-3 py-1 rounded-full font-medium">Active</span>
                </div>
                <p className="text-orange-100 text-sm mb-1">Available Balance</p>
                <p className="font-mono text-5xl font-bold">₹0.00</p>
                <p className="text-orange-200 text-xs mt-2">Last updated: Today</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button className="bg-white orange-glow rounded-xl p-4 flex items-center gap-3 hover:bg-orange-50 transition-colors text-left">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: '#fff3e0' }}>
                        <ArrowRight size={18} style={{ color: '#f4901c' }} />
                    </div>
                    <div>
                        <p className="font-semibold text-gray-900 text-sm">Add Money</p>
                        <p className="text-gray-400 text-xs">Top up wallet</p>
                    </div>
                </button>
                <button className="bg-white orange-glow rounded-xl p-4 flex items-center gap-3 hover:bg-orange-50 transition-colors text-left">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: '#fff3e0' }}>
                        <CreditCard size={18} style={{ color: '#f4901c' }} />
                    </div>
                    <div>
                        <p className="font-semibold text-gray-900 text-sm">Transactions</p>
                        <p className="text-gray-400 text-xs">View all</p>
                    </div>
                </button>
            </div>
        </div>
    );
}

/* ─── Dashboard Root ─── */
export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('recharge');

    const sidebarLinks = [
        { id: 'recharge', label: 'Recharge Now',      icon: Smartphone },
        { id: 'history',  label: 'Complete Recharge',  icon: CreditCard },
        { id: 'wallet',   label: 'Account Wallet',     icon: Wallet },
    ];

    const stats = [
        { label: 'Total Recharges', value: '5', icon: TrendingUp, sub: 'This month' },
        { label: 'Amount Spent',    value: '₹2,185', icon: CreditCard, sub: 'This month' },
        { label: 'Wallet Balance',  value: '₹0',    icon: Wallet, sub: 'Available now' },
    ];

    return (
        <div className="dash-root min-h-screen flex" style={{ background: '#faf8f5' }}>
            <DashStyles />

            {/* ── Sidebar ── */}
            <aside className="w-64 hidden md:flex flex-col" style={{ background: '#0B1220' }}>
                {/* Logo */}
                <div className="h-16 flex items-center px-6 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg,#f4901c,#d4780e)' }}>
                            <Zap size={16} className="text-white" />
                        </div>
                        <span className="font-display font-bold text-white text-xl">Surge</span>
                    </div>
                </div>

                {/* Nav links */}
                <div className="flex-1 py-6 px-3 space-y-1">
                    {sidebarLinks.map(({ id, label, icon: Icon }) => (
                        <button key={id} onClick={() => setActiveTab(id)}
                            className={`sidebar-btn w-full flex items-center gap-3 px-4 py-3 text-sm font-medium ${activeTab === id ? 'active' : 'text-white/60'}`}>
                            <Icon size={18} />
                            {label}
                            {activeTab === id && <ChevronRight size={14} className="ml-auto" />}
                        </button>
                    ))}
                </div>

                {/* Logout */}
                <div className="p-3 border-t border-white/10">
                    <Link to="/"
                        className="sidebar-btn w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-white/60 hover:text-orange-400">
                        <LogOut size={18} />
                        Log out
                    </Link>
                </div>
            </aside>

            {/* ── Main ── */}
            <div className="flex-1 flex flex-col min-w-0">

                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-10"
                    style={{ boxShadow: '0 1px 12px rgba(244,144,28,.08)' }}>
                    <div>
                        <p className="font-display font-bold text-gray-900">
                            {sidebarLinks.find(l => l.id === activeTab)?.label}
                        </p>
                        <p className="text-xs text-gray-400">Welcome back, John 👋</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="relative p-2 rounded-xl hover:bg-orange-50 transition-colors">
                            <Bell size={20} className="text-gray-500" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                                style={{ background: '#f4901c' }} />
                        </button>
                        <div className="flex items-center gap-2.5 pl-3 border-l border-gray-200">
                            <div className="hidden sm:flex flex-col items-end">
                                <span className="text-sm font-semibold text-gray-900">John Doe</span>
                                <span className="text-xs text-gray-400">Premium</span>
                            </div>
                            <div className="w-9 h-9 rounded-full flex items-center justify-center pulse-orng"
                                style={{ background: 'linear-gradient(135deg,#f4901c,#d4780e)' }}>
                                <User size={17} className="text-white" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Area */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                    <div className="max-w-4xl mx-auto space-y-6">

                        {/* Stat cards (always visible) */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {stats.map(({ label, value, icon: Icon, sub }, i) => (
                                <div key={i} className="stat-card bg-white rounded-2xl p-5 border border-gray-100"
                                    style={{ animationDelay: `${i * 80}ms` }}>
                                    <div className="flex items-center justify-between mb-3">
                                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</p>
                                        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                                            style={{ background: '#fff3e0' }}>
                                            <Icon size={15} style={{ color: '#f4901c' }} />
                                        </div>
                                    </div>
                                    <p className="font-mono font-bold text-2xl text-gray-900">{value}</p>
                                    <p className="text-xs text-gray-400 mt-1">{sub}</p>
                                </div>
                            ))}
                        </div>

                        {/* Tab content */}
                        {activeTab === 'recharge' && <RechargeForm />}
                        {activeTab === 'history'  && <HistoryList />}
                        {activeTab === 'wallet'   && <WalletSection />}
                    </div>
                </main>
            </div>
        </div>
    );
}
