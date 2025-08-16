import {
  Camera,
  Upload,
  Server,
  BrainCircuit,
  Code2,
  Cpu,
  FileCode,
  Eye,
  Settings2,
  CheckCircle,
  Wrench,
} from "lucide-react";

export const RequirementsSection = () => {
  const requirements = [
    { icon: Camera, text: "Conexão com câmera/webcam" },
    { icon: Upload, text: "Upload de imagem e vídeo" },
    { icon: Server, text: "Servidor Flask com YOLOv8" },
    { icon: BrainCircuit, text: "Modelo treinado no CVAT" },
  ];

  const technologies = [
    { icon: Code2, text: "Next.js + TypeScript" },
    { icon: Eye, text: "TailwindCSS + ShadCN" },
    { icon: FileCode, text: "Flask API + OpenCV" },
    { icon: Cpu, text: "YOLOv8 + CVAT" },
  ];

  return (
    <section className="bg-white py-24 px-6 text-[#001F4E]">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <div className="flex justify-center items-center gap-3">
            <Settings2 size={28} className="text-[#005DAA]" />
            <h2 className="text-4xl font-extrabold">Requisitos e Recursos</h2>
          </div>
          <span className="block h-1 w-24 bg-[#00bedd] rounded mt-2 mx-auto"></span>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
              <CheckCircle size={22} className="text-[#005DAA]" />
              <h3 className="text-2xl font-semibold">Requisitos</h3>
            </div>
            <ul className="space-y-4">
              {requirements.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <Icon className="text-[#005DAA]" size={24} />
                  <span className="text-lg">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
              <Wrench size={22} className="text-[#005DAA]" />
              <h3 className="text-2xl font-semibold">Recursos utilizados</h3>
            </div>
            <ul className="space-y-4">
              {technologies.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <Icon className="text-[#005DAA]" size={24} />
                  <span className="text-lg">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
