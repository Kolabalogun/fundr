"use client";
import { Copy } from "lucide-react";
import { useState } from "react";

interface AccountDetail {
  id: string;
  bankName: string;
  accountNumber: string;
  businessName: string;
}

const AccountDetails = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Account details data
  const accountDetails: AccountDetail[] = [
    {
      id: "1",
      bankName: "STERLING BANK",
      accountNumber: "8000000000",
      businessName: "OGEDENGBE FRUITS STORE",
    },
    // You can add more accounts here
    // {
    //   id: "2", 
    //   bankName: "ACCESS BANK",
    //   accountNumber: "1234567890",
    //   businessName: "OGEDENGBE FRUITS STORE",
    // },
  ];

  const handleCopy = (accountNumber: string, id: string) => {
    navigator.clipboard.writeText(accountNumber);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4 flex">
      {accountDetails.map((account) => (
        <div key={account.id} className="bg-white rounded-lg border py-6 px-10">
          <div className="space-y-4">
            <section>
              <h2 className="text-xs text-gray-500 uppercase font-medium  tracking-wide">
                ACCOUNT DETAILS
              </h2>
              <p className="text-sm font-medium text-gray-700 mt-1">
                {account.bankName}
              </p>
            </section>
            
            <section className="flex items-center gap-8">
              <span className="text-2xl font-bold text-gray-900">
                {account.accountNumber}
              </span>
              <button
                onClick={() => handleCopy(account.accountNumber, account.id)}
                className="flex items-center cursor-pointer text-xs gap-1 px-3 py-1.5 bg-[#ecddf6] text-purple-700 rounded-md font-  hover:bg-purple-100 transition-colors"
                aria-label={
                  copiedId === account.id 
                    ? "Account number copied" 
                    : "Copy account number"
                }
              >
                <Copy className="h-3 w-3" />
                {copiedId === account.id ? "Copied!" : "Copy"}
              </button>
            </section>

          
          </div>
        </div>
      ))}
    </div>
  );
};

export default AccountDetails;