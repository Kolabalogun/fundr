"use client";
import { useState } from "react";
import { DateRange } from "react-day-picker";
import { allTransactions } from "@/constants/transactions";
import { SelectionInfo } from "@/components/transactions/selectionInfo";
import { TransactionTable } from "@/components/transactions/transactionTable";
import { TransactionCards } from "@/components/transactions/cards";
import { Pagination } from "@/components/transactions/pagination";
import { TransactionFilters } from "@/components/transactions/filters";
 

const ITEMS_PER_PAGE = 6;

export default function TransactionsPage() {
  const [selectedAccount, setSelectedAccount] = useState("All Accounts");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [date, setDate] = useState<DateRange | undefined>(undefined);

  // Function for transaction date
  const parseTransactionDate = (dateString: string) => {
    return new Date(dateString);
  };

  // Filter fuction
  const filteredTransactions = allTransactions.filter(transaction => {
    // Filter by account
    let accountMatch = false;
    if (selectedAccount === "All Accounts") {
      accountMatch = transaction.account === "All Accounts";
    } else {
      accountMatch = transaction.account === selectedAccount;
    }

    if (!accountMatch) return false;

    // Filter by date range if dates are selected
    if (date?.from && date?.to) {
      const transactionDate = parseTransactionDate(transaction.date);
      const fromDate = new Date(date.from);
      const toDate = new Date(date.to);
      
      fromDate.setHours(0, 0, 0, 0);
      toDate.setHours(23, 59, 59, 999);
      
      return transactionDate >= fromDate && transactionDate <= toDate;
    }

    return true;
  });

  // Pagination 
  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentTransactions = filteredTransactions.slice(startIndex, endIndex);
  const totalResults = filteredTransactions.length;

  // handle slectct FUnction
  const handleSelectAll = () => {
    const currentTransactionIds = currentTransactions.map(t => t.id);
    if (selectedRows.length === currentTransactionIds.length && 
        currentTransactionIds.every(id => selectedRows.includes(id))) {
      setSelectedRows(selectedRows.filter(id => !currentTransactionIds.includes(id)));
    } else {
      const newSelectedRows = [...new Set([...selectedRows, ...currentTransactionIds])];
      setSelectedRows(newSelectedRows);
    }
  };

  const handleSelectRow = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter(rowId => rowId !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Handle Account Change
  const handleAccountChange = (account: string) => {
    setSelectedAccount(account);
    setCurrentPage(1);  
    setSelectedRows([]);  
  };

  // Handle Date Change
  const handleDateChange = (newDate: DateRange | undefined) => {
    setDate(newDate);
    setCurrentPage(1); 
    setSelectedRows([]); 
  };

  // Handle Table Export

  const handleExport = () => {
    // Create CSV content
    const headers = ["Amount", "Transaction ID", "Transaction Type", "Date", "Time", "Status"];
    const csvContent = [
      headers.join(","),
      ...filteredTransactions.map(transaction => [
        transaction.amount, 
        transaction.transactionId,
        transaction.type,
        transaction.date,
        transaction.time,
        transaction.status
      ].join(","))
    ].join("\n");

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `transactions_${selectedAccount.replace(/\s+/g, "_")}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const currentTransactionIds = currentTransactions.map(t => t.id);
  const isAllCurrentPageSelected = currentTransactionIds.length > 0 && 
    currentTransactionIds.every(id => selectedRows.includes(id));

  return (
    <main className="space-y-8 sm:space-y-16 bg-white min-h-screen">
      <TransactionFilters
        selectedAccount={selectedAccount}
        date={date}
        onAccountChange={handleAccountChange}
        onDateChange={handleDateChange}
        onExport={handleExport}
      />

      <SelectionInfo
        selectedCount={selectedRows.length}
        onClearSelection={() => setSelectedRows([])}
      />

      <TransactionTable
        transactions={currentTransactions}
        selectedRows={selectedRows}
        onSelectAll={handleSelectAll}
        onSelectRow={handleSelectRow}
        isAllCurrentPageSelected={isAllCurrentPageSelected}
      />

      <TransactionCards transactions={currentTransactions} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        startIndex={startIndex}
        endIndex={endIndex}
        totalResults={totalResults}
        onPageChange={handlePageChange}
      />
    </main>
  );
}