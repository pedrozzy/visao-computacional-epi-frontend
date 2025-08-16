import Image from "next/image";
import { Network } from "lucide-react";

export const ArchitectureSection = () => {
  return (
    <section className="bg-[#E6F0F8] text-[#001F4E] py-24 px-6">
      <div className="max-w-6xl mx-auto space-y-12 text-center">
        <div className="space-y-4">
          <div className="flex justify-center items-center gap-3">
            <Network size={28} className="text-[#005DAA]" />
            <h2 className="text-4xl font-extrabold">Arquitetura da Solução</h2>
          </div>
          <span className="block h-1 w-24 bg-[#fcbc88] rounded mx-auto"></span>
        </div>

        <p className="max-w-3xl mx-auto text-lg leading-relaxed text-gray-700">
          Utilizamos uma aplicação <strong>Next.js</strong> no front-end
          conectada a uma <strong>API Flask</strong>, que processa imagens com o
          modelo <strong>YOLOv8</strong> treinado no <strong>CVAT</strong>.
          A análise ocorre localmente, garantindo{" "}
          <strong>baixa latência</strong> e resposta em tempo real.
        </p>

        <div className="relative w-full mx-auto aspect-[16/9] rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/img/architeture-section/architeture-section.png"
            alt="Diagrama da arquitetura"
            fill
            quality={100}
            className="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
};
