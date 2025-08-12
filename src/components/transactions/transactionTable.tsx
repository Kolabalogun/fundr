interface Transaction {
  id: string;
  amount: string;
  transactionId: string;
  type: string;
  date: string;
  time: string;
  status: string;
}

interface TransactionTableProps {
  transactions: Transaction[];
  selectedRows: string[];
  onSelectAll: () => void;
  onSelectRow: (id: string) => void;
  isAllCurrentPageSelected: boolean;
}

export function TransactionTable({ 
  transactions, 
  selectedRows, 
  onSelectAll, 
  onSelectRow, 
  isAllCurrentPageSelected 
}: TransactionTableProps) {
  return (
    <section className="hidden lg:block rounded-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr className="border-b border-gray-200">
            <th className="text-left p-4 w-12">
              <input
                type="checkbox"
                checked={isAllCurrentPageSelected}
                onChange={onSelectAll}
                className="rounded border-gray-300"
                title={isAllCurrentPageSelected ? "Unselect all on this page" : "Select all on this page"}
              />
            </th>
            <th className="text-left p-4 text-sm font-medium text-gray-500 font-sans uppercase tracking-wide">
              Amount
            </th>
            <th className="text-left p-4 text-sm font-medium text-gray-500 font-sans uppercase tracking-wide">
              Transaction ID
            </th>
            <th className="text-left p-4 text-sm font-medium text-gray-500 font-sans uppercase tracking-wide">
              Transaction Type
            </th>
            <th className="text-left p-4 text-sm font-medium text-gray-500 font-sans uppercase tracking-wide">
              Date
            </th>
            <th className="text-left p-4 text-sm font-medium text-gray-500 font-sans uppercase tracking-wide">
              Time
            </th>
            <th className="text-left p-4 text-sm font-medium text-gray-500 font-sans uppercase tracking-wide">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y border rounded-2xl divide-gray-200 bg-white">
          {transactions.map((transaction) => (
            <tr key={transaction.id} className="hover:bg-gray-50">
              <td className="p-4">
                <input
                  type="checkbox"
                  checked={selectedRows.includes(transaction.id)}
                  onChange={() => onSelectRow(transaction.id)}
                  className="rounded border-gray-300"
                />
              </td>
              <td className="p-4 text-sm font-medium text-gray-900">
                {transaction.amount}
              </td>
              <td className="p-4 text-gray-600 text-sm">
                {transaction.transactionId}
              </td>
              <td className="p-4 text-gray-600 text-sm">
                {transaction.type}
              </td>
              <td className="p-4 text-gray-600 text-sm">
                {transaction.date}
              </td>
              <td className="p-4 text-gray-600 text-sm">
                {transaction.time}
              </td>
              <td className="p-4">
                <span
                  className={`inline-flex items-center px-3 gap-1.5 py-1 rounded-full text-xs font-medium ${
                    transaction.status === "Processed"
                      ? "bg-green-100 text-green-800 border border-[#5dc090]"
                      : "bg-red-100 text-red-800 border border-[#f14156]"
                  }`}
                >
                  <div className={`h-1.5 w-1.5 rounded-full ${
                    transaction.status === "Processed"
                      ? "bg-[#92ef80]"
                      : "bg-[#f14156]"
                  }`}/>
                  <span>{transaction.status}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
