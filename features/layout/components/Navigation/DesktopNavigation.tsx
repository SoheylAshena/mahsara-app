import clsx from "clsx";
import Link from "next/link";

interface NavLink {
  path: string;
  icon: React.ReactNode;
  label: string;
}

interface DesktopNavigationProps {
  navLinks: NavLink[];
  isActiveLink: (path: string) => string;
}

const DesktopNavigation: React.FC<DesktopNavigationProps> = ({ navLinks, isActiveLink }) => (
  <div className="hidden items-center space-x-2 md:flex">
    {navLinks.map((link) => (
      <Link
        key={link.path}
        href={link.path}
        className={clsx(
          "text-text flex items-center gap-2 rounded-md p-3",
          isActiveLink(link.path),
        )}
      >
        <span>{link.icon}</span>
        <span>{link.label}</span>
      </Link>
    ))}
  </div>
);

export default DesktopNavigation;
