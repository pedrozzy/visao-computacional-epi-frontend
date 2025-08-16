"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StreamPlayer } from "@/app/dashboard/detect-webcam/stream-player";
import { DetectionNotice } from "@/components/detection-notice";

export default function DetectWebcam() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="px-6 space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Webcam</h1>
          <p className="text-muted-foreground">
            Ative a câmera do seu dispositivo e veja a transmissão ao vivo.
          </p>
        </div>
        <Button onClick={() => setIsActive(!isActive)}>
          {isActive ? "Desativar Webcam" : "Ativar Webcam"}
        </Button>
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="flex items-center justify-between pb-2">
          <CardTitle className="text-base font-medium">Câmera Local</CardTitle>
          <div className="flex justify-end gap-2">
            <Badge variant={isActive ? "default" : "secondary"}>
              {isActive ? "Ativa" : "Inativa"}
            </Badge>
            <DetectionNotice />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          {isActive ? (
            <StreamPlayer src="/api/detect-webcam" />
          ) : (
            <div className="flex items-center justify-center h-80 rounded-md bg-muted text-muted-foreground text-sm">
              Webcam inativa
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
