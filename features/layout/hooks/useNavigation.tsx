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
    return pathname === path;
  };

  // Navigation links with icons - using slightly larger icons for better visibility
  const navLinks = [
    { path: "/", label: "خانه", icon: <FaHome size={18} /> },
    { path: "/dashboard", label: "داشبورد", icon: <FaChartBar size={18} /> },
    { path: "/inventory", label: "موجودی", icon: <FaBoxes size={18} /> },
    { path: "/sales", label: "فروش", icon: <FaMoneyBillWave size={18} /> },
    { path: "/customers", label: "مشتریان", icon: <FaUsers size={18} /> },
    { path: "/reports", label: "گزارشات", icon: <FaFileAlt size={18} /> },
  ];

  return { isMobileMenuOpen, toggleMobileMenu, isActiveLink, navLinks };
};

export default useNavigation;
