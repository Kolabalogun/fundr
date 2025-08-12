export default function LoadingPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-gray-50"  >
      <section className="text-center" aria-label="Loading application">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto" role="status" aria-hidden="true"></div>
        <h1 className="mt-4 text-lg font-medium text-gray-900">Loading FundR Dashboard...</h1>
        <span className="sr-only">Loading application, please wait</span>
      </section>
    </main>
  );
}