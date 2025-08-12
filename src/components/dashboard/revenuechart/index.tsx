"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { CustomTooltip } from "./customTooltip";
import { RevenueChartMockData } from "@/constants/dashboard";

const RevenueChart = () => {
  return (
    <section className="bg-white rounded-lg border p-4 sm:p-6">
      <div className="space-y-6 sm:space-y-10">
        {/* Top */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-700">Revenue</h2>
              <span className="text-sm text-gray-800">
                <span className="text-green-500">+0.00%</span> vs Last 7 days
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
              <data value="0" className="text-2xl sm:text-3xl font-bold text-gray-700">
                ₦0.00
              </data>
              <span className="text-sm text-gray-800">in total value</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={RevenueChartMockData}
              margin={{ 
                top: 20, 
                right: 10, 
                left: 10, 
                bottom: 5 
              }}
            >
              <CartesianGrid
                strokeDasharray="0"
                stroke="#E5E7EB"
                horizontal={true}
                vertical={false}
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9CA3AF", fontSize: 10 }}
                className="text-xs sm:text-sm"
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9CA3AF", fontSize: 10 }}
                tickFormatter={(value) => `${value / 1000}K`}
                className="text-xs sm:text-sm"
                width={40}
              />

    
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ fill: "rgba(249, 158, 11, 0.1)" }}
              />

              <Bar
                dataKey="value"
                fill="#F59E0B"
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default RevenueChart;