import { Upload, Cpu, HardHat, Bell } from "lucide-react";

export const HowWorksSection = () => {
  const steps = [
    {
      icon: Upload,
      title: "Envie uma imagem ou vídeo",
    },
    {
      icon: Cpu,
      title: "Modelo IA processa em tempo real",
    },
    {
      icon: HardHat,
      title: "Detecta pessoas e capacetes",
    },
    {
      icon: Bell,
      title: "Gera alertas e relatórios",
    },
  ];

  return (
    <section className="bg-[#E6F0F8] text-[#001F4E] py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold inline-block relative">
            Você pode testar o sistema em poucos passos
            <span className="block h-1 w-24 bg-[#fcbc88] rounded mt-2 mx-auto"></span>
          </h2>
        </div>

        <ol className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 text-center">
          {steps.map(({ icon: Icon, title }, i) => (
            <li
              key={i}
              className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition-shadow flex flex-col items-center space-y-4"
            >
              <div className="w-14 h-14 flex items-center justify-center text-white text-2xl font-bold rounded-full bg-[#005DAA] shadow-md">
                <Icon size={28} />
              </div>
              <p className="text-lg font-semibold">{title}</p>
              <div className="w-10 h-10 flex items-center justify-center text-[#005DAA] font-bold rounded-full border-2 border-[#005DAA]">
                {i + 1}
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-center italic text-[#005DAA] font-medium">
          Você pode também usar a sua própria câmera para detecção ao vivo.
        </p>
      </div>
    </section>
  );
};
