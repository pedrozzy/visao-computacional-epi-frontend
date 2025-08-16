import {
  Brain,
  Camera,
  ShieldCheck,
  Settings2,
  PencilRuler,
} from "lucide-react";
import { FeatureCard } from "@/components/feature-card";

export const FeaturesSection = () => {
  return (
    <section className="features-section py-24 px-6 bg-[#E6F0F8] text-[#001F4E]">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="flex justify-center items-center gap-3">
            <Settings2 className="text-[#005DAA]" size={28} />
            <h2 className="text-4xl font-extrabold">Funcionalidades</h2>
          </div>
          <span className="block h-1 w-24 bg-[#fcbc88] rounded mx-auto"></span>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Um sistema robusto de detecção de EPIs com inteligência artificial,
            visão computacional e dados personalizados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <FeatureCard
            icon={PencilRuler}
            title="Dataset Personalizado com CVAT"
            desc="Utilizamos o CVAT localmente para anotar imagens reais, sem depender de serviços pagos como o Roboflow."
          />
          <FeatureCard
            icon={Brain}
            title="Modelo IA YOLOv8 Treinado"
            desc="Modelo treinado especificamente para detectar capacetes e pessoas em cenários reais com alta precisão."
          />
          <FeatureCard
            icon={Camera}
            title="Detecção ao Vivo"
            desc="Suporte a câmera em tempo real, com detecção contínua de EPIs durante a operação."
          />
          <FeatureCard
            icon={ShieldCheck}
            title="Segurança em Primeiro Lugar"
            desc="Indicado para ambientes industriais, obras, portos e locais que exigem monitoramento rigoroso de EPIs."
          />
        </div>
      </div>
    </section>
  );
};
