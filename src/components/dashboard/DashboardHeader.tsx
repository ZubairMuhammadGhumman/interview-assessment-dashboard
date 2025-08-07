import React from "react";

interface DashboardHeaderProps {
  totalSales: number;
  activeCustomers: number;
  totalCustomers: number;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  totalSales,
  activeCustomers,
  totalCustomers
}) => {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-[32px] font-bold text-[#0c141c] leading-10 font-['Inter',Helvetica]">
        Dashboard
      </h1>
      <p className="text-sm text-[#4c7299] leading-[21px] font-['Inter',Helvetica]">
        Overview of your sales performance and customer interactions. 
        Total sales: <span className="font-semibold">${totalSales.toLocaleString()}</span> | 
        Active customers: <span className="font-semibold">{activeCustomers}/{totalCustomers}</span>
      </p>
    </div>
  );
};