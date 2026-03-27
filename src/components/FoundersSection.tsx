import { motion } from "framer-motion";
import marcos from "@/assets/marcos.png";
import gideon from "@/assets/gideon.png";
import guilherme from "@/assets/guilherme.png";

const founders = [
  {
    name: "MARCOS",
    role: "ESTRATEGISTA DIGITAL E GESTOR CRIATIVO",
    bio: "Estrategista Digital e Gestor Criativo especialista em arquitetura de funis de conversão e inteligência de vendas.",
    img: marcos
  },
  {
    name: "GIDEÃO",
    role: "GROWTH & PERFORMANCE",
    bio: "Especialista em Growth e Performance. Background na Papapá (maior empresa de alimentos para bebês da América Latina) e Conquer. Mais de R$ 15 milhões em faturamento gerados.",
    img: gideon
  },
  {
    name: "GUILHERME",
    role: "DIREÇÃO COMERCIAL",
    bio: "Diretor Comercial com mais de 15 anos de experiência e background na Conquer. Responsável direto por gerar mais de R$ 20 milhões em vendas de alto valor.",
    img: guilherme
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20
    },
  },
};

const FoundersSection = () => (
  <section id="fundadores" className="py-24 sm:py-32 bg-black overflow-hidden relative">
    <div className="absolute inset-0 grid-bg opacity-10 -z-10" />
    <div className="max-w-7xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-24"
      >
        <span className="text-primary font-heading font-black tracking-[0.4em] text-[10px] uppercase">
          Estrategistas vindos de grandes operações de escala
        </span>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight text-white mt-6">
          ARQUITETOS DE <span className="text-primary">ELITE.</span>
        </h2>
        <div className="mt-8 w-24 h-1 bg-primary mx-auto rounded-full shadow-[0_0_20px_rgba(34,197,94,0.5)]" />
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {founders.map((f, i) => (
          <motion.div
            key={f.name}
            variants={cardVariants}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden mb-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 aspect-[4/5] transition-all duration-700 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] group-hover:-translate-y-2">
              <img
                src={f.img}
                alt={f.name}
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-1000"
              />

              {/* Bio Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white/80 text-sm leading-relaxed font-medium">
                    {f.bio}
                  </p>
                </div>
              </div>

              {/* Scanline effect on hover */}
              <div className="scanline opacity-0 group-hover:opacity-20" />
            </div>

            <div className="text-center px-4">
              <span className="text-primary font-heading font-bold text-[10px] tracking-[0.3em] uppercase opacity-90 block mb-3">
                {f.role}
              </span>
              <h3 className="text-3xl font-heading font-black text-white tracking-tight">
                {f.name}
              </h3>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default FoundersSection;
