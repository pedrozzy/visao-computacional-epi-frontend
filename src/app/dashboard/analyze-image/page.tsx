import { ImageUploader } from "@/components/image-uploader";

export default function AnalyzeImagePage() {
  return (
    <div className="px-6 space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Analisar Imagem</h1>
      <p className="text-muted-foreground">
        Faça upload de uma imagem para análise com visão computacional.
      </p>

      <ImageUploader />
    </div>
  );
}
