"use client";

import { useEffect, useState } from "react";

interface MobileSidebarOverlayProps {
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
}

const MobileSidebarOverlay: React.FC<MobileSidebarOverlayProps> = ({
  isMobileMenuOpen,
  toggleMobileMenu,
}) => {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isMobileMenuOpen]);

  if (!shouldRender) return null;
  if (typeof window !== "undefined" && window.innerWidth > 768) return null;

  return (
    <div
      className={`fixed inset-0 z-40 bg-black/50 ${isMobileMenuOpen ? "animate-fade-in" : "animate-fade-out"}`}
      onClick={toggleMobileMenu}
    />
  );
};

export default MobileSidebarOverlay;
