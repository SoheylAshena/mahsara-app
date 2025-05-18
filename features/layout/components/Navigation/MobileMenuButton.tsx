import { RiCloseLine, RiMenuLine } from "react-icons/ri";

interface MobileMenuButtonProps {
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
}

const MobileMenuButton: React.FC<MobileMenuButtonProps> = ({
  isMobileMenuOpen,
  toggleMobileMenu,
}) => (
  <button onClick={toggleMobileMenu} className="text-primary md:hidden">
    {isMobileMenuOpen ? <RiCloseLine className="h-6 w-6" /> : <RiMenuLine className="h-6 w-6" />}
  </button>
);

export default MobileMenuButton;
