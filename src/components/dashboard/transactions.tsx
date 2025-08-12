// src/app/dashboard/transactions/page.tsx
"use client";
import { useState } from "react";
import { ChevronDown, Calendar, Download, ChevronLeft, ChevronRight } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Transaction {
  id: string;
  amount: string;
  transactionId: string;
  type: string;
  date: string;
  time: string;
  status: "Processed" | "Failed";
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    amount: "₦43,644",
    transactionId: "TR_8401857902",
    type: "Transfer",
    date: "Feb 12, 2022",
    time: "10:30AM",
    status: "Processed",
  },
  {
    id: "2",
    amount: "₦35,471",
    transactionId: "TR_8401857902",
    type: "Withdrawal",
    date: "Feb 12, 2022",
    time: "10:30AM",
    status: "Failed",
  },
  {
    id: "3",
    amount: "₦43,644",
    transactionId: "TR_8401857902",
    type: "Deposit",
    date: "Feb 12, 2022",
    time: "10:30AM",
    status: "Processed",
  },
  {
    id: "4",
    amount: "₦35,471",
    transactionId: "TR_8401857902",
    type: "Request",
    date: "Feb 12, 2022",
    time: "10:30AM",
    status: "Failed",
  },
  {
    id: "5",
    amount: "₦43,644",
    transactionId: "TR_8401857902",
    type: "Transfer",
    date: "Feb 12, 2022",
    time: "10:30AM",
    status: "Processed",
  },
  {
    id: "6",
    amount: "₦35,471",
    transactionId: "TR_8401857902",
    type: "Transfer",
    date: "Feb 12, 2022",
    time: "10:30AM",
    status: "Failed",
  },
  {
    id: "7",
    amount: "₦38,948",
    transactionId: "TR_8401857902",
    type: "Transfer",
    date: "Feb 12, 2022",
    time: "10:30AM",
    status: "Processed",
  },
];

export default function TransactionsPage() {
  const [selectedAccount, setSelectedAccount] = useState("All Accounts");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const handleSelectAll = () => {
    if (selectedRows.length === mockTransactions.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(mockTransactions.map(t => t.id));
    }
  };

  const handleSelectRow = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter(rowId => rowId !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
                {selectedAccount}
                <ChevronDown className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setSelectedAccount("All Accounts")}>
                All Accounts
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedAccount("Sterling Bank")}>
                Sterling Bank
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Select Date Range:</span>
            <button className="flex items-center gap-2 px-3 py-1 border rounded hover:bg-gray-50">
              <Calendar className="h-4 w-4" />
              June 6, 2023 - Jun 15, 2023
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === mockTransactions.length}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300"
                  />
                </th>
                <th className="text-left p-4 text-sm font-medium text-gray-700">AMOUNT</th>
                <th className="text-left p-4 text-sm font-medium text-gray-700">TRANSACTION ID</th>
                <th className="text-left p-4 text-sm font-medium text-gray-700">TRANSACTION TYPE</th>
                <th className="text-left p-4 text-sm font-medium text-gray-700">DATE</th>
                <th className="text-left p-4 text-sm font-medium text-gray-700">TIME</th>
                <th className="text-left p-4 text-sm font-medium text-gray-700">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(transaction.id)}
                      onChange={() => handleSelectRow(transaction.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="p-4 font-medium text-gray-900">{transaction.amount}</td>
                  <td className="p-4 text-gray-600">{transaction.transactionId}</td>
                  <td className="p-4 text-gray-600">{transaction.type}</td>
                  <td className="p-4 text-gray-600">{transaction.date}</td>
                  <td className="p-4 text-gray-600">{transaction.time}</td>
                  <td className="p-4">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        transaction.status === "Processed"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t">
          <p className="text-sm text-gray-700">
            Showing 6 of 20 results
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 border rounded hover:bg-gray-50" disabled>
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded">1</button>
            <button className="px-3 py-1 border rounded hover:bg-gray-50">2</button>
            <span className="px-2">...</span>
            <button className="px-3 py-1 border rounded hover:bg-gray-50">9</button>
            <button className="p-2 border rounded hover:bg-gray-50">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}