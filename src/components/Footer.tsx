import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-black border-t border-primary/20 py-24 relative overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-5 -z-10" />
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

    <div className="relative z-10 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-24">
        {/* Logo and About */}
        <div className="md:col-span-1">
          <img src={logo} alt="Novo Flow" className="h-20 md:h-32 mb-8 brightness-0 invert" />
          <p className="text-white/40 text-base leading-relaxed font-body font-medium">
            Sua máquina de performance digital. Escalamos operações com inteligência e processos de elite.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-primary font-heading font-black text-[10px] tracking-[0.4em] uppercase mb-10">Navegação</h4>
          <ul className="space-y-5 text-sm font-body font-bold text-white/50">
            <li><a href="#fundadores" className="hover:text-primary transition-all duration-300 tracking-widest uppercase hover:tracking-[0.3em]">OS FUNDADORES</a></li>
            <li><a href="/manifesto" className="hover:text-primary transition-all duration-300 tracking-widest uppercase hover:tracking-[0.3em]">NOSSO MANIFESTO</a></li>
            <li><a href="https://instagram.com/novoflowdigital" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-all duration-300 tracking-widest uppercase hover:tracking-[0.3em]">INSTAGRAM</a></li>
            <li><a href="https://share.google/pLLiKYJLPaw2vygw1" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-all duration-300 tracking-widest uppercase hover:tracking-[0.3em]">GOOGLE</a></li>
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="text-primary font-heading font-black text-[10px] tracking-[0.4em] uppercase mb-10">Soluções</h4>
          <ul className="space-y-5 text-sm font-body font-bold text-white/50">
            <li className="cursor-default tracking-widest uppercase hover:text-white transition-colors duration-300">Consultoria de Performance</li>
            <li className="cursor-default tracking-widest uppercase hover:text-white transition-colors duration-300">Implantação Digital</li>
            <li className="cursor-default tracking-widest uppercase hover:text-white transition-colors duration-300">Gestão de Tráfego</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-primary font-heading font-black text-[10px] tracking-[0.4em] uppercase mb-10">Fale Conosco</h4>
          <ul className="space-y-5 text-sm font-body font-bold text-white/50">
            <li>
              <a href="https://wa.me/5541984370981" target="_blank" rel="noopener noreferrer" className="text-2xl font-heading font-black text-white hover:text-primary transition-all duration-300 tracking-tight block hover:-translate-y-1">
                (41) 98437-0981
              </a>
            </li>
            <li className="mt-6">
              <a href="https://form.respondi.app/lDg0Bifo" target="_blank" rel="noopener noreferrer" className="inline-block text-xs font-heading font-black text-black bg-primary px-4 py-3 uppercase tracking-widest hover:brightness-110 hover:scale-105 transition-all duration-300 border border-transparent hover:border-white shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                Ativar Minha Máquina
              </a>
            </li>
            <li className="uppercase tracking-[0.2em] text-[9px] text-white/50 font-black mt-6 block">
              <a href="https://share.google/pLLiKYJLPaw2vygw1" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Curitiba / PR - Brasil</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-body font-black text-white/30 tracking-[0.3em]">
        <span className="uppercase text-center md:text-left">Copyright © 2026 Novo Flow Performance.<br className="md:hidden" /> Todos os direitos reservados.</span>
        <span className="flex items-center gap-2">
          FEITO PARA <span className="text-primary line-through decoration-primary/50 opacity-50 relative group cursor-help"><span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black border border-primary/20 text-white/80 p-1 px-2 rounded text-[8px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Médio não basta</span>MÉDIO</span> <span className="text-primary font-black">ALTA PERFORMANCE</span>
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;
