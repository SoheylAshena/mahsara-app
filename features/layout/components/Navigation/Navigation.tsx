"use client";

import useNavigation from "@/features/layout/hooks/useNavigation";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Link from "next/link";
import clsx from "clsx";

const Navigation = () => {
  const { isMobileMenuOpen, toggleMobileMenu, isActiveLink, navLinks } = useNavigation();
  const [expanded, setExpanded] = useState(true);

  const toggleSidebar = () => {
    setExpanded(!expanded);
  };

  return (
    <>
      {/* Mobile Menu Toggle Button (only visible on mobile) */}
      <button
        onClick={toggleMobileMenu}
        className="fixed top-4 left-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg transition-all duration-300 hover:bg-gray-100 md:hidden"
      >
        {isMobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
      </button>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 transition-all duration-300"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          "fixed top-0 right-0 z-40 h-full transition-all duration-300 ease-in-out",
          "flex flex-col border-l border-gray-200 bg-white shadow-lg",

          expanded ? "w-64" : "w-24",

          isMobileMenuOpen ? "translate-x-0" : "translate-x-full md:translate-x-0",
        )}
      >
        {/* Sidebar Header */}
        <div className="flex h-20 items-center justify-between border-b border-gray-100 p-3">
          <button
            onClick={toggleSidebar}
            className="hidden h-8 w-8 items-center justify-center rounded-full text-gray-400 transition-all duration-200 hover:bg-gray-100 md:flex"
          >
            <FiMenu size={18} />
          </button>

          <Link
            href="/"
            className={clsx("flex items-center", expanded ? "" : "hidden w-full justify-center")}
          >
            {expanded && (
              <div className="flex items-center">
                <h1 className="ml-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-xl font-bold text-transparent">
                  مهسارا
                </h1>
              </div>
            )}
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 px-3 py-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={clsx(
                "flex items-center rounded-xl px-4 py-3.5 text-right text-sm font-medium transition-all duration-200",
                expanded ? "justify-end" : "justify-center",
                isActiveLink(link.path)
                  ? "bg-blue-50 text-blue-600 shadow-sm ring-1 ring-blue-100"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
              onClick={toggleMobileMenu}
            >
              {expanded && <span className="ml-3">{link.label}</span>}
              <span className={clsx("flex items-center justify-center")}>{link.icon}</span>
            </Link>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-gray-100 p-4">
          <div
            className={clsx(
              "flex items-center rounded-xl bg-gray-50 p-3 text-sm font-medium text-gray-600",
              expanded ? "justify-end" : "justify-center",
            )}
          >
            {expanded ? (
              <div className="flex items-center space-x-3">
                <div>
                  <p className="text-right text-sm font-medium text-gray-800">Admin User</p>
                  <p className="text-right text-xs text-gray-500">admin@mahsara.com</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 text-xs font-bold text-white">
                  PQ
                </div>
              </div>
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 text-xs font-bold text-white">
                PQ
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* pushes content to make room for sidebar */}
      <div
        className={clsx(
          "transition-all duration-300 ease-in-out",
          expanded ? "md:pr-64" : "md:pr-20",
        )}
      />
    </>
  );
};

export default Navigation;
