"use client";

import { useState } from "react";
import clsx from "clsx";
import useNavigation from "@/features/layout/hooks/useNavigation";
import MobileMenuToggle from "./MobileMenuToggle";
import MobileSidebarOverlay from "./MobileSidebarOverlay";
import Sidebar from "./Sidebar";

const Navigation = () => {
  const { isMobileMenuOpen, toggleMobileMenu, isActiveLink, navLinks } = useNavigation();

  const [expanded, setExpanded] = useState(true);

  const toggleSidebar = () => {
    setExpanded(!expanded);
  };

  return (
    <>
      <MobileMenuToggle isMobileMenuOpen={isMobileMenuOpen} toggleMobileMenu={toggleMobileMenu} />

      <MobileSidebarOverlay
        isMobileMenuOpen={isMobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
      />

      <Sidebar
        expanded={expanded}
        toggleSidebar={toggleSidebar}
        navLinks={navLinks}
        isActiveLink={isActiveLink}
        isMobileMenuOpen={isMobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
      />

      <div
        className={clsx(
          "transition-all duration-300 ease-in-out",
          expanded ? "md:pr-72" : "md:pr-20",
        )}
      />
    </>
  );
};

export default Navigation;
