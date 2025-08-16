import Image from "next/image";
import { AlertTriangle } from "lucide-react";

export const ProblemSection = () => {
  return (
    <section className="bg-gray-50 text-[#001F4E] py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-center md:text-left">
          <div className="flex items-center gap-3">
            <AlertTriangle size={32} className="text-[#001F4E]" />
            <h2 className="text-4xl font-extrabold tracking-tight">
              O Problema
            </h2>
          </div>
          <span className="block h-1 w-24 bg-[#00bedd] rounded"></span>
          <p className="text-lg leading-relaxed text-gray-700">
            Acidentes de trabalho continuam sendo uma realidade preocupante.
            Muitos ocorrem por negligência no uso de EPIs ou por falta de
            fiscalização efetiva.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            O monitoramento manual é demorado, sujeito a erros e não garante
            ações em tempo real. Nosso projeto propõe uma abordagem automatizada
            para garantir segurança nas operações.
          </p>
        </div>

        <div className="flex justify-center md:justify-end max-w-full">
          <Image
            src="/img/problem-section/problem-ilustration.png"
            alt="Problema da falta de EPI"
            width={520}
            height={420}
            quality={100}
            style={{ width: "100%", height: "auto" }}
            priority
          />
        </div>
      </div>
    </section>
  );
};
