
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Rocket, 
  MessageSquare, 
  Users, 
  ShieldCheck, 
  TrendingUp, 
  Timer, 
  ArrowRight, 
  ChevronRight,
  Zap,
  DollarSign,
  Play
} from 'lucide-react';

export const UpsellSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 9, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return { minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center py-12 px-4 md:px-8">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -z-10" />

      {/* Warning/Wait Bar */}
      <div className="w-full max-w-4xl bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl py-3 px-6 mb-12 flex items-center justify-center gap-3 animate-pulse">
        <Timer size={20} />
        <span className="font-bold text-xs sm:text-sm md:text-base uppercase tracking-wider text-center">
          Espere! Sua compra principal está sendo processada... Veja essa oferta única!
        </span>
      </div>

      {/* Main Content Card */}
      <div className="w-full max-w-6xl glass-effect rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 shadow-2xl relative overflow-hidden">
        
        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <Zap size={14} fill="currentColor" /> Oferta Exclusiva
          </span>
          <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <Users size={14} fill="currentColor" /> White Label (Sua Marca)
          </span>
        </div>

        {/* Headline */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-montserrat font-black leading-tight mb-6 bg-gradient-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent">
            QUER O MEU SISTEMA DE <br className="hidden md:block" />
            <span className="text-emerald-500">R$ 537.812,71</span> DE LUCRO?
          </h1>
          <p className="text-gray-400 text-sm md:text-xl max-w-3xl mx-auto leading-relaxed">
            Assista ao vídeo abaixo para entender como você pode ser dono da minha maior fonte de renda recorrente por um valor simbólico.
          </p>
        </div>

        {/* Centralized Video Content */}
        <div className="flex flex-col items-center mb-16">
          <div className="w-full max-w-4xl relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-2xl md:rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-black rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 aspect-video shadow-2xl">
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/7RJ6ztnZhyg?rel=0&showinfo=0&autoplay=0" 
                title="Vídeo de Vendas Automação"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            
            {/* Visual Indicator below video */}
            <div className="mt-4 flex items-center justify-center gap-4 text-emerald-400/60 font-bold text-[10px] uppercase tracking-widest">
              <span className="w-8 md:w-12 h-[1px] bg-emerald-500/20"></span>
              <span className="flex items-center gap-2"><Play size={12} fill="currentColor" /> Assista ao vídeo de apresentação</span>
              <span className="w-8 md:w-12 h-[1px] bg-emerald-500/20"></span>
            </div>
          </div>

          {/* Features List Below Video */}
          <div className="w-full max-w-5xl mt-16 space-y-8">
            <div className="text-center">
              <h3 className="text-xl md:text-3xl font-bold font-montserrat mb-4 flex items-center justify-center gap-3 text-emerald-400 uppercase tracking-tighter">
                <Rocket className="text-emerald-500 shrink-0" size={28} /> 
                O QUE VOCÊ LEVA AGORA:
              </h3>
              <div className="w-16 md:w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {[
                { title: "Multiatendimento via WhatsApp", desc: "Vários atendentes em um único número oficial." },
                { title: "Chatbots & Fluxos Inteligentes", desc: "Vendas automáticas 24 horas por dia." },
                { title: "Direitos de Revenda White Label", desc: "Sua marca, seu logo, seu lucro 100%." },
                { title: "Dashboard de Gestão de SaaS", desc: "Controle faturamento e assinantes com 1 clique." },
                { title: "Material de Apoio & Aulas", desc: "Tudo pronto para você configurar e começar." },
                { title: "Instalação em 5 minutos", desc: "Sem códigos complicados, tudo pronto para rodar." }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col gap-3 p-5 md:p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all group">
                  <div className="bg-emerald-500/10 text-emerald-500 p-2.5 md:p-3 rounded-xl w-fit group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                    <CheckCircle2 size={20} className="md:size-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-50 text-base md:text-lg mb-1">{item.title}</h4>
                    <p className="text-xs md:text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="bg-gradient-to-b from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12 hidden md:block">
             <DollarSign size={180} className="text-emerald-500" />
          </div>
          
          <p className="text-gray-500 line-through text-base md:text-xl mb-1 font-medium uppercase tracking-widest">De R$ 997,00</p>
          <div className="flex flex-col items-center justify-center gap-0 md:gap-4 mb-2">
             <span className="text-lg md:text-2xl font-bold text-emerald-500 uppercase tracking-tighter">Acesso imediato por</span>
             <h2 className="text-5xl md:text-8xl font-black font-montserrat text-white tracking-tighter leading-none py-2">R$ 19,90</h2>
          </div>
          <p className="text-emerald-400 font-bold mb-8 uppercase text-[10px] md:text-sm tracking-widest animate-pulse">
            TAXA ÚNICA • ACESSO VITALÍCIO
          </p>

          <a 
            href="https://go.perfectpay.com.br/PPU38COUGTE/?upsell=true"
            className="group relative w-full max-w-2xl mx-auto flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-sm sm:text-lg md:text-2xl py-4 md:py-6 px-4 rounded-xl md:rounded-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-[0_15px_40px_rgba(16,185,129,0.4)] active:scale-95 text-center"
          >
            <span className="uppercase">SIM! QUERO SER DONO DESSE SISTEMA AGORA</span>
            <ArrowRight className="group-hover:translate-x-2 transition-transform hidden md:block" size={28} />
          </a>
          
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:gap-6 text-gray-400 text-[9px] md:text-xs font-bold uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald-500 shrink-0" /> Transação Segura</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500 shrink-0" /> Garantia Incondicional</span>
            <span className="flex items-center gap-1.5"><TrendingUp size={14} className="text-emerald-500 shrink-0" /> Lucro Imediato</span>
          </div>

          {/* Countdown Footer inside Box */}
          <div className="mt-10 pt-8 border-t border-emerald-500/10 flex flex-col md:flex-row items-center justify-center gap-4">
            <span className="text-gray-400 uppercase text-[9px] font-black tracking-[0.2em]">Oferta expira em:</span>
            <div className="flex gap-3 text-emerald-400 font-mono text-2xl md:text-3xl font-black">
              <div className="flex flex-col items-center">
                <span>00</span>
                <span className="text-[8px] opacity-40">HORAS</span>
              </div>
              <span className="opacity-30 pt-1">:</span>
              <div className="flex flex-col items-center">
                <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[8px] opacity-40">MINS</span>
              </div>
              <span className="opacity-30 pt-1">:</span>
              <div className="flex flex-col items-center">
                <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[8px] opacity-40">SEGS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Refuse Link with URL */}
        <div className="mt-12 text-center">
          <a 
            href="https://nilsonrodrigues.shop/nexfy/?utm_source=pvobrigadosistemaslucrativo"
            className="text-white hover:text-white/70 text-[10px] md:text-xs font-bold underline underline-offset-4 transition-all hover:tracking-wider px-4 inline-block opacity-40 hover:opacity-100"
          >
            NÃO, EU NÃO QUERO LUCRO RECORRENTE E PREFIRO PERDER ESSA CHANCE ÚNICA
          </a>
        </div>
      </div>

      {/* Trust Badges Footer */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 opacity-20 grayscale hover:grayscale-0 transition-all max-w-4xl w-full">
        <div className="flex flex-col items-center gap-2">
           <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
             <ShieldCheck size={20} />
           </div>
           <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-center">Checkout Blindado</span>
        </div>
        <div className="flex flex-col items-center gap-2">
           <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
             <CheckCircle2 size={20} />
           </div>
           <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-center">Satisfação Garantida</span>
        </div>
        <div className="flex flex-col items-center gap-2">
           <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
             <MessageSquare size={20} />
           </div>
           <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-center">Suporte Especializado</span>
        </div>
        <div className="flex flex-col items-center gap-2">
           <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
             <Zap size={20} />
           </div>
           <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-center">Entrega Automática</span>
        </div>
      </div>

      <footer className="mt-16 text-gray-700 text-[9px] md:text-[10px] text-center border-t border-white/5 pt-12 w-full max-w-4xl leading-relaxed uppercase tracking-widest font-bold">
        © 2026 - Nilson Rodrigues • Desenvolvedor FullStack.<br/>
        Essa oferta é válida apenas para esta sessão. Ao sair, o preço retornará para R$ 997,00.
      </footer>
    </section>
  );
};
