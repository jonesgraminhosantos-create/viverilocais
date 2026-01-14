
import React from 'react';
import { CheckCircle2, TrendingUp, Users, Award, ArrowRight } from 'lucide-react';

interface BusinessPitchProps {
  onStart?: () => void;
}

export const BusinessPitch: React.FC<BusinessPitchProps> = ({ onStart }) => {
  return (
    <div className="animate-in fade-in duration-1000">
      {/* ABERTURA */}
      <section className="mb-20 text-center">
        <h2 className="text-4xl font-light serif leading-tight mb-8">
          "Hoje, as pessoas não buscam <br />
          apenas um local, mas <span className="font-bold italic underline decoration-neutral-100 underline-offset-8">uma experiência.</span>"
        </h2>
        <div className="w-16 h-0.5 bg-neutral-200 mx-auto mb-10"></div>
        <p className="text-neutral-500 font-light max-w-xs mx-auto leading-relaxed italic text-sm">
          O Vivere nasceu para dar palco à excelência e autenticidade da Serra Gaúcha.
        </p>
      </section>

      {/* PROBLEMA & SOLUÇÃO */}
      <section className="space-y-16 mb-24">
        <div className="bg-neutral-50/50 p-10 rounded-[48px] border border-neutral-100 relative overflow-hidden group">
          <div className="absolute -right-8 -top-8 w-24 h-24 bg-neutral-100/50 rounded-full group-hover:scale-150 transition-transform duration-1000" />
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold mb-5">O Cenário Atual</h4>
          <h3 className="text-2xl font-bold serif mb-5 text-neutral-900 leading-snug">Visibilidade não é o mesmo que Posicionamento.</h3>
          <p className="text-neutral-600 font-light leading-relaxed">
            Muitos lugares excepcionais passam despercebidos. O ruído digital massificado dilui a identidade de quem respira dedicação.
          </p>
        </div>

        <div className="p-10 bg-white border border-neutral-50 rounded-[48px] shadow-sm">
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold mb-5">Nossa Proposta</h4>
          <h3 className="text-2xl font-bold serif mb-5 text-neutral-900 leading-snug">Conectando desejos a destinos.</h3>
          <p className="text-neutral-600 font-light leading-relaxed">
            Somos a curadoria definitiva. Conectamos seu negócio a um público que busca o <span className="italic font-medium text-neutral-900">storytelling</span>, a estética e a alma de cada local.
          </p>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="mb-24 px-4">
        <h3 className="text-2xl font-bold serif mb-12 text-center">Por que ser um parceiro Vivere?</h3>
        <div className="grid gap-10">
          <PitchFeature 
            icon={<Award className="text-neutral-900" size={24} />}
            title="Curadoria com Alma"
            description="Não somos um guia comum. Selecionamos apenas locais que elevam o padrão de hospitalidade da região."
          />
          <PitchFeature 
            icon={<Users className="text-neutral-900" size={24} />}
            title="Público de Valor"
            description="Atraia visitantes que entendem a sofisticação do seu serviço e estão dispostos a investir em qualidade."
          />
          <PitchFeature 
            icon={<TrendingUp className="text-neutral-900" size={24} />}
            title="Posicionamento Elite"
            description="Estar no Vivere funciona como um selo de aprovação premium, elevando a percepção da sua marca."
          />
        </div>
      </section>

      {/* CTA INTERMEDIÁRIO */}
      <div className="bg-neutral-900 text-white p-12 rounded-[56px] mb-20 text-center shadow-2xl shadow-neutral-200 relative overflow-hidden">
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <h3 className="text-3xl font-bold serif mb-5 relative z-10 leading-tight">Sua história merece o palco certo.</h3>
        <p className="text-white/60 text-sm font-light mb-10 relative z-10 px-4">
          Una-se à rede mais exclusiva do Sul e destaque-se para quem realmente importa.
        </p>
        <button 
          onClick={onStart}
          className="flex items-center gap-3 bg-white text-neutral-900 px-10 py-5 rounded-2xl font-bold mx-auto hover:bg-neutral-100 transition-all active:scale-95 shadow-lg shadow-black/10 relative z-10"
        >
          Conhecer Planos
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

const PitchFeature: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="flex gap-6 items-start">
    <div className="shrink-0 p-5 bg-white border border-neutral-100 rounded-[24px] shadow-sm flex items-center justify-center">
      {icon}
    </div>
    <div>
      <h4 className="text-lg font-bold serif mb-2 text-neutral-900">{title}</h4>
      <p className="text-sm text-neutral-500 font-light leading-relaxed">{description}</p>
    </div>
  </div>
);
