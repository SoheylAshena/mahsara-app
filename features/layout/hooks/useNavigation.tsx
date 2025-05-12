import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaHome, FaChartBar, FaBoxes, FaMoneyBillWave, FaUsers, FaFileAlt } from "react-icons/fa";

const useNavigation = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActiveLink = (path: string) => {
    return (pathname === path && "bg-accent-1 text-primary font-semibold") || "";
  };

  // Navigation links with icons
  const navLinks = [
    { path: "/", label: "خانه", icon: <FaHome size={16} /> },
    { path: "/dashboard", label: "داشبورد", icon: <FaChartBar size={16} /> },
    { path: "/inventory", label: "موجودی", icon: <FaBoxes size={16} /> },
    { path: "/sales", label: "فروش", icon: <FaMoneyBillWave size={16} /> },
    { path: "/customers", label: "مشتریان", icon: <FaUsers size={16} /> },
    { path: "/reports", label: "گزارشات", icon: <FaFileAlt size={16} /> },
  ];

  return { isMobileMenuOpen, toggleMobileMenu, isActiveLink, navLinks };
};

export default useNavigation;
