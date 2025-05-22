import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaChartBar, FaBoxes, FaMoneyBillWave, FaUsers, FaFileAlt } from "react-icons/fa";

const useNavigation = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    if (window.innerWidth >= 768) return;

    if (!isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActiveLink = (path: string) => {
    return pathname === path;
  };

  const navLinks = [
    { path: "/", label: "داشبورد", icon: <FaChartBar size={18} /> },
    { path: "/inventory", label: "موجودی", icon: <FaBoxes size={18} /> },
    { path: "/sales", label: "فروش", icon: <FaMoneyBillWave size={18} /> },
    { path: "/customers", label: "مشتریان", icon: <FaUsers size={18} /> },
    { path: "/reports", label: "گزارشات", icon: <FaFileAlt size={18} /> },
  ];

  return { isMobileMenuOpen, toggleMobileMenu, isActiveLink, navLinks };
};

export default useNavigation;
