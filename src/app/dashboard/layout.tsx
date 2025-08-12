"use client";
import Navbar from "@/components/dashboard/navbar";
import Sidebar from "@/components/dashboard/sidebar"; 
import { RootState } from "@/store";
import { closeMobileMenu } from "@/store/features/toggleSidebar";
import { ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const dispatch = useDispatch();
  const isMobileMenuOpen = useSelector((state: RootState) => state.toggleSidebar.isMobileMenuOpen);

  const handleCloseMobileMenu = () => {
    dispatch(closeMobileMenu());
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex">
        {/* Mobile backdrop overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 z-20 lg:hidden"
            onClick={handleCloseMobileMenu}
          />
        )}

        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <main className="flex-1 p-4 md:p-6 lg:ml-0 transition-all duration-300">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;