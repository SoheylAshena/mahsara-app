"use client";

import clsx from "clsx";

interface MobileMenuToggleProps {
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
}

const MobileMenuToggle: React.FC<MobileMenuToggleProps> = ({
  isMobileMenuOpen,
  toggleMobileMenu,
}) => {
  return (
    <button
      className="bg-surface/80 text-text hover:bg-accent-1 fixed top-4 left-4 z-50 flex h-10 w-10 items-center justify-center rounded-full shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 md:hidden"
      onClick={toggleMobileMenu}
      aria-label="Toggle menu"
    >
      <div className="space-y-1">
        <span
          className={clsx(
            "bg-primary block h-0.5 w-5 transition-transform duration-300",
            isMobileMenuOpen ? "translate-y-1.5 rotate-45" : "",
          )}
        ></span>
        <span
          className={clsx(
            "bg-primary block h-0.5 w-5 transition-opacity duration-300",
            isMobileMenuOpen ? "opacity-0" : "",
          )}
        ></span>
        <span
          className={clsx(
            "bg-primary block h-0.5 w-5 transition-transform duration-300",
            isMobileMenuOpen ? "-translate-y-1.5 -rotate-45" : "",
          )}
        ></span>
      </div>
    </button>
  );
};

export default MobileMenuToggle;
