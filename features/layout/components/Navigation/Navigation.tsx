"use client";

import useNavigation from "@/features/layout/hooks/useNavigation";

import DesktopNavigation from "./DesktopNavigation";
import MobileMenuButton from "./MobileMenuButton";
import MobileNavigation from "./MobileNavigation";

const Navigation = () => {
  const { isMobileMenuOpen, toggleMobileMenu, isActiveLink, navLinks } = useNavigation();

  return (
    <nav className="bg-surface border-card-border fixed top-0 z-50 w-full shadow-md">
      <div className="flex max-w-7xl items-center justify-between px-4 py-3">
        <DesktopNavigation navLinks={navLinks} isActiveLink={isActiveLink} />
        <MobileMenuButton isMobileMenuOpen={isMobileMenuOpen} toggleMobileMenu={toggleMobileMenu} />
      </div>

      {isMobileMenuOpen && (
        <MobileNavigation
          navLinks={navLinks}
          isActiveLink={isActiveLink}
          toggleMobileMenu={toggleMobileMenu}
        />
      )}
    </nav>
  );
};

export default Navigation;
