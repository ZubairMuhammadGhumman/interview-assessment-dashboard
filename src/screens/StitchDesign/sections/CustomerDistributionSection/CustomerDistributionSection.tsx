import React from "react";
import { DashboardHeader } from "../../../../components/dashboard/DashboardHeader";
import { customerData } from "../../../../data/customerData";
import { calculateTotalSales } from "../../../../utils/dataCalculations";

export const CustomerDistributionSection = (): JSX.Element => {
  const totalSales = calculateTotalSales(customerData);
  const activeCustomers = customerData.filter(c => c.status === 'active').length;
  const totalCustomers = customerData.length;

  return (
    <section className="w-full py-4 px-4 sm:px-6">
      <DashboardHeader 
        totalSales={totalSales}
        activeCustomers={activeCustomers}
        totalCustomers={totalCustomers}
      />
    </section>
  );
};