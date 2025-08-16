"use client";

import { useRef, useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DetectionNotice } from "./detection-notice";

export function VideoUploader() {
  const [videoURL, setVideoURL] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loading, setLoading] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [videoEnded, setVideoEnded] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const boxesRef = useRef<any[]>([]);
  const isProcessingRef = useRef(false);
  const lastSentRef = useRef(0);
  const intervalBetweenRequests = 500;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoURL(URL.createObjectURL(file));
      setVideoEnded(false);
      setIsAnalyzing(false);
      boxesRef.current = [];
    }
  };

  useEffect(() => {
    if (!videoURL || !videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const updateCanvasSize = () => {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
    };

    video.addEventListener("loadedmetadata", updateCanvasSize);

    const onPlay = () => {
      setIsAnalyzing(true);
      setLoading(true);
      setVideoEnded(false);
    };

    const onPause = () => {
      setIsAnalyzing(false);
      setLoading(false);
    };

    const onEnded = () => {
      setIsAnalyzing(false);
      setLoading(false);
      setVideoEnded(true);
    };

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isAnalyzing && !video.paused && !video.ended) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      }

      if (isAnalyzing && !video.paused && !video.ended) {
        boxesRef.current.forEach((box) => {
          const { x1, y1, x2, y2, label } = box;
          ctx.strokeStyle = label === "Capacete: OK." ? "green" : "red";
          ctx.lineWidth = 2;
          ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
          ctx.font = "16px Arial";
          ctx.fillStyle = ctx.strokeStyle;
          ctx.fillText(label, x1, y1 - 8);
        });

        const now = Date.now();
        if (
          now - lastSentRef.current > intervalBetweenRequests &&
          !isProcessingRef.current
        ) {
          isProcessingRef.current = true;
          lastSentRef.current = now;

          canvas.toBlob(async (blob) => {
            if (!blob) return;
            const formData = new FormData();
            formData.append("frame", blob, "frame.jpg");

            try {
              const res = await fetch("/api/analyze-video", {
                method: "POST",
                body: formData,
              });

              if (res.ok) {
                const boxes = await res.json();
                boxesRef.current = boxes;
              }
            } catch (err) {
              console.error("Erro na análise do frame:", err);
            } finally {
              isProcessingRef.current = false;
              setLoading(false);
            }
          }, "image/jpeg");
        }
      }

      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);

    return () => {
      video.removeEventListener("loadedmetadata", updateCanvasSize);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
    };
  }, [videoURL, isAnalyzing]);

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <div className="flex justify-between">
          <CardTitle>Upload de Vídeo</CardTitle>
          <DetectionNotice />
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <Input type="file" accept="video/*" onChange={handleFileChange} />

        {loading && (
          <div className="text-center font-semibold text-blue-600">
            Analisando vídeo...
          </div>
        )}

        {videoURL && (
          <div className="relative w-full mt-4">
            <video
              ref={videoRef}
              src={videoURL}
              controls
              muted
              className="rounded-md border shadow max-w-full"
            />
            <canvas
              ref={canvasRef}
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
