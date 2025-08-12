"use client";
import { ChevronDown, CloudUpload, CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { DateRange } from "react-day-picker";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

interface TransactionFiltersProps {
  selectedAccount: string;
  date: DateRange | undefined;
  onAccountChange: (account: string) => void;
  onDateChange: (date: DateRange | undefined) => void;
  onExport: () => void;
}

export function TransactionFilters({ 
  selectedAccount, 
  date, 
  onAccountChange, 
  onDateChange, 
  onExport 
}: TransactionFiltersProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b py-4 gap-4">
      {/*Mobile Account Filter and Export  */}
      <section className="flex lg:hidden items-center justify-between gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 px-4 py-2 font-medium cursor-pointer rounded-lg hover:bg-gray-50 text-sm">
              {selectedAccount}
              <ChevronDown className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => onAccountChange("All Accounts")}>
              All Accounts
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onAccountChange("FundR Bank")}>
              FundR Bank
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <button 
          onClick={onExport}
          className="flex items-center justify-center gap-2 px-4 py-2 border rounded-lg bg-white cursor-pointer hover:bg-gray-50 text-sm transition-colors"
        >
          <CloudUpload className="h-4 w-4" />
          <span>Export</span>
        </button>
      </section>

      {/* Account Filter    */}
      <section className="hidden lg:block w-full lg:w-auto">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center justify-between lg:justify-start gap-2 px-4 py-2 font-medium cursor-pointer rounded-lg hover:bg-gray-50 text-sm w-full lg:w-auto">
              {selectedAccount}
              <ChevronDown className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-full lg:w-auto">
            <DropdownMenuItem onClick={() => onAccountChange("All Accounts")}>
              All Accounts
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onAccountChange("FundR Bank")}>
              FundR Bank
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      {/* Date Range and Export    */}
      <section className="hidden lg:flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-sm text-gray-600">
          <span className="whitespace-nowrap">Select Date Range:</span>
          <Popover>
            <PopoverTrigger asChild>
              <button
                className={cn(
                  "flex items-center justify-between sm:justify-start gap-2 px-3 py-2 border text-sm rounded-lg bg-white cursor-pointer hover:bg-gray-50 transition-colors w-full sm:w-auto",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">
                  {date?.from ? (
                    date.to ? (
                      <>
                        {format(date.from, "MMM dd")} - {format(date.to, "MMM dd, y")}
                      </>
                    ) : (
                      format(date.from, "LLL dd, y")
                    )
                  ) : (
                    "Pick a date range"
                  )}
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={onDateChange}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </div>
        <button 
          onClick={onExport}
          className="flex items-center justify-center gap-2 px-4 py-2 border rounded-lg bg-white cursor-pointer hover:bg-gray-50 text-sm transition-colors w-full sm:w-auto"
        >
          <CloudUpload className="h-4 w-4" />
          <span>Export</span>
        </button>
      </section>

      {/*Mobile Date Range   */}
      <section className="flex lg:hidden items-center gap-3 text-sm text-gray-600">
        <span className="whitespace-nowrap">Select Date Range:</span>
        <Popover>
          <PopoverTrigger asChild>
            <button
              className={cn(
                "flex items-center gap-2 px-3 py-2 border text-sm rounded-lg bg-white cursor-pointer hover:bg-gray-50 transition-colors flex-1",
                !date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">
                {date?.from ? (
                  date.to ? (
                    <>
                      {format(date.from, "MMM dd")} - {format(date.to, "MMM dd, y")}
                    </>
                  ) : (
                    format(date.from, "LLL dd, y")
                  )
                ) : (
                  "Pick a date range"
                )}
              </span>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CalendarComponent
              initialFocus
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={onDateChange}
              numberOfMonths={1}
            />
          </PopoverContent>
        </Popover>
      </section>
    </div>
  );
}
