import { motion } from "framer-motion";

const CtaSection = () => (
  <section className="py-24 sm:py-40 bg-black relative overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-10 -z-10" />
    <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-black to-black -z-10" />

    {/* Scanline overlay */}
    <div className="scanline opacity-10" />

    <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
      <motion.h2
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl sm:text-7xl md:text-8xl font-heading font-black tracking-tighter text-white leading-[1.1]"
      >
        PARE DE JOGAR <br />
        <span className="text-primary italic inline-block drop-shadow-[0_0_20px_rgba(34,197,94,0.3)]">DINHEIRO FORA.</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-10 text-xl sm:text-3xl text-white/60 max-w-3xl mx-auto font-body font-medium leading-relaxed"
      >
        Se você fatura entre R$ 10k e R$ 50k/mês, o <span className="text-white font-bold">Novo Flow</span> é o seu próximo degrau.
        Sua máquina de performance está pronta.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.4 }}
        className="mt-16 inline-block relative group"
      >
        <div className="absolute -inset-2 bg-primary blur opacity-30 group-hover:opacity-60 group-hover:blur-md transition-all duration-500 rounded-sm" />
        <a
          href="https://form.respondi.app/lDg0Bifo"
          target="_blank"
          rel="noopener noreferrer"
          className="relative inline-block bg-primary text-black font-heading font-black text-lg sm:text-xl uppercase tracking-[0.2em] px-12 sm:px-16 py-6 sm:py-7 hover:brightness-110 active:scale-95 transition-all duration-300 cursor-pointer shadow-[0_0_30px_rgba(34,197,94,0.4)] group-hover:shadow-[0_0_50px_rgba(34,197,94,0.8)]"
        >
          ATIVAR MINHA MÁQUINA
        </a>
      </motion.div>
    </div>
  </section>
);

export default CtaSection;
