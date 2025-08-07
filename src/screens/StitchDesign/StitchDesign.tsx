import React from "react";
import { CustomerDistributionSection } from "./sections/CustomerDistributionSection";
import { CustomerListSection } from "./sections/CustomerListSection";
import { CustomerOverviewSection } from "./sections/CustomerOverviewSection";
import { SalesPerformanceSection } from "./sections/SalesPerformanceSection";

export const StitchDesign = (): JSX.Element => {
  return (
    <main className="flex flex-col w-full bg-white min-h-screen">
      <div className="flex flex-col w-full bg-[#f7f9fc]">
        <section className="w-full">
          <SalesPerformanceSection />
        </section>

        <section className="px-4 sm:px-8 lg:px-16 xl:px-40 py-5 w-full">
          <div className="flex flex-col max-w-[1200px] w-full mx-auto">
            <CustomerDistributionSection />

            <div className="pt-5 pb-3 px-4 sm:px-6 w-full">
              <h2 className="font-bold text-[22px] text-[#0c141c] font-['Inter',Helvetica] leading-7">
                Sales Performance
              </h2>
            </div>

            <CustomerListSection />

            <div className="pt-5 pb-3 px-4 sm:px-6 w-full">
              <h2 className="font-bold text-[22px] text-[#0c141c] font-['Inter',Helvetica] leading-7">
                Customer Overview
              </h2>
            </div>

            <CustomerOverviewSection />
          </div>
        </section>
      </div>
    </main>
  );
};
