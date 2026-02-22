import { motion } from 'framer-motion';
import { Gavel, FileText, CheckSquare, CreditCard, Moon, Sun } from 'lucide-react';
import FloatingCard from './FloatingCard';
import JohnDoeCard from './JohnDoeCard';

interface HeroSectionProps {
    dark: boolean;
    setDark: (v: boolean) => void;
}

export default function HeroSection({ dark, setDark }: HeroSectionProps) {
    return (
        <section className="
      relative min-h-screen overflow-hidden
      bg-[#EEF0FB] dark:bg-[#12131a]
      flex flex-col
    ">
            {/* ── Navbar ──────────────────────────────────── */}
            <header className="relative z-20 flex items-center justify-between px-8 py-5 max-w-7xl mx-auto w-full">
                <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-brand-blue flex items-center justify-center">
                        <Gavel size={16} className="text-white" />
                    </span>
                    <span className="font-extrabold text-xl tracking-tight text-brand-dark dark:text-white">
                        MedSync<span className="text-brand-blue">Legal</span>
                    </span>
                </div>

                <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-brand-dark/70 dark:text-white/60">
                    <a href="#" className="hover:text-brand-blue transition-colors">Home</a>
                    <a href="#" className="hover:text-brand-blue transition-colors">Features</a>
                    <a href="#" className="hover:text-brand-blue transition-colors">Pricing</a>
                    <a href="#" className="hover:text-brand-blue transition-colors">About</a>
                </nav>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setDark(!dark)}
                        aria-label="Toggle dark mode"
                        className="w-9 h-9 rounded-full flex items-center justify-center border border-brand-dark/20 dark:border-white/20 hover:bg-white/40 dark:hover:bg-white/10 transition-colors text-brand-dark dark:text-white"
                    >
                        {dark ? <Sun size={16} /> : <Moon size={16} />}
                    </button>
                    <button className="hidden md:inline-flex px-4 py-2 rounded-full bg-brand-blue text-white text-sm font-semibold shadow-md hover:bg-brand-blue/90 transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0">
                        Get Started
                    </button>
                </div>
            </header>

            {/* ── Blurred background blobs ─────────────────── */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                {/* Top-left blob */}
                <div className="
          absolute -top-16 -left-20 w-72 h-72
          bg-[#c7cfee]/60 dark:bg-brand-blue/10
          rounded-[60%_40%_70%_30%/50%_60%_40%_60%]
          animate-blob
          blur-sm
        " />
                {/* Middle-right blob */}
                <div className="
          absolute top-1/2 -right-24 w-80 h-52
          bg-[#d4d9f0]/50 dark:bg-indigo-900/20
          rounded-[40%_60%_30%_70%/60%_40%_60%_40%]
          animate-blob
          blur-sm
          [animation-delay:3s]
        " />
                {/* Bottom blob */}
                <div className="
          absolute -bottom-10 left-1/4 w-96 h-40
          bg-[#dde1f5]/40 dark:bg-brand-blue/10
          rounded-[50%_50%_40%_60%/40%_60%_50%_50%]
          animate-blob
          blur-sm
          [animation-delay:6s]
        " />
                {/* Extra pill accents (static) */}
                <div className="absolute top-8 right-28 w-28 h-10 rounded-full bg-[#d8dcf0]/70 dark:bg-white/5 blur-sm" />
                <div className="absolute top-24 right-8 w-20 h-7 rounded-full bg-[#d0d5ed]/60 dark:bg-white/5 blur-sm" />
            </div>

            {/* ── Main hero content ────────────────────────── */}
            <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-8 py-12 md:py-0">
                <div className="flex flex-col md:flex-row items-center w-full gap-10 md:gap-0">

                    {/* Left – Textual content */}
                    <motion.div
                        className="flex-1 flex flex-col gap-6 max-w-lg"
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.12] text-[#5a6080] dark:text-slate-200">
                            A single platform to{' '}
                            <span className="font-extrabold text-[#2B2D42] dark:text-white">manage</span>{' '}
                            every part of your{' '}
                            <span className="font-extrabold text-[#2B2D42] dark:text-white">legal work</span>
                        </h1>

                        <p className="text-sm md:text-base text-[#6b7280] dark:text-slate-400 max-w-sm leading-relaxed">
                            Track matters, coordinate schedules, manage clients, centralize documents, and handle
                            communication&nbsp;–&nbsp;all in one system.
                        </p>

                        <div className="flex flex-wrap gap-3 mt-2">
                            <motion.button
                                whileHover={{ scale: 1.04, boxShadow: '0 8px 24px rgba(79,110,247,0.35)' }}
                                whileTap={{ scale: 0.97 }}
                                className="px-6 py-3 rounded-full bg-brand-blue text-white font-semibold text-sm shadow-md transition-all"
                            >
                                Start free trial
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.97 }}
                                className="px-6 py-3 rounded-full border border-brand-dark/20 dark:border-white/20 text-brand-dark dark:text-white font-semibold text-sm hover:bg-white/50 dark:hover:bg-white/10 transition-all"
                            >
                                See how it works
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* Right – Floating elements */}
                    <div className="flex-1 relative min-h-[360px] md:min-h-[420px] hidden sm:block">

                        {/* Billing pill – top center-right, rotated slightly left */}
                        <div className="absolute top-4 left-[45%] animate-float2">
                            <FloatingCard
                                color="blue"
                                rotation={-6}
                                icon={CreditCard}
                                label="Billing"
                                delay={0.2}
                            />
                        </div>

                        {/* Matters pill – middle-left, rotated right */}
                        <div className="absolute top-[38%] left-[0%] animate-float1">
                            <FloatingCard
                                color="orange"
                                rotation={8}
                                icon={Gavel}
                                label="Matters"
                                delay={0.4}
                            />
                        </div>

                        {/* John Doe card – middle center */}
                        <div className="absolute top-[35%] left-[45%] animate-float3">
                            <JohnDoeCard rotation={-2} delay={0.5} />
                        </div>

                        {/* Tasks pill – bottom left */}
                        <div className="absolute bottom-8 left-[10%] animate-float4">
                            <FloatingCard
                                color="dark"
                                rotation={-4}
                                icon={CheckSquare}
                                label="Tasks"
                                delay={0.6}
                            />
                        </div>

                        {/* Documents pill – bottom right */}
                        <div className="absolute bottom-4 right-[2%] animate-float5">
                            <FloatingCard
                                color="dark"
                                rotation={5}
                                icon={FileText}
                                label="Documents"
                                delay={0.7}
                            />
                        </div>
                    </div>

                    {/* Mobile: simplified grid of pills */}
                    <div className="sm:hidden flex flex-wrap gap-3 mt-4 justify-center">
                        <FloatingCard color="blue" rotation={0} icon={CreditCard} label="Billing" delay={0.1} />
                        <FloatingCard color="orange" rotation={0} icon={Gavel} label="Matters" delay={0.2} />
                        <FloatingCard color="dark" rotation={0} icon={CheckSquare} label="Tasks" delay={0.3} />
                        <FloatingCard color="dark" rotation={0} icon={FileText} label="Documents" delay={0.4} />
                        <JohnDoeCard rotation={0} delay={0.5} />
                    </div>

                </div>
            </div>

            {/* ── Bottom trust bar ────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="relative z-10 flex items-center justify-center gap-8 px-8 pb-10 flex-wrap"
            >
                {['500+ Law Firms', '99.9% Uptime', 'SOC 2 Compliant', '24/7 Support'].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-brand-dark/50 dark:text-white/40 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-blue/60 inline-block" />
                        {item}
                    </div>
                ))}
            </motion.div>
        </section>
    );
}
