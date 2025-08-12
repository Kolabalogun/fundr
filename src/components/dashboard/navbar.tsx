"use client";
import Image from "next/image";
import { ChevronDown, Menu } from "lucide-react";
import { useDispatch } from "react-redux";
import { toggleMobileMenu } from "@/store/features/toggleSidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const dispatch = useDispatch();

  const handleMenuClick = () => {
    dispatch(toggleMobileMenu());
  };

  return (
    <nav className="flex py-5 px-8 items-center justify-between border-b">
      {/* Mobile menu button  */}
      <div className="lg:hidden">
        <Menu className="h-6 w-6 cursor-pointer" onClick={handleMenuClick} />
      </div>

      

      {/* Logo  */}
      <div className="">
        <Image src={"/logo.svg"} alt="FundR Logo" width={100} height={100} />
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="cursor-pointer  ">
          <Image src={"/icons/bell.png"} alt="icon" width={24} height={24} />
        </div>

        

        {/* User dropdown */}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-1 cursor-pointer hover:bg-gray-50 p-1 rounded-lg">
              <div className="h-10 w-10 bg-[#0cbc8b] rounded-full flex items-center justify-center text-white font-medium text-sm">
                GA
              </div>
              <ChevronDown size={16} className="text-gray-700" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};

export default Navbar;