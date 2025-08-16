import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const HeroSection = () => {
  return (
    <section className="hero-section bg-[#001f4e] text-white py-32 px-6 text-center">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight drop-shadow-lg">
          Automatize a segurança com{" "}
          <span className="text-indigo-400">inteligência artificial</span>
        </h1>
        <p className="text-lg text-gray-200">
          Detecte automaticamente o uso de EPIs com Visão Computacional em tempo
          real.
        </p>
        <Link href="/dashboard">
          <Button
            variant="primary"
            size="lg"
            className="px-8 py-5 text-lg font-semibold gap-2 shadow-md hover:shadow-lg transition"
          >
            Acessar Sistema <ArrowRight size={20} className="ml-1" />
          </Button>
        </Link>
      </div>
    </section>
  );
};
