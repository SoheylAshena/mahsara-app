"use client";

import React from "react";
import Link from "next/link";
import clsx from "clsx";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface SidebarLink {
  path: string;
  label: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  expanded: boolean;
  toggleSidebar: () => void;
  navLinks: SidebarLink[];
  isActiveLink: (path: string) => boolean;
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
}

const Sidebar = ({
  expanded,
  toggleSidebar,
  navLinks,
  isActiveLink,
  isMobileMenuOpen,
  toggleMobileMenu,
}: SidebarProps) => {
  return (
    <aside
      className={clsx(
        "fixed top-0 right-0 z-50 h-full transition-all duration-300 ease-in-out",
        "bg-surface border-accent-2/50 flex flex-col border-l shadow-xl",
        "rounded-l-2xl",
        expanded ? "w-72" : "w-20",
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full md:translate-x-0",
      )}
    >
      {/* Sidebar Header */}
      <div className="border-accent-2/30 flex h-20 items-center justify-center border-b px-4">
        <button
          onClick={toggleSidebar}
          className="text-text-light bg-accent-1/30 hover:bg-accent-1/70 hover:text-text hidden h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:scale-105 md:flex"
          aria-label="Toggle sidebar"
        >
          {expanded ? <FiChevronRight size={18} /> : <FiChevronLeft size={18} />}
        </button>
        <Link
          href="/"
          className={clsx("flex items-center", expanded ? "" : "hidden w-full justify-center")}
        >
          {expanded && (
            <div className="flex items-center justify-center">
              <h1 className="animate-fade-in text-primary text-2xl font-bold">مهسارا</h1>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="custom-scrollbar flex-1 space-y-2 overflow-y-auto px-3 py-6">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            href={link.path}
            className={clsx(
              "flex items-center rounded-xl px-4 py-3 text-right text-sm font-medium transition-all duration-200",
              "group overflow-hidden",
              expanded ? "justify-end" : "justify-center",
              isActiveLink(link.path)
                ? "bg-primary text-text-white shadow-primary/20 shadow-md"
                : "text-text-light hover:bg-accent-1/70 hover:text-text hover:translate-x-[-2px]",
            )}
            onClick={toggleMobileMenu}
          >
            {expanded && <span className="ml-3 truncate">{link.label}</span>}
            <span
              className={clsx(
                "flex items-center justify-center transition-transform",
                isActiveLink(link.path) ? "" : "group-hover:scale-110",
              )}
            >
              {link.icon}
            </span>
          </Link>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div
        className={clsx(
          "flex items-center p-3 text-sm font-medium",
          "shadow-sm transition-all duration-200",
          expanded ? "justify-end" : "justify-center",
        )}
      >
        {expanded ? (
          <div className="flex w-full items-center justify-between p-5">
            <div>
              <p className="text-text text-right text-sm font-medium">Paria Qaderi</p>
              <p className="text-text-light text-right text-xs">pariaqaderi@gmail.com</p>
            </div>
            <div className="text-text-white bg-primary flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold shadow-md">
              PQ
            </div>
          </div>
        ) : (
          <div className="text-text-white bg-primary flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold shadow-md transition-transform hover:scale-105">
            PQ
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
