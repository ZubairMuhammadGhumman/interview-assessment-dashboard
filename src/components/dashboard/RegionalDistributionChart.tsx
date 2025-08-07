import React from "react";

interface RegionalData {
  name: string;
  count: number;
  percentage: number;
  width: number;
}

interface RegionalDistributionChartProps {
  data: RegionalData[];
}

export const RegionalDistributionChart: React.FC<RegionalDistributionChartProps> = ({ data }) => {
  return (
    <div className="flex flex-col gap-4 py-3 w-full">
      {data.map((region) => (
        <div
          key={region.name}
          className="flex items-center gap-4 flex-1 w-full"
        >
          <div className="w-[50px] flex justify-between items-center">
            <span className="font-bold text-[#4c7299] text-[13px] leading-5 font-['Inter',Helvetica]">
              {region.name}
            </span>
            <span className="text-xs text-[#4c7299] font-['Inter',Helvetica]">
              {region.count}
            </span>
          </div>
          <div className="flex-1 h-6 bg-[#f0f4f8] rounded-sm overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#4c7299] to-[#6b8db5] border-r-2 border-[#4c7299] transition-all duration-500 hover:from-[#3a5a7a] hover:to-[#5a7ca5] cursor-pointer"
              style={{ width: `${region.width}px`, maxWidth: '100%' }}
              title={`${region.name}: ${region.count} customers (${region.percentage}%)`}
            />
          </div>
          <span className="text-xs text-[#4c7299] w-8 text-right font-['Inter',Helvetica]">
            {region.percentage}%
          </span>
        </div>
      ))}
    </div>
  );
};