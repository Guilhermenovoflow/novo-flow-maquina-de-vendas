import { motion } from "framer-motion";
import { Shield, Star, Zap, Target } from "lucide-react";
import MagicRings from "./animations/MagicRings";

const weeks = [
  {
    week: "SEMANA 1",
    title: "ESTRUTURA DE AUTORIDADE",
    desc: "Inteligência Local & Configuração de Base.",
    icon: Shield,
  },
  {
    week: "SEMANA 2",
    title: "REPUTAÇÃO E PRESENÇA",
    desc: "Prova Social & Otimização da Casa Digital.",
    icon: Star,
  },
  {
    week: "SEMANA 3",
    title: "ENGAJAMENTO E TRAÇÃO",
    desc: "Manutenção Ativa & Construção de Desejo.",
    icon: Zap,
  },
  {
    week: "SEMANA 4",
    title: "PERFORMANCE FINAL",
    desc: "Máxima Conversão & Análise de Resultados.",
    icon: Target,
  },
];

const TimelineSection = () => (
  <section className="py-24 sm:py-32 bg-black relative overflow-hidden">
    <div className="absolute inset-0 opacity-80 z-0">
      <MagicRings
        color="#007025"
        colorTwo="#00fa04"
        ringCount={8}
        lineThickness={1}
        speed={1.4}
        attenuation={6.5}
        radiusStep={0.15}
        noiseAmount={0}
        followMouse={true}
        clickBurst={true}
        parallax={0.025}
      />
    </div>
    <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none z-10" />
    <div className="max-w-6xl mx-auto px-4 relative z-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-28"
      >
        <span className="text-primary font-heading font-black tracking-[0.4em] text-[10px] uppercase mb-4 block">
          Fluxo de Trabalho
        </span>
        <h2 className="text-4xl sm:text-7xl font-heading font-black tracking-tight text-white leading-[1.05]">
          A IMPLANTAÇÃO QUE GERA{" "}
          <span className="text-primary">TRAÇÃO.</span>
        </h2>
        <div className="mt-8 w-32 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto rounded-full shadow-[0_0_20px_rgba(34,197,94,0.8)]" />
      </motion.div>

      <div className="relative">
        <div className="absolute left-[23px] sm:left-1/2 top-6 bottom-6 w-px bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0 hidden sm:block shadow-[0_0_15px_rgba(34,197,94,0.5)]" />

        <div className="space-y-24">
          {weeks.map((w, i) => {
            const Icon = w.icon;
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={w.week}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                className={`flex flex-col sm:flex-row items-center gap-12 md:gap-24 group ${isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
              >
                <div className={`flex-1 w-full ${isLeft ? "sm:text-right" : "sm:text-left"}`}>
                  <div className={`flex flex-col bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] group-hover:-translate-y-2 ${isLeft ? "sm:items-end text-right" : "sm:items-start text-left"}`}>
                    <span className="text-primary font-heading font-black text-[10px] tracking-[0.2em] mb-4 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full">
                      {w.week}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-heading font-black text-white mb-4 tracking-tight">
                      {w.title}
                    </h3>
                    <p className="text-white/60 text-lg font-body leading-relaxed max-w-sm">
                      {w.desc}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex-shrink-0 w-14 h-14 rounded-2xl bg-primary flex items-center justify-center hard-shadow group-hover:scale-125 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.8)]">
                  <Icon className="w-7 h-7 text-black group-hover:scale-110 transition-transform" />
                </div>

                <div className="flex-1 hidden sm:block" />
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-32 bg-black/50 backdrop-blur-md border border-primary/40 rounded-3xl p-12 sm:p-20 text-center relative overflow-hidden group hover:scale-[1.02] transition-all duration-700 shadow-[0_0_40px_rgba(34,197,94,0.1)] hover:shadow-[0_0_60px_rgba(34,197,94,0.25)]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -translate-x-full group-hover:translate-x-full ease-in-out" />
        <p className="text-xl sm:text-4xl font-heading font-black uppercase tracking-[0.2em] relative z-10 leading-tight text-white">
          APÓS 30 DIAS: <span className="text-primary">3 MESES DE MANUTENÇÃO</span> + TRÁFEGO COM FOCO EM ROI.
        </p>
      </motion.div>
    </div>
  </section>
);

export default TimelineSection;
