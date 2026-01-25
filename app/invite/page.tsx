"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, CheckCircle, ArrowRight, TrendingUp, Users, Clock, Gift } from "lucide-react";
import { useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

export default function InvitePage() {
    const router = useRouter();
    const { t, language } = useLanguage();
    const [showSecondary, setShowSecondary] = useState(false);
    const [balance, setBalance] = useState(0);
    const [referralCode, setReferralCode] = useState("");
    const [isClaimed, setIsClaimed] = useState(false);
    const audioContextRef = React.useRef<AudioContext | null>(null);
    const soundPlayedRef = React.useRef(false);

    // "Fintech Success" Sound
    const playCoinSound = async () => {
        try {
            if (!audioContextRef.current) {
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            }
            const ctx = audioContextRef.current;

            // Ensure context is running (fixes Autoplay Policy issues on Vercel/Prod)
            if (ctx.state === 'suspended') {
                await ctx.resume();
            }

            const playSoftChime = (time: number, freq: number) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, time);

                gain.gain.setValueAtTime(0, time);
                gain.gain.linearRampToValueAtTime(0.2, time + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.001, time + 0.8);

                osc.start(time);
                osc.stop(time + 1.0);
            };

            const now = ctx.currentTime;
            playSoftChime(now, 523.25);       // Do
            playSoftChime(now + 0.06, 659.25); // Mi
            playSoftChime(now + 0.12, 783.99); // Sol
            playSoftChime(now + 0.18, 1046.50); // High Do

            soundPlayedRef.current = true;
        } catch (e) {
            console.error("Audio play failed", e);
        }
    };

    // Unlock Audio Context on first interaction
    useEffect(() => {
        const unlockAudio = () => {
            if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
                audioContextRef.current.resume();
            }
            window.removeEventListener('click', unlockAudio);
            window.removeEventListener('touchstart', unlockAudio);
            window.removeEventListener('keydown', unlockAudio);
        };
        window.addEventListener('click', unlockAudio);
        window.addEventListener('touchstart', unlockAudio);
        window.addEventListener('keydown', unlockAudio);
        return () => {
            window.removeEventListener('click', unlockAudio);
            window.removeEventListener('touchstart', unlockAudio);
            window.removeEventListener('keydown', unlockAudio);
        };
    }, []);

    // Generate/Get Unique Referral Code on Mount
    useEffect(() => {
        const outputCode = "DE1-" + Math.random().toString(36).substring(2, 8).toUpperCase();
        const storedCode = localStorage.getItem('de1_user_referral');
        if (storedCode) {
            setReferralCode(storedCode);
        } else {
            localStorage.setItem('de1_user_referral', outputCode);
            setReferralCode(outputCode);
        }
    }, []);

    const handleClaim = () => {
        setIsClaimed(true);

        // Trigger Confetti
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // Premium Gold & Green Confetti
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#FFD700', '#D4AF37', '#10B981']
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#FFD700', '#D4AF37', '#10B981']
            });
        }, 250);

        // Simulate Balance & Sound
        setTimeout(() => {
            setBalance(300);
            playCoinSound();
        }, 600);

        setTimeout(() => {
            setShowSecondary(true);
        }, 2500);
    };

    const playRewardSound = () => {
        console.log("playing reward sound");
    };

    return (
        <main className="min-h-screen bg-midnight flex flex-col font-sans text-white overflow-x-hidden">
            <Navbar />

            <div className="flex-grow relative flex items-center justify-center pt-32 pb-20 px-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                {/* Background Blobs (Matches Website Identity) */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] opacity-30"></div>
                    <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px] opacity-30"></div>
                </div>

                <AnimatePresence mode="wait">
                    {!isClaimed ? (
                        <motion.div
                            key="claim-screen"
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: -20 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full max-w-md bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden z-10 p-12 text-center"
                        >
                            {/* Top Premium Accent Bar */}
                            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-gold/50 via-gold to-gold/50" />

                            <div className="flex justify-center mb-8">
                                <motion.div
                                    animate={{ 
                                        scale: [1, 1.1, 1],
                                        rotate: [0, 5, -5, 0]
                                    }}
                                    transition={{ 
                                        duration: 3, 
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className="relative cursor-pointer"
                                    onClick={handleClaim}
                                >
                                    <div className="absolute inset-0 bg-gold/30 rounded-full blur-2xl animate-pulse" />
                                    <div className="bg-gradient-to-br from-gold to-amber-600 text-midnight p-8 rounded-full shadow-2xl shadow-gold/40 relative z-10 border-4 border-white/20">
                                        <Gift size={64} strokeWidth={2.5} />
                                    </div>
                                </motion.div>
                            </div>

                            <motion.h2 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-3xl font-black text-white mb-8"
                            >
                                {t.reward.giftWaiting}
                            </motion.h2>

                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                onClick={handleClaim}
                                className="group relative w-full bg-gold hover:bg-gold-shiny text-midnight font-black py-5 px-8 rounded-2xl transition-all shadow-xl shadow-gold/20 active:scale-[0.98] overflow-hidden text-xl"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-3">
                                    {t.reward.claimGift}
                                    <ArrowRight size={24} className={language === 'ar' ? 'rotate-180' : ''} />
                                </span>
                                {/* Shine effect */}
                                <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:left-[100%] transition-all duration-1000 ease-in-out"></div>
                            </motion.button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="reward-screen"
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full max-w-md bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden z-10"
                        >
                            {/* Top Premium Accent Bar */}
                            <div className="h-1 w-full bg-gradient-to-r from-gold/50 via-gold to-gold/50" />

                            <div className="p-8 pt-10 text-center">

                                {/* Success Icon Animation */}
                                <div className="flex justify-center mb-6">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                                        className="relative"
                                    >
                                        <div className="absolute inset-0 bg-gold/20 rounded-full blur-xl animate-pulse" />
                                        <div className="bg-gradient-to-br from-gold to-amber-600 text-midnight p-4 rounded-full shadow-lg shadow-gold/20 relative z-10">
                                            <Gift size={40} strokeWidth={2.5} />
                                        </div>

                                        {/* Confetti Particles (Gold) */}
                                        {[...Array(6)].map((_, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 1, x: 0, y: 0, scale: 0 }}
                                                animate={{ opacity: 0, x: (Math.random() - 0.5) * 100, y: -100, scale: 1 }}
                                                transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                                                className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-gold z-0"
                                                style={{ marginLeft: -4, marginTop: -4 }}
                                            />
                                        ))}
                                    </motion.div>
                                </div>

                                {/* Primary Message */}
                                <motion.h1
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-2xl font-extrabold text-white mb-2 tracking-tight"
                                >
                                    {t.reward.congratulations}
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="text-gray-400 mb-8"
                                >
                                    {t.reward.successMessage}
                                </motion.p>

                                {/* Reward Card */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.6 }}
                                    className="bg-black/20 border border-white/5 rounded-2xl p-6 mb-8 relative group"
                                >
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">
                                        {t.reward.youEarned}
                                    </div>
                                    <div className="flex items-baseline justify-center gap-2 mb-4" dir="ltr">
                                        <span className="text-2xl font-bold text-gold/80">{t.reward.egp}</span>
                                        <span className="text-6xl font-extrabold text-gold drop-shadow-[0_0_15px_rgba(255,215,0,0.3)] tracking-tighter">
                                            300
                                        </span>
                                    </div>

                                    {/* Wallet Balance Indicator */}
                                    <div className="flex items-center justify-center gap-2 text-sm font-bold text-gold bg-gold/10 py-2 px-4 rounded-full mx-auto w-fit border border-gold/20">
                                        <Wallet size={16} />
                                        <span>{t.reward.walletBalance}: {balance} {t.reward.egp}</span>
                                    </div>
                                </motion.div>

                                {/* Action Buttons */}
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 }}
                                    className="space-y-4"
                                >
                                    {/* Genius "Investment" Button */}
                                    <button
                                        onClick={() => router.push('/tracks')}
                                        className="group w-full bg-gold hover:bg-gold-shiny text-midnight font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-gold/10 active:scale-[0.98] relative overflow-hidden"
                                    >
                                        <div className="relative z-10 flex flex-col items-center">
                                            <div className="flex items-center gap-2 text-lg">
                                                {t.reward.useBalance}
                                                <ArrowRight size={20} className={`group-hover:translate-x-1 transition-transform ${language === 'ar' ? 'rotate-180' : ''}`} />
                                            </div>
                                            <div className="text-xs font-medium text-midnight/70 mt-1">
                                                🔥 {t.reward.payOnly} <span className="line-through opacity-60">1200</span> <span className="font-extrabold text-midnight">900 {t.reward.egp}</span>
                                            </div>
                                        </div>
                                        {/* Shine effect */}
                                        <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[100%] transition-all duration-700 ease-in-out"></div>
                                    </button>

                                    <button className="w-full bg-white/5 hover:bg-white/10 text-gray-300 font-medium py-3.5 px-6 rounded-xl border border-white/10 transition-all active:scale-[0.98] text-sm group">
                                        <span className="group-hover:text-white transition-colors">{t.reward.withdraw}</span>
                                        <span className="block text-[10px] text-gray-500 font-normal mt-1 flex items-center justify-center gap-1">
                                            <Clock size={10} />
                                            {t.reward.availableAfter}
                                        </span>
                                    </button>
                                </motion.div>
                            </div>

                            {/* Secondary Motivation - High Impact Redesign */}
                            <AnimatePresence>
                                {showSecondary && (
                                    <motion.div
                                        key="secondary-invite"
                                        initial={{ height: 0, opacity: 0, scale: 0.9 }}
                                        animate={{ height: "auto", opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.5, ease: "easeOut" }}
                                        className="relative overflow-hidden"
                                    >
                                        {/* Glowing Separator */}
                                        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent my-2" />

                                        <div className="bg-gradient-to-b from-blue-900/20 to-black/40 p-8 pt-6 relative">
                                            {/* Ambient Glow */}
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />

                                            <div className="relative z-10">
                                                <div className="flex flex-col items-center mb-0">
                                                    <motion.div
                                                        animate={{ y: [0, -5, 0] }}
                                                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                                        className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-500/30 mb-4 ring-1 ring-white/20"
                                                    >
                                                        <TrendingUp size={28} strokeWidth={2.5} />
                                                    </motion.div>

                                                    <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                                                        {t.reward.dontStop}
                                                    </h3>
                                                    <p className="text-gray-300 text-base">
                                                        {t.reward.inviteOneMore} <br />
                                                        <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-200 to-gold drop-shadow-sm block mt-1">
                                                            {t.reward.another} 300 {t.reward.egp}
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <Footer />
        </main >
    );
}
