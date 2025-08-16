"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { DetectionNotice } from "./detection-notice";

export function ImageUploader() {
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [previewURL, setPreviewURL] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setImage(selected);
    }
  };

  const handleUpload = async () => {
    if (!image) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await fetch("/api/analyze-image", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Falha na análise da imagem");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setPreviewURL(url);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <div className="flex justify-between">
          <CardTitle>Upload de Imagem</CardTitle>
          <DetectionNotice />
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <Input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={loading}
        />

        <Button onClick={handleUpload} disabled={loading || !image}>
          {loading ? "Analisando Imagem..." : "Enviar para análise"}
        </Button>

        {previewURL && (
          <div className="mt-4">
            <Image
              width={400}
              height={400}
              src={previewURL}
              alt="Resultado da análise"
              className="rounded-md border shadow max-w-full"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
