import { Zap, Eye, Monitor } from "lucide-react";

export const CircleWhySection = () => {
  return (
    <section className="bg-[#E6F0F8] py-20 px-6">
      <div className="max-w-5xl mx-auto space-y-8 text-center text-[#001F4E]">
        <h2 className="text-4xl font-extrabold tracking-tight relative inline-block">
          Círculo Dourado
          <span className="block h-1 w-24 bg-[#fcbc88] rounded mt-2 mx-auto"></span>
        </h2>
        <p className="text-lg max-w-3xl mx-auto text-gray-700">
          A razão pela qual nosso projeto existe e como ele transforma a
          segurança no trabalho.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
          <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-lg transition-shadow duration-300 cursor-default">
            <Zap className="mx-auto mb-4 text-[#001f4e]" size={40} />
            <h3 className="text-2xl font-semibold mb-3">Por quê?</h3>
            <p className="text-gray-700 leading-relaxed">
              Salvar vidas por meio da tecnologia, prevenindo acidentes com IA.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-lg transition-shadow duration-300 cursor-default">
            <Eye className="mx-auto mb-4 text-[#001f4e]" size={40} />
            <h3 className="text-2xl font-semibold mb-3">Como?</h3>
            <p className="text-gray-700 leading-relaxed">
              Detectando EPIs em tempo real com Visão Computacional e alertas
              inteligentes.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-lg transition-shadow duration-300 cursor-default">
            <Monitor className="mx-auto mb-4 text-[#001f4e]" size={40} />
            <h3 className="text-2xl font-semibold mb-3">O quê?</h3>
            <p className="text-gray-700 leading-relaxed">
              Sistema web completo com upload, webcam, relatórios e interface
              intuitiva.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
