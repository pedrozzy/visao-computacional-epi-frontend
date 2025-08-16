"use client";

import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#E6F0F8] text-[#001F4E] p-6 text-center">
      <div className="max-w-md w-full space-y-6">
        <div className="flex justify-center">
          <div className="bg-[#005DAA] p-4 rounded-full shadow-lg">
            <AlertTriangle className="text-white" size={40} />
          </div>
        </div>

        <h1 className="text-4xl font-extrabold">Página não encontrada</h1>
        <p className="text-gray-700 text-lg">
          O endereço que você está tentando acessar não existe ou foi movido.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#005DAA] text-white font-semibold rounded-md shadow hover:bg-[#00498a] transition"
        >
          <ArrowLeft size={18} />
          Voltar para o início
        </Link>
      </div>
    </main>
  );
}
