import { VideoUploader } from "@/components/video-uploader";

export default function AnalyzeVideoPage() {
  return (
    <div className="px-6 space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Analisar Video</h1>
      <p className="text-muted-foreground">
        Faça upload de um video para análise com visão computacional.
      </p>

      <VideoUploader />
    </div>
  );
}
