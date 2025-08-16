import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const CtaSection = () => {
  return (
    <section className="cta-section py-24 px-4 bg-white text-[#001F4E]">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <div className="flex justify-center items-center gap-3">
          <Rocket className="text-[#005DAA]" size={28} />
          <h2 className="text-4xl font-extrabold">Pronto para testar a solução?</h2>
        </div>
        <p className="text-lg text-gray-700">
          Envie uma imagem, vídeo ou utilize sua câmera ao vivo com detecção em tempo real.
        </p>
        <Link href="/dashboard">
          <Button variant="default" size="lg" className="px-8 py-5 text-lg font-semibold shadow-md hover:shadow-lg transition">
            Ir para o Sistema
          </Button>
        </Link>
      </div>
    </section>
  );
};
