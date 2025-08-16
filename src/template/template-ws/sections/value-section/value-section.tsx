import { Zap, ShieldCheck, Cpu, Plug } from "lucide-react";

const values = [
  {
    title: "Detecção em tempo real",
    icon: Zap,
    description:
      "Monitore continuamente o uso de EPIs para agir imediatamente em situações de risco.",
  },
  {
    title: "Redução de riscos",
    icon: ShieldCheck,
    description:
      "Minimize acidentes no ambiente de trabalho com alertas e supervisão automatizada.",
  },
  {
    title: "Análise com IA",
    icon: Cpu,
    description:
      "Utilizamos inteligência artificial avançada para garantir alta precisão na detecção.",
  },
  {
    title: "Fácil integração",
    icon: Plug,
    description:
      "Compatível com sistemas existentes, facilitando a implementação sem complicações.",
  },
];

export const ValueSection = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-10">
        <div>
          <h2 className="text-4xl font-extrabold text-[#001F4E]">
            Proposta de Valor
          </h2>
          <span className="block h-1 w-24 bg-[#00bedd] rounded mt-2 mx-auto"></span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          {values.map(({ title, icon: Icon, description }) => (
            <div
              key={title}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1 cursor-default flex flex-col items-center text-[#001f4e]"
            >
              <Icon className="mb-6 text-[#005DAA]" size={56} />
              <h3 className="text-xl font-semibold mb-3">{title}</h3>
              <p className="text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
