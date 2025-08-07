import React from "react";
import { MetricCard } from "../../../../components/dashboard/MetricCard";
import { QuarterlySalesChart } from "../../../../components/dashboard/QuarterlySalesChart";
import { RegionalDistributionChart } from "../../../../components/dashboard/RegionalDistributionChart";
import { customerData } from "../../../../data/customerData";
import { 
  calculateQuarterlySales, 
  calculateRegionalDistribution, 
  calculateTotalSales,
  calculateGrowthRate 
} from "../../../../utils/dataCalculations";

export const CustomerListSection = (): JSX.Element => {
  const quarterlySales = calculateQuarterlySales(customerData);
  const regionalDistribution = calculateRegionalDistribution(customerData);
  const totalSales = calculateTotalSales(customerData);
  const growthRate = calculateGrowthRate(customerData);

  return (
    <div className="flex flex-col lg:flex-row items-start gap-4 px-4 py-6 w-full">
      <MetricCard
        title="Quarterly Sales"
        value={`$${totalSales.toLocaleString()}`}
        subtitle="Last Quarter"
        badge={{
          text: `${growthRate >= 0 ? '+' : ''}${growthRate}%`,
          variant: growthRate >= 0 ? 'positive' : 'negative'
        }}
        className="w-full lg:w-1/2"
      >
        <QuarterlySalesChart data={quarterlySales} />
      </MetricCard>

      <MetricCard
        title="Customer Distribution by Region"
        value={`${customerData.length} Customers`}
        subtitle="Current"
        badge={{
          text: "+5%",
          variant: 'positive'
        }}
        className="w-full lg:w-1/2"
      >
        <RegionalDistributionChart data={regionalDistribution} />
      </MetricCard>
    </div>
  );
};