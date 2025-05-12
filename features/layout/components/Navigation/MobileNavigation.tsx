import clsx from "clsx";
import Link from "next/link";

interface NavLink {
  path: string;
  icon: React.ReactNode;
  label: string;
}

interface MobileNavigationProps {
  navLinks: NavLink[];
  isActiveLink: (path: string) => string;
  toggleMobileMenu: () => void;
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({ navLinks, isActiveLink, toggleMobileMenu }) => (
  <div className="bg-surface max-h-[90vh] space-y-1 overflow-y-auto rounded-md p-3 md:hidden">
    {navLinks.map((link) => (
      <Link
        key={link.path}
        href={link.path}
        className={clsx("text-text flex items-center gap-3 rounded-md p-3", isActiveLink(link.path))}
        onClick={() => toggleMobileMenu()}
      >
        <span>{link.icon}</span>
        <span>{link.label}</span>
      </Link>
    ))}
  </div>
);

export default MobileNavigation;
