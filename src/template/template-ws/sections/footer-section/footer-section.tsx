import { Sparkles } from "lucide-react";

export const FooterSection = () => {
  return (
    <footer className="footer-section bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto text-center text-sm text-gray-500 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="text-[#005DAA]" size={18} />
          <span>Desenvolvido para o Hackathon Wilson Sons 2025</span>
        </div>
        <p className="text-xs text-gray-400">Com tecnologia, propósito e inovação.</p>
      </div>
    </footer>
  );
};
