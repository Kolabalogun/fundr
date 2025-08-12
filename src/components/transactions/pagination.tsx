import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  totalResults: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ 
  currentPage, 
  totalPages, 
  startIndex, 
  endIndex, 
  totalResults, 
  onPageChange 
}: PaginationProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-5 gap-4">
      <p className="text-sm text-gray-700 text-center sm:text-left">
        Showing {startIndex + 1} to {Math.min(endIndex, totalResults)} of {totalResults} results
      </p>
      <nav className="flex items-center justify-center gap-2">
        <button 
          className="p-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" 
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          title="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        
        {/* Page numbers  */}
        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
          let pageNum;
          const maxPages = 5;
          if (totalPages <= maxPages) {
            pageNum = i + 1;
          } else if (currentPage <= Math.floor(maxPages / 2) + 1) {
            pageNum = i + 1;
          } else if (currentPage >= totalPages - Math.floor(maxPages / 2)) {
            pageNum = totalPages - maxPages + 1 + i;
          } else {
            pageNum = currentPage - Math.floor(maxPages / 2) + i;
          }
          
          return (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className={`px-3 py-1 text-sm border rounded font-medium transition-colors ${
                currentPage === pageNum
                  ? "border-blue-600 text-blue-600 bg-blue-50"
                  : "border-gray-300 hover:bg-gray-50"
              }`}
            >
              {pageNum}
            </button>
          );
        })}
        
        {totalPages > 5 && currentPage < totalPages - Math.floor(5 / 2) && (
          <>
            <span className="px-2 text-gray-500 hidden sm:inline">...</span>
            <button
              onClick={() => onPageChange(totalPages)}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition-colors hidden sm:inline-block"
            >
              {totalPages}
            </button>
          </>
        )}
        
        <button 
          className="p-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          title="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </nav>
    </div>
  );
}