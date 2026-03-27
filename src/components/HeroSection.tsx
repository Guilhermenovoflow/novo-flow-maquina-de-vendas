import { motion } from "framer-motion";
import { SplitText } from "./animations/SplitText";
import { ShinyText } from "./animations/ShinyText";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
    {/* Background layers */}
    <div className="absolute inset-0 bg-black" />
    <div className="absolute inset-0 grid-bg opacity-50" />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
    <div className="scanline" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 mb-10 rounded-full bg-primary/5 border border-primary/20 text-primary text-[10px] font-heading font-black tracking-[0.4em] uppercase"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        <ShinyText text="Sistemas de Performance Digital" />
      </motion.div>

      <h1 className="text-6xl sm:text-8xl md:text-[10rem] font-heading font-black tracking-tighter text-white leading-[0.9] uppercase">
        <SplitText text="MÁQUINA DE" /> <br />
        <span className="text-primary tracking-[-0.05em] inline-block mt-2">
          <SplitText text="PERFORMANCE" delay={0.4} />
        </span>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-12 text-lg sm:text-2xl text-white/50 max-w-2xl mx-auto font-body font-light leading-relaxed tracking-wide"
      >
        Construímos infraestruturas de escala com inteligência de dados de elite.
        Seu negócio não precisa de sorte, precisa de <span className="text-white font-medium">processo.</span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-16"
      >
        <a
          href="https://form.respondi.app/lDg0Bifo"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center justify-center bg-primary text-black font-heading font-black text-sm uppercase tracking-[0.2em] px-16 py-7 overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(34,197,94,0.4)]"
        >
          <span className="relative z-10">ATIVAR AGORA</span>
          <div className="absolute inset-x-0 bottom-0 h-1 bg-black/20 group-hover:h-full transition-all duration-300" />
        </a>
      </motion.div>
    </div>

    {/* Decorative side text */}
    <div className="absolute bottom-10 left-10 hidden xl:block">
      <p className="text-[10px] font-heading font-black text-white/10 tracking-[1em] uppercase vertical-text transform rotate-180">
        SYSTEM.UPGRADE.2024
      </p>
    </div>
  </section>
);

export default HeroSection;
