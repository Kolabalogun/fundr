import React from 'react';
import { Construction,   } from 'lucide-react';

const GetStartedPage = () => {
  return (
    <main className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-md mx-auto">
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full">
            <Construction className="w-8 h-8 text-orange-600" />
          </div>
        </div>

        <h1 className="text-2xl font-semibold text-gray-900 mb-3">
          Under Development
        </h1>
        
        <p className="text-gray-600 mb-6">
                 This page is still under development. Check Dashboard and Transaction Page.

        </p>

        
      </div>
    </main>
  );
};

export default GetStartedPage;