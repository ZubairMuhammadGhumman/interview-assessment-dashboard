import React from "react";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Customer } from "../../data/customerData";

interface CustomerTableProps {
  customers: Customer[];
}

export const CustomerTable: React.FC<CustomerTableProps> = ({ customers }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800 hover:bg-green-200' 
      : 'bg-red-100 text-red-800 hover:bg-red-200';
  };

  const calculateTotalSales = (customer: Customer) => {
    return customer.salesPerMonth.reduce((total, month) => total + month.sales, 0);
  };

  return (
    <Card className="w-full bg-[#f7f9fc] rounded-xl overflow-hidden border border-solid border-[#cedbe8]">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-[#f7f9fc]">
            <TableRow>
              <TableHead className="min-w-[200px] px-4 py-3 font-['Inter',Helvetica] font-medium text-[#0c141c] text-sm">
                Name
              </TableHead>
              <TableHead className="min-w-[180px] px-4 py-3 font-['Inter',Helvetica] font-medium text-[#0c141c] text-sm">
                Contact
              </TableHead>
              <TableHead className="min-w-[140px] px-4 py-3 font-['Inter',Helvetica] font-medium text-[#0c141c] text-sm">
                Last Interaction
              </TableHead>
              <TableHead className="min-w-[100px] px-4 py-3 font-['Inter',Helvetica] font-medium text-[#0c141c] text-sm">
                Status
              </TableHead>
              <TableHead className="min-w-[120px] px-4 py-3 font-['Inter',Helvetica] font-medium text-[#0c141c] text-sm">
                Region
              </TableHead>
              <TableHead className="min-w-[140px] px-4 py-3 font-['Inter',Helvetica] font-medium text-[#0c141c] text-sm text-right">
                Total Sales
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer, index) => (
              <TableRow
                key={`${customer.name}-${index}`}
                className="h-[72px] border-t border-[#e5e8ea] hover:bg-[#f0f4f8] transition-colors"
              >
                <TableCell className="px-4 py-2 font-['Inter',Helvetica] font-medium text-[#0c141c] text-sm">
                  {customer.name}
                </TableCell>
                <TableCell className="px-4 py-2 font-['Inter',Helvetica] font-normal text-[#4c7299] text-sm">
                  {customer.contact}
                </TableCell>
                <TableCell className="px-4 py-2 font-['Inter',Helvetica] font-normal text-[#4c7299] text-sm">
                  {formatDate(customer.lastInteraction)}
                </TableCell>
                <TableCell className="px-4 py-2">
                  <Badge
                    className={`min-w-[70px] h-7 px-3 py-0 rounded-full font-medium font-['Inter',Helvetica] text-xs capitalize transition-colors ${getStatusColor(customer.status)}`}
                    variant="secondary"
                  >
                    {customer.status}
                  </Badge>
                </TableCell>
                <TableCell className="px-4 py-2 font-['Inter',Helvetica] font-normal text-[#4c7299] text-sm capitalize">
                  {customer.region}
                </TableCell>
                <TableCell className="px-4 py-2 font-['Inter',Helvetica] font-semibold text-[#0c141c] text-sm text-right">
                  ${calculateTotalSales(customer).toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
};