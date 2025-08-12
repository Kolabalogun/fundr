import { Transaction } from "@/constants/transactions";

interface TransactionCardsProps {
  transactions: Transaction[];
}

export function TransactionCards({ transactions }: TransactionCardsProps) {
  return (
    <section className="lg:hidden">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Transactions</h3>
      <div className="space-y-4">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="bg-white border rounded-lg overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">AMOUNT:</span>
              <span className="text-sm font-medium text-gray-900">{transaction.amount}</span>
            </div>
            
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">TRANSACTION TYPE:</span>
                <span className="text-sm font-medium text-gray-900">{transaction.type.toUpperCase()}</span>
              </div>
            </div>
            
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">DATE:</span>
                <span className="text-sm font-medium text-gray-900">{transaction.date.toUpperCase()}, {transaction.time}</span>
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">STATUS:</span>
                <span
                  className={`inline-flex items-center px-3 gap-1.5 py-1 rounded-full text-xs font-medium ${
                    transaction.status === "Processed"
                      ? "bg-green-100 text-green-800 border border-green-200"
                      : "bg-red-100 text-red-800 border border-red-200"
                  }`}
                >
                  <div className={`h-1.5 w-1.5 rounded-full ${
                    transaction.status === "Processed"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}/>
                  <span>{transaction.status}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
