import React from "react";
import { CustomerTable } from "../../../../components/dashboard/CustomerTable";
import { customerData } from "../../../../data/customerData";

export const CustomerOverviewSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start px-4 py-3 relative self-stretch w-full">
      <CustomerTable customers={customerData} />
    </section>
  );
};