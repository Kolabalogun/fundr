
"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const TimeFilter = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("Last 7 days");
  const [activeTab, setActiveTab] = useState("Last 7 days");

  const tabs = ["Today", "Last 7 days", "Last 30 days"];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg">
      {/*   Dropdown */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 font-medium">
        <span className="text-sm text-gray-600 whitespace-nowrap">Showing data for</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center justify-between sm:justify-start bg-white text-gray-700 gap-2 px-3 py-2 border rounded text-sm hover:bg-gray-50 w-full sm:w-auto">
              {selectedPeriod}
              <ChevronDown className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-full sm:w-auto">
            <DropdownMenuItem onClick={() => setSelectedPeriod("Today")}>
              Today
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelectedPeriod("Last 7 days")}>
              Last 7 days
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelectedPeriod("Last 30 days")}>
              Last 30 days
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/*   Tabs */}
      <div className="flex items-center gap-1 rounded-lg p-1 overflow-x-auto sm:overflow-visible">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 sm:px-5 py-2 sm:py-3 cursor-pointer text-xs sm:text-sm text-black rounded-md whitespace-nowrap flex-shrink-0 ${
              activeTab === tab
                ? "bg-[#ebf7fa]"
                : "hover:bg-[#ebf7fa]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeFilter;
