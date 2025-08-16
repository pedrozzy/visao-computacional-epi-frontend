"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { AlertCircle } from "lucide-react";

export function DetectionNotice() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="text-red-600 hover:text-red-700 transition"
          aria-label="Aviso sobre detecção"
        >
          <AlertCircle size={22} />
        </button>
      </PopoverTrigger>

      <PopoverContent className="w-80 bg-white shadow-lg border border-red-200 text-sm text-gray-800">
        <h4 className="font-semibold text-red-600 mb-1">Aviso de Precisão</h4>
        <p className="mb-1">
          As detecções podem não estar 100% precisas, pois treinamos um modelo personalizado do zero com foco nos padrões da <strong>Wilson Sons</strong>.
        </p>
        <p className="text-xs text-gray-500">
          Atualmente são detectados apenas <strong>capacetes</strong> e <strong>pessoas</strong>, mas o sistema é <strong>escalável</strong> para novos EPIs.
        </p>
      </PopoverContent>
    </Popover>
  );
}
