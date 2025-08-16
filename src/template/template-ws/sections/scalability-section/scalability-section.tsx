import { Expand, Video, BrainCircuit, Layers3 } from "lucide-react";

export const ScalabilitySection = () => {
  return (
    <section className="bg-white text-[#001F4E] py-24 px-6">
      <div className="max-w-6xl mx-auto space-y-12 text-center">
        <div className="space-y-4">
          <div className="flex justify-center items-center gap-3">
            <Expand size={28} className="text-[#005DAA]" />
            <h2 className="text-4xl font-extrabold">
              Escalabilidade e Expansão
            </h2>
          </div>
          <span className="block h-1 w-24 bg-[#00bedd] rounded mx-auto"></span>
        </div>

        <div className="space-y-8 max-w-3xl mx-auto text-lg leading-relaxed text-gray-700 text-justify md:text-center">
          <p>
            A arquitetura da solução permite escalar facilmente para diferentes
            ambientes industriais. Com suporte ao protocolo{" "}
            <strong>RTSP</strong>, é possível conectar diretamente às{" "}
            <strong>câmeras de vigilância</strong> dos terminais para detecção
            em tempo real.
          </p>
          <p>
            Também é possível expandir a detecção para{" "}
            <strong>outros EPIs</strong> e realizar o{" "}
            <strong>treinamento da IA diretamente no dashboard</strong>, usando
            imagens reais do ambiente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 text-left">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <div className="flex items-center gap-3 mb-2">
              <Video size={22} className="text-[#005DAA]" />
              <h3 className="text-xl font-bold">Integração com câmeras</h3>
            </div>
            <p className="text-gray-700 text-sm">
              Compatível com <strong>RTSP</strong>, permite conectar diretamente
              às câmeras de segurança existentes no ambiente industrial.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <div className="flex items-center gap-3 mb-2">
              <BrainCircuit size={22} className="text-[#005DAA]" />
              <h3 className="text-xl font-bold">Treinamento no Dashboard</h3>
            </div>
            <p className="text-gray-700 text-sm">
              Permite <strong>retreinar a IA</strong> com imagens reais do local
              de trabalho, tudo diretamente pelo painel da aplicação.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <div className="flex items-center gap-3 mb-2">
              <Layers3 size={22} className="text-[#005DAA]" />
              <h3 className="text-xl font-bold">Modular e expansível</h3>
            </div>
            <p className="text-gray-700 text-sm">
              A arquitetura modular permite adicionar{" "}
              <strong>novas detecções</strong>, integrações e relatórios
              conforme a necessidade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
