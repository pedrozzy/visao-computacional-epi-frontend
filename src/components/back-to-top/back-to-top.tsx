"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

export const BackToTop = () => {
  const [show, setShow] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScroll = useCallback(() => {
    if (!show && window.scrollY > 500) setShow(true);
    if (show && window.scrollY <= 500) setShow(false);
  }, [show]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  if (!show) return null;

  return (
    <div
      className="fixed right-4 bottom-4 z-50 transition-opacity duration-300 opacity-100"
      role="button"
      aria-label="Voltar ao topo"
    >
      <Button
        onClick={scrollToTop}
        className="bg-[#005DAA] hover:bg-[#004080] text-white shadow-lg shadow-[#005DAA]/40"
        size="lg"
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </Button>
    </div>
  );
};
