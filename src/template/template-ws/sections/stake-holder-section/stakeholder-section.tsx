import { Users2 } from "lucide-react";

export const StakeholderSection = () => {
  const stakeholders = [
    { role: "Promotores", group: "Área de segurança", bg: "bg-blue-50" },
    { role: "Defensores", group: "RH", bg: "bg-rose-100" },
    { role: "Apáticos", group: "Funcionários", bg: "bg-cyan-100" },
    { role: "Latentes", group: "TI", bg: "bg-indigo-100" },
  ];

  return (
    <section className="bg-white py-24 px-6 text-[#001F4E]">
      <div className="max-w-6xl mx-auto text-center space-y-10">
        <div>
          <div className="flex items-center justify-center gap-3">
            <Users2 size={28} className="text-[#005DAA]" />
            <h2 className="text-4xl font-extrabold">Stakeholders</h2>
          </div>
          <span className="block h-1 w-24 bg-[#00bedd] rounded mx-auto mt-2"></span>
          <p className="text-lg text-gray-700 mt-4 max-w-2xl mx-auto">
            Entendemos quem são os interessados e como nos comunicamos com eles.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stakeholders.map(({ role, group, bg }) => (
            <div
              key={role}
              className={`p-6 rounded-xl shadow-md ${bg} text-[#001F4E] transition-transform hover:-translate-y-1 hover:shadow-lg`}
            >
              <h3 className="text-xl font-bold mb-2">{role}</h3>
              <p className="text-md text-gray-800">{group}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
