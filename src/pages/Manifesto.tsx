import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { motion } from "framer-motion";

const Manifesto = () => (
  <>
    <Navbar />
    <section className="min-h-screen pt-32 pb-24 px-4 bg-background">
      <div className="max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-6xl font-black uppercase tracking-widest text-foreground mb-8"
        >
          NOSSO <span className="text-primary">MANIFESTO.</span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="space-y-6 text-lg text-muted-foreground leading-relaxed"
        >
          <p>
            Acreditamos que performance não é sorte. É processo, disciplina e inteligência aplicada.
          </p>
          <p>
            Cada negócio tem um potencial bruto. Nosso trabalho é lapidá-lo com estratégia,
            dados e execução implacável.
          </p>
          <p>
            Não prometemos milagres. Entregamos máquinas de resultado.
          </p>
          <p className="text-primary font-bold uppercase tracking-wider">
            — Novo Flow Performance
          </p>
        </motion.div>
      </div>
    </section>
    <Footer />
    <WhatsAppButton />
  </>
);

export default Manifesto;
