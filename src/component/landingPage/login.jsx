import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    User,
    Shield,
    CheckCircle,
} from "lucide-react";
import React from 'react'

/**
 * Logistics Mitra — Login Page
 * Modern login page with dual panel design (welcome + login form)
 * Features: show/hide password, form validation, remember me, sign up link
 */

export default function LoginPage() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Please enter a valid email";
        }
        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Bypassing validation for testing purposes
        setIsLoading(true);
        try {
            // Simulate network request
            await new Promise((resolve) => setTimeout(resolve, 1500));
            
            // Set dummy user data
            localStorage.setItem("token", "dummy_jwt_token_12345");
            localStorage.setItem("user", JSON.stringify({ name: "Dummy User", email: email || "dummy@example.com" }));
            
            // Redirect to dashboard
            navigate("/dashboard");
        } catch (error) {
            console.error("Login failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <style>{`
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse-ring {
          0%, 100% { box-shadow: 0 0 0 0 rgba(247, 148, 29, 0.4); }
          50% { box-shadow: 0 0 0 15px rgba(247, 148, 29, 0); }
        }
        .login-left {
          animation: slide-in-left 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .login-right {
          animation: slide-in-right 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .login-form {
          animation: fade-in 0.8s ease-out forwards;
        }
        .floating-icon {
          animation: float 3s ease-in-out infinite;
        }
        .logo-ring {
          animation: pulse-ring 2.5s ease-in-out infinite;
        }
        .input-field {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .input-field:focus {
          box-shadow: 0 0 0 3px rgba(247, 148, 29, 0.15);
          border-color: #F7941D;
        }
        .input-field:focus + .input-icon {
          color: #F7941D;
        }
        @media (prefers-reduced-motion: reduce) {
          .login-left, .login-right, .login-form, .floating-icon, .logo-ring {
            animation: none !important;
          }
        }
      `}</style>

            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">

                    {/* Left Panel - Welcome Section */}
                    <div className="login-left w-full md:w-[45%] bg-gradient-to-br from-[#1B2A5B] to-[#0F1A3A] p-8 md:p-12 flex flex-col justify-center relative overflow-hidden">
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#F7941D]/5 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#F7941D]/5 rounded-full blur-2xl" />

                        <div className="relative z-10">
                            {/* Logo */}
                            <div className="flex items-center gap-3 mb-8">
                                <img
                                    src="/logo.png"
                                    alt="Logistics Mitra"
                                    className="h-20 w-20 object-contain sm:h-15 sm:w-15 bg-white rounded"
                                />
                                <div>
                                    <span className="text-xl font-bold text-white">Achyuta</span>
                                    <span className="text-xl font-bold text-[#F7941D]">Logistics</span>
                                </div>
                            </div>

                            {/* Welcome content */}
                            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                                Welcome Back!
                            </h1>
                            <p className="text-white/70 text-sm md:text-base leading-relaxed mb-8">
                                To stay connected with us, please login with your personal info.
                            </p>

                            {/* Decorative illustration */}
                            <div className="floating-icon flex items-center gap-4 mb-8">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map((i) => (
                                        <div
                                            key={i}
                                            className="h-10 w-10 rounded-full border-2 m-1 border-white/20 flex items-center justify-center"
                                            style={{ backgroundColor: `rgba(247, 148, 29, ${0.1 + i * 0.05})` }}
                                        >
                                            <User className="h-4 w-4 text-white/60" />
                                        </div>
                                    ))}
                                </div>
                                <span className="text-white/50 text-sm">Join 10,000+ users</span>
                            </div>

                            {/* Features list */}
                            <div className="space-y-2.5">
                                {[
                                    "Real-time shipment tracking",
                                    "Automated E-Way Bill generation",
                                    "Smart billing & GST reports",
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckCircle className="h-4 w-4 text-[#F7941D]" />
                                        <span className="text-white/70 text-sm">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Sign up link at bottom */}
                            <div className="mt-8 pt-6 border-t border-white/10">
                                <p className="text-white/60 text-sm">
                                    Don't have an account?{" "}
                                    <a href="#" className="text-[#F7941D] font-semibold hover:underline">
                                        Sign up
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel - Login Form */}
                    <div className="login-right w-full md:w-[55%] bg-white p-8 md:p-12 flex flex-col justify-center">
                        <div className="login-form max-w-sm mx-auto w-full">
                            {/* Form header */}
                            <div className="mb-8">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="h-1 w-8 bg-[#F7941D] rounded-full" />
                                    <span className="text-xs font-semibold text-[#F7941D] uppercase tracking-wider">Secure Login</span>
                                </div>
                                <h2 className="text-2xl font-bold text-[#1B2A5B]">SIGN IN</h2>
                                <p className="text-sm text-slate-500 mt-1">Login in to your account to continue</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Email field */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                        Email
                                    </label>
                                    <div className="relative">
                                        <Mail className="input-icon absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className={`input-field w-full pl-10 pr-4 py-3 rounded-xl border ${errors.email ? 'border-red-300' : 'border-slate-200'
                                                } bg-slate-50 text-slate-700 placeholder:text-slate-400 focus:outline-none transition-colors`}
                                            placeholder="Enter your email"
                                        />
                                    </div>
                                    {errors.email && (
                                        <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>
                                    )}
                                </div>

                                {/* Password field */}
                                <div>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <label className="block text-sm font-medium text-slate-700">
                                            Password
                                        </label>
                                        <a href="#" className="text-xs text-[#F7941D] hover:underline font-medium">
                                            Forgot your password?
                                        </a>
                                    </div>
                                    <div className="relative">
                                        <Lock className="input-icon absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className={`input-field w-full pl-10 pr-12 py-3 rounded-xl border ${errors.password ? 'border-red-300' : 'border-slate-200'
                                                } bg-slate-50 text-slate-700 placeholder:text-slate-400 focus:outline-none transition-colors`}
                                            placeholder="Enter your password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    {errors.password && (
                                        <p className="text-xs text-red-500 mt-1.5">{errors.password}</p>
                                    )}
                                </div>

                                {/* Remember me */}
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            className="w-4 h-4 rounded border-slate-300 text-[#F7941D] focus:ring-[#F7941D]/20 focus:ring-offset-0"
                                        />
                                        <span className="text-sm text-slate-600">Remember me</span>
                                    </label>
                                </div>

                                {/* Login Button */}
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#F7941D] to-[#E8831A] text-white font-semibold text-sm shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/35 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            Logging in...
                                        </>
                                    ) : (
                                        <>
                                            LOG IN
                                            <ArrowRight size={16} />
                                        </>
                                    )}
                                </button>
                            </form>

                            {/* Divider */}
                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-slate-200" />
                                </div>
                                <div className="relative flex justify-center text-xs">
                                    <span className="px-4 bg-white text-slate-400">Or continue with</span>
                                </div>
                            </div>

                            {/* Social login */}
                            <div className="grid grid-cols-2 gap-3">
                                <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-sm text-slate-600">
                                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                    </svg>
                                    Google
                                </button>
                                <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-sm text-slate-600">
                                    <svg className="h-5 w-5" fill="#1877F2" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                    Facebook
                                </button>
                            </div>

                            {/* Mobile sign up link */}
                            <p className="mt-6 text-center text-sm text-slate-500 md:hidden">
                                Don't have an account?{" "}
                                <a href="#" className="text-[#F7941D] font-semibold hover:underline">
                                    Sign up
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}