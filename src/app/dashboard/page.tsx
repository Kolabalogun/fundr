 
import AccountDetails from "@/components/dashboard/accountdetails";
import RevenueChart from "@/components/dashboard/revenuechart";
import Tab from "@/components/dashboard/tab";
import TimeFilter from "@/components/dashboard/timeFIlter";
 
export default function DashboardPage() {
 
  
  return (
    <main className="space-y-14">
      {/* Header */}
      <Tab/>
   
      {/* Account Details  */}
      <AccountDetails />

<div className="border rounded-lg p-5 space-y-10">
      {/* Time Filter */}
      <TimeFilter />

      {/* Revenue Chart */}
      <RevenueChart />
      </div>
    </main>
  );
}