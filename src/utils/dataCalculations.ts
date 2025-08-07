import { Customer } from '../data/customerData';

export const calculateQuarterlySales = (customers: Customer[]) => {
  const quarters = {
    Q1: ['January', 'February', 'March'],
    Q2: ['April', 'May', 'June'],
    Q3: ['July', 'August', 'September'],
    Q4: ['October', 'November', 'December']
  };

  const quarterlySales = Object.entries(quarters).map(([quarter, months]) => {
    const totalSales = customers.reduce((total, customer) => {
      const quarterSales = customer.salesPerMonth
        .filter(month => months.includes(month.month))
        .reduce((sum, month) => sum + month.sales, 0);
      return total + quarterSales;
    }, 0);

    return {
      quarter,
      sales: totalSales,
      height: Math.max(20, (totalSales / 50000) * 137) // Scale height based on sales
    };
  });

  return quarterlySales;
};

export const calculateRegionalDistribution = (customers: Customer[]) => {
  const regionCounts = customers.reduce((acc, customer) => {
    acc[customer.region] = (acc[customer.region] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalCustomers = customers.length;
  const maxCount = Math.max(...Object.values(regionCounts));

  return Object.entries(regionCounts).map(([region, count]) => ({
    name: region.charAt(0).toUpperCase() + region.slice(1),
    count,
    percentage: Math.round((count / totalCustomers) * 100),
    width: Math.max(70, (count / maxCount) * 316) // Scale width based on count
  }));
};

export const calculateTotalSales = (customers: Customer[]) => {
  return customers.reduce((total, customer) => {
    const customerTotal = customer.salesPerMonth.reduce((sum, month) => sum + month.sales, 0);
    return total + customerTotal;
  }, 0);
};

export const calculateGrowthRate = (customers: Customer[]) => {
  const currentMonthSales = customers.reduce((total, customer) => {
    const mayData = customer.salesPerMonth.find(m => m.month === 'May');
    return total + (mayData?.sales || 0);
  }, 0);

  const previousMonthSales = customers.reduce((total, customer) => {
    const aprilData = customer.salesPerMonth.find(m => m.month === 'April');
    return total + (aprilData?.sales || 0);
  }, 0);

  if (previousMonthSales === 0) return 0;
  return Math.round(((currentMonthSales - previousMonthSales) / previousMonthSales) * 100);
};