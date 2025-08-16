"use client";

import Image from "next/image";
import { Camera } from "lucide-react";

const cameras = [
  { name: "Portaria 1", src: "/img/simulation-preview/cam1.jpg" },
  { name: "Armazém Exportação", src: "/img/simulation-preview/cam2.jpg" },
  { name: "Gate-In H", src: "/img/simulation-preview/cam3.jpg" },
];

export const SimulationPreview = () => {
  return (
    <section className="camera-simulation-section py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <div className="flex justify-center items-center gap-3 text-[#001F4E]">
            <Camera size={28} className="text-[#005DAA]" />
            <h2 className="text-4xl font-extrabold tracking-tight">Simulação de Câmeras</h2>
          </div>
          <span className="block h-1 w-28 bg-[#00bedd] rounded mt-2 mx-auto"></span>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-base">
            Visualização em tempo real das principais áreas monitoradas por câmeras com suporte à detecção de EPIs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cameras.map((cam, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 relative"
            >
              <div className="flex items-center gap-2 mb-3 text-[#001F4E]">
                <Camera size={20} className="text-[#005DAA]" />
                <h3 className="font-medium text-base">{cam.name}</h3>
              </div>

              <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden">
                <div className="absolute top-3 left-3 z-10">
                  <div className="flex items-center gap-2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                    AO VIVO
                  </div>
                </div>

                <Image
                  src={cam.src}
                  alt={`Imagem da ${cam.name}`}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
