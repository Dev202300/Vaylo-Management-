import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, ArrowRight, Github, Chrome, Eye, EyeOff, X } from "lucide-react";
import logo from "@/assets/logoipsum-417.svg";

const AuthPage = ({ isOpen, onClose, initialMode = "signin" }) => {
    const [mode, setMode] = useState(initialMode);
    const [showPassword, setShowPassword] = useState(false);

    if (!isOpen) return null;

    const toggleMode = () => setMode(mode === "signin" ? "signup" : "signin");

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
        exit: { opacity: 0 },
    };

    const cardVariants = {
        hidden: { scale: 0.9, y: 20, opacity: 0 },
        visible: { scale: 1, y: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 300 } },
        exit: { scale: 0.9, y: 20, opacity: 0 },
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#020253]/60 backdrop-blur-md"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                >
                    {/* Close Backdrop Click */}
                    <div className="absolute inset-0" onClick={onClose} />

                    <motion.div
                        className="relative w-full max-w-md overflow-hidden rounded-[24px] border border-white/20 bg-white shadow-2xl"
                        variants={cardVariants}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute right-6 top-6 rounded-full bg-slate-100 p-2 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <div className="p-8 sm:p-10">
                            {/* Logo & Header */}
                            <div className="mb-8 flex flex-col items-center text-center">
                                <img src={logo} alt="Vaylo Logo" className="mb-4 h-10 w-auto" />
                                <h2 className="text-2xl font-bold text-[#14142a]">
                                    {mode === "signin" ? "Welcome Back" : "Create Account"}
                                </h2>
                                <p className="mt-2 text-sm text-slate-500">
                                    {mode === "signin"
                                        ? "Log in to manage your business operations."
                                        : "Join Vaylo and scale your sales activities today."}
                                </p>
                            </div>

                            {/* Form */}
                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                {mode === "signup" && (
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700">Full Name</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                                                <User className="h-5 w-5" />
                                            </div>
                                            <input
                                                type="text"
                                                placeholder="John Doe"
                                                className="block w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 focus:border-[#2f32ed] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2f32ed]"
                                            />
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                                            <Mail className="h-5 w-5" />
                                        </div>
                                        <input
                                            type="email"
                                            placeholder="name@company.com"
                                            className="block w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 focus:border-[#2f32ed] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2f32ed]"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-medium text-slate-700">Password</label>
                                        {mode === "signin" && (
                                            <button type="button" className="text-xs font-semibold text-[#2f32ed] hover:underline">
                                                Forgot Password?
                                            </button>
                                        )}
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                                            <Lock className="h-5 w-5" />
                                        </div>
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            className="block w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-11 text-sm text-slate-900 focus:border-[#2f32ed] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2f32ed]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                                        >
                                            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                        </button>
                                    </div>
                                </div>

                                {mode === "signup" && (
                                    <div className="flex items-start gap-2 py-1">
                                        <input type="checkbox" id="terms" className="mt-1 h-4 w-4 rounded border-slate-300 text-[#2f32ed] focus:ring-[#2f32ed]" />
                                        <label htmlFor="terms" className="text-xs text-slate-600">
                                            By signing up, you agree to our <span className="font-semibold text-slate-900">Terms of Service</span> and <span className="font-semibold text-slate-900">Privacy Policy</span>.
                                        </label>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2f32ed] py-3 text-sm font-semibold text-white shadow-lg shadow-[#2f32ed]/20 transition-all hover:bg-[#2426c0] active:scale-[0.98]"
                                >
                                    {mode === "signin" ? "Sign In" : "Get Started"}
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            </form>

                            {/* Divider */}
                            <div className="my-8 flex items-center gap-4">
                                <div className="h-px flex-1 bg-slate-100" />
                                <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Or continue with</span>
                                <div className="h-px flex-1 bg-slate-100" />
                            </div>

                            {/* Social Login */}
                            <div className="grid grid-cols-2 gap-3">
                                <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 active:scale-[0.98]">
                                    <Chrome className="h-5 w-5" />
                                    Google
                                </button>
                                <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 active:scale-[0.98]">
                                    <Github className="h-5 w-5" />
                                    GitHub
                                </button>
                            </div>

                            {/* Toggle Mode */}
                            <div className="mt-8 text-center">
                                <p className="text-sm text-slate-500">
                                    {mode === "signin"
                                        ? "Don't have an account?"
                                        : "Already have an account?"}{" "}
                                    <button
                                        onClick={toggleMode}
                                        className="font-bold text-[#2f32ed] hover:underline"
                                    >
                                        {mode === "signin" ? "Sign Up Free" : "Sign In Now"}
                                    </button>
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AuthPage;
