import { PiggyBank, Cpu, Users, DollarSign } from "lucide-react";

export const CostSimulationSection = () => {
  return (
    <section className="bg-[#E6F0F8] text-[#001F4E] py-24 px-6">
      <div className="max-w-5xl mx-auto space-y-12 text-center">
        <div className="space-y-4">
          <div className="flex justify-center items-center gap-3">
            <PiggyBank size={28} className="text-[#005DAA]" />
            <h2 className="text-4xl font-extrabold">Simulação de Custo</h2>
          </div>
          <span className="block h-1 w-24 bg-[#fcbc88] rounded mx-auto"></span>
        </div>

        <p className="max-w-3xl mx-auto text-lg text-gray-700">
          A solução foi pensada para ser leve, funcional e de baixo custo.
          Rodando localmente com IA embarcada, conseguimos eliminar gastos com
          infraestrutura em nuvem.
        </p>

        <div className="bg-white rounded-2xl shadow-lg p-8 text-left text-[#001F4E] max-w-xl mx-auto space-y-6 border border-gray-100">
          <div className="flex items-start gap-4">
            <Cpu size={24} className="text-[#005DAA] mt-1" />
            <div>
              <p className="text-sm text-gray-500">Recurso utilizado:</p>
              <p className="text-lg font-semibold">
                Execução local com Flask + CVAT
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Users size={24} className="text-[#005DAA] mt-1" />
            <div>
              <p className="text-sm text-gray-500">
                Número estimado de usuários:
              </p>
              <p className="text-lg font-semibold">~~ </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <DollarSign size={24} className="text-[#005DAA] mt-1" />
            <div>
              <p className="text-sm text-gray-500">Custo estimado:</p>
              <p className="text-lg font-extrabold text-green-600">R$ 0,00</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
