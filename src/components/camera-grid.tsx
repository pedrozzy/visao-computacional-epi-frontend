"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { MonitorDot } from "lucide-react";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

type Camera = {
  id: string;
  name: string;
  src: string;
  status: "online" | "offline";
  ip: string;
  lastPing: string;
};

type CameraGroup = {
  setor: string;
  cameras: Camera[];
};

const cameraGroups: CameraGroup[] = [
  {
    setor: "Portarias",
    cameras: [
      {
        id: "cam-1",
        name: "Portaria 1",
        src: "/img/simulation-preview/cam1.jpg",
        status: "online",
        ip: "192.168.1.101",
        lastPing: "há 3 segundos",
      },
      {
        id: "cam-2",
        name: "Portaria 2",
        src: "/img/simulation-preview/cam2.jpg",
        status: "online",
        ip: "192.168.1.102",
        lastPing: "há 2 segundos",
      },
      {
        id: "cam-5",
        name: "Portaria 3",
        src: "/img/simulation-preview/cam3.jpg",
        status: "offline",
        ip: "192.168.1.105",
        lastPing: "desconectado",
      },
    ],
  },
  {
    setor: "Armazéns",
    cameras: [
      {
        id: "cam-3",
        name: "Armazém Importação",
        src: "/img/simulation-preview/cam4.jpg",
        status: "offline",
        ip: "192.168.1.103",
        lastPing: "desconectado",
      },
      {
        id: "cam-4",
        name: "Armazém Exportação",
        src: "/img/simulation-preview/cam3.jpg",
        status: "online",
        ip: "192.168.1.104",
        lastPing: "há 5 segundos",
      },
    ],
  },
  {
    setor: "Gate In",
    cameras: [
      {
        id: "cam-6",
        name: "Gate-In H",
        src: "/img/simulation-preview/cam3.jpg",
        status: "offline",
        ip: "192.168.1.106",
        lastPing: "desconectado",
      },
    ],
  },
];

export function CameraGrid() {
  const [selectedCam, setSelectedCam] = useState<Camera | null>(null);

  return (
    <section className="space-y-10">
      {cameraGroups.map((group) => (
        <div key={group.setor} className="space-y-4">
          <h2 className="text-2xl font-bold text-[#001F4E]">{group.setor}</h2>
          <Separator className="bg-[#fcbc88]" />

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {group.cameras.map((cam) => (
              <Card
                key={cam.id}
                className="overflow-hidden shadow-sm border border-gray-200 cursor-pointer"
                onClick={() => setSelectedCam(cam)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MonitorDot className="text-[#005DAA]" size={20} />
                      <CardTitle className="text-base font-semibold">
                        {cam.name}
                      </CardTitle>
                    </div>
                    <Badge
                      variant={
                        cam.status === "online" ? "default" : "destructive"
                      }
                    >
                      {cam.status === "online" ? "🟢 Online" : "🔴 Offline"}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-500 mt-1 pl-6">
                    IP: {cam.ip} • Ping: {cam.lastPing}
                  </div>
                </CardHeader>

                <CardContent className="p-0">
                  {cam.status === "online" ? (
                    <Image
                      src={cam.src}
                      width={300}
                      height={400}
                      alt={`Câmera: ${cam.name}`}
                      className="w-full h-64 object-cover hover:cursor-pointer"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-64 bg-gray-100 text-gray-500 italic text-sm">
                      Sinal indisponível
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}

      {selectedCam && (
        <Dialog open={!!selectedCam} onOpenChange={() => setSelectedCam(null)}>
          <DialogContent className="max-w-4xl p-0">
            <DialogHeader className="p-4 border-b">
              <DialogTitle className="text-xl font-semibold flex justify-between items-center">
                {selectedCam.name}
                <Badge
                  className="mr-10"
                  variant={
                    selectedCam.status === "online" ? "default" : "destructive"
                  }
                >
                  {selectedCam.status === "online" ? "🟢 Online" : "🔴 Offline"}
                </Badge>
              </DialogTitle>
              <p className="text-sm text-gray-500">
                IP: {selectedCam.ip} • Ping: {selectedCam.lastPing}
              </p>
            </DialogHeader>
            <div className="w-full h-[500px] bg-black">
              {selectedCam.status === "online" ? (
                <Image
                  src={selectedCam.src}
                  alt="Camera preview"
                  fill
                  className="object-contain"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-white text-lg">
                  Câmera offline
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
