import { PlayCircle } from "lucide-react";

export const DemoSection = () => {
  return (
    <section className="demo-section py-24 px-4 bg-[#E6F0F8]">
      <div className="max-w-6xl mx-auto text-center space-y-10">
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3 text-[#001F4E]">
            <PlayCircle size={32} className="text-[#005DAA]" />
            <h2 className="text-4xl font-extrabold">Veja o sistema em ação</h2>
          </div>
          <span className="block h-1 w-24 bg-[#fcbc88] rounded mx-auto"></span>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Demonstração da detecção automatizada de EPIs com inteligência
            artificial.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="relative w-full max-w-3xl aspect-video rounded-2xl overflow-hidden shadow-lg group">
            <video
              src="/video/teste2.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-300"
            />
            <div className="absolute top-4 left-4 bg-red-600 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md tracking-wide">
              AO VIVO
            </div>
          </div>
        </div>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          A solução é capaz de detectar capacetes e pessoas em tempo real, e exibindo anotações diretamente na tela.
        </p>
      </div>
    </section>
  );
};
