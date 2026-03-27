import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const FluidGlassNav = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { label: 'FUNDADORES', link: '#fundadores' },
        { label: 'MANIFESTO', link: '/manifesto' },
        { label: 'ATIVAR MINHA MÁQUINA', link: 'https://form.respondi.app/lDg0Bifo', external: true }
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-[100] px-4 py-4 sm:px-8">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <motion.a
                    href="/"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="z-[110]"
                >
                    <img src={logo} alt="Novo Flow" className="h-12 sm:h-16 md:h-24 brightness-0 invert transition-all duration-300" />
                </motion.a>

                {/* Desktop Nav - Floating Glass Bar */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={`hidden md:flex items-center gap-2 p-1.5 rounded-full border border-white/10 transition-all duration-500 ${scrolled ? "bg-black/60 backdrop-blur-2xl shadow-2xl shadow-primary/5" : "bg-white/5 backdrop-blur-md"
                        }`}
                >
                    {navItems.map((item, idx) => (
                        <a
                            key={item.label}
                            href={item.link}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noopener noreferrer" : undefined}
                            className="relative px-6 py-2.5 rounded-full text-[10px] font-heading font-black tracking-[0.2em] text-white/70 hover:text-white transition-colors group overflow-hidden"
                        >
                            <span className="relative z-10">{item.label}</span>
                            {/* Fluid Hover Effect */}
                            <motion.div
                                className="absolute inset-0 bg-primary/20 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full blur-xl"
                                style={{ transformOrigin: "center" }}
                            />
                            <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/40 rounded-full transition-colors duration-500" />
                        </a>
                    ))}
                </motion.div>

                {/* Mobile Toggle */}
                <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden z-[110] p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white"
                >
                    {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-0 left-0 w-full bg-black/95 backdrop-blur-3xl border-b border-primary/20 px-6 pt-24 pb-12 z-[105] flex flex-col gap-6"
                    >
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.link}
                                onClick={() => setMobileOpen(false)}
                                className="text-xl font-heading font-black tracking-widest text-white hover:text-primary transition-colors flex items-center justify-between group"
                            >
                                {item.label}
                                <div className="h-px w-0 group-hover:w-12 bg-primary transition-all duration-300" />
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default FluidGlassNav;
