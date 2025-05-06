"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navigation = () => {
  const pathname = usePathname();

  const isActiveLink = (path: string) => {
    return pathname === path
      ? "bg-[var(--color-accent-1)]"
      : "hover:bg-[var(--color-accent-3)]";
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-[var(--color-surface)] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-[var(--color-primary)]">
              مهسارا
            </h1>
          </div>

          <div className="flex items-center justify-between">
            <Link
              href="/"
              className={`px-4 py-2 rounded-lg transition-colors duration-200 text-[var(--color-text)] ${isActiveLink(
                "/"
              )}`}
            >
              خانه
            </Link>
            <Link
              href="/products"
              className={`px-4 py-2 rounded-lg transition-colors duration-200 text-[var(--color-text)] ${isActiveLink(
                "/products"
              )}`}
            >
              محصولات
            </Link>
            <Link
              href="/sales"
              className={`px-4 py-2 rounded-lg transition-colors duration-200 text-[var(--color-text)] ${isActiveLink(
                "/sales"
              )}`}
            >
              فروش
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
