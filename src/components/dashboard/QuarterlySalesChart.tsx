import React from "react";

interface QuarterlySalesData {
  quarter: string;
  sales: number;
  height: number;
}

interface QuarterlySalesChartProps {
  data: QuarterlySalesData[];
}

export const QuarterlySalesChart: React.FC<QuarterlySalesChartProps> = ({ data }) => {
  return (
    <div className="flex items-end gap-6 px-3 py-0 w-full">
      {data.map((quarter) => (
        <div
          key={quarter.quarter}
          className="flex flex-col items-center gap-6 flex-1"
        >
          <div className="flex flex-col items-center gap-2 w-full">
            <span className="text-xs text-[#4c7299] font-medium font-['Inter',Helvetica]">
              ${(quarter.sales / 1000).toFixed(0)}k
            </span>
            <div 
              className="w-full bg-[#e8edf2] border-t-4 border-[#4c7299] transition-all duration-300 hover:bg-[#d1dce6] cursor-pointer"
              style={{ height: `${quarter.height}px` }}
              title={`${quarter.quarter}: $${quarter.sales.toLocaleString()}`}
            />
          </div>
          <div className="h-5">
            <span className="font-bold text-[#4c7299] text-[13px] leading-5 whitespace-nowrap font-['Inter',Helvetica]">
              {quarter.quarter}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};