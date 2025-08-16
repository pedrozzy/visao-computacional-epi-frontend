import Image from "next/image";

const team = [
  {
    name: "Pedro Monteiro",
    role: "IA / CVAT",
    image: "/img/squad-section/pedromonteiro.png",
  },
  {
    name: "Luander Vargas",
    role: "Dev Full Stack",
    image: "/img/squad-section/luandervargas.jpg",
  },
  {
    name: "Keven Borges",
    role: "Documentação",
    image: "/img/squad-section/kevenborges.jpg",
  },
];

export const SquadSection = () => {
  return (
    <section className="bg-[#001F4E] text-white py-16 px-6">
      <div className="max-w-5xl mx-auto space-y-10 text-center">
        <h2 className="text-4xl font-extrabold">Nosso Time</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white text-[#001F4E] p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <Image
                src={member.image}
                alt={member.name}
                width={120}
                height={120}
                className="rounded-full object-cover h-30 w-30 mx-auto mb-6 border-4 border-[#001c43]"
              />
              <h3 className="text-2xl font-semibold">{member.name}</h3>
              <p className="italic text-[#005DAA] mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
