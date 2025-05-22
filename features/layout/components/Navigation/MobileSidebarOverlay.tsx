"use client";

interface MobileSidebarOverlayProps {
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
}

const MobileSidebarOverlay: React.FC<MobileSidebarOverlayProps> = ({
  isMobileMenuOpen,
  toggleMobileMenu,
}) => {
  return (
    <div
      className={`fixed inset-0 z-40 bg-black/50 ${
        isMobileMenuOpen
          ? "animate-fade-in opacity-100"
          : "animate-fade-out pointer-events-none opacity-0"
      }`}
      onClick={toggleMobileMenu}
    />
  );
};

export default MobileSidebarOverlay;
