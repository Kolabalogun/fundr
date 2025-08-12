'use client'

import { cn } from "@/lib/utils";
import { RootState } from "@/store";
import { closeMobileMenu } from "@/store/features/toggleSidebar";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { sidebarLinks } from "@/constants/sidebar";

const Sidebar = () => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const isMobileMenuOpen = useSelector((state: RootState) => state.toggleSidebar.isMobileMenuOpen);

  const handleCloseMobileMenu = () => {
    dispatch(closeMobileMenu());
  };

  const renderIcon = (iconName: string, isActive: boolean) => {
    return (
      <div className="relative w-5 h-5">
        {/* Default icon */}
        <Image
          src={`/icons/${iconName}.png`}
          alt={iconName}
          width={20}
          height={20}
          className={cn(
            "absolute inset-0 transition-all duration-200 transform group-hover:scale-110",
            "group-hover:opacity-0",
            isActive ? "opacity-0" : "opacity-100"
          )}
        />
        {/* White icon */}
        <Image
          src={`/icons/${iconName}-white.png`}
          alt={iconName}
          width={20}
          height={20}
          className={cn(
            "absolute inset-0 transition-all duration-200 transform group-hover:scale-110",
            "group-hover:opacity-100",
            isActive ? "opacity-100" : "opacity-0"
          )}
        />
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r min-h-[calc(100vh-73px)] flex-col animate-in slide-in-from-left-5 duration-300">
        <nav className="py-6 space-y-2">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.route;

            return (
              <Link
                key={link.route}
                href={link.route}
                className={cn(
                  "group flex gap-3 items-center py-3 px-6 font-sans text-[15px] transition-all duration-200 ease-in-out hover:scale-[1.02] hover:shadow-sm",
                  "hover:bg-[#3976e8] hover:text-white transform",
                  isActive 
                    ? "bg-[#3976e8] text-white shadow-md scale-[1.02]" 
                    : "text-[#04004d] hover:bg-[#3976e8]/90"
                )}
               
              >
                <span className="transition-all duration-200 transform group-hover:scale-110">
                  {renderIcon(link.icon, isActive)}
                </span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">
                  {link.title}
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Sidebar */}
      <aside 
        className={cn(
          "fixed top-0 left-0 z-30 w-64 h-full bg-white border-r transform transition-transform duration-300 ease-in-out lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Mobile header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">Menu</h2>
          <button
            onClick={handleCloseMobileMenu}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        {/* Mobile navigation */}
        <nav className="py-4 space-y-1 overflow-y-auto">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.route;

            return (
              <Link
                key={link.route}
                href={link.route}
                onClick={handleCloseMobileMenu}
                className={cn(
                  "group flex gap-3 items-center py-3 px-6 font-sans text-[15px] transition-all duration-200 ease-in-out",
                  "hover:bg-[#3976e8] hover:text-white transform hover:scale-[1.02]",
                  isActive 
                    ? "bg-[#3976e8] text-white shadow-md" 
                    : "text-[#04004d]"
                )}               
              >
                <span className="transition-all duration-200 transform group-hover:scale-110">
                  {renderIcon(link.icon, isActive)}
                </span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">
                  {link.title}
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;