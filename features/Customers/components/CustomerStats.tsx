import { Customer } from "@/types";
import React from "react";

interface CustomerStatsProps {
  customers: Customer[];
}

const CustomerStats: React.FC<CustomerStatsProps> = ({ customers }) => {
  // Calculate statistics
  const totalCustomers = customers.length;

  // Calculate active customers (with at least one purchase)
  const activeCustomers = customers.filter((c) => c.total_purchases && c.total_purchases > 0).length;

  // Calculate inactive customers (with no purchases)
  const inactiveCustomers = totalCustomers - activeCustomers;

  // Calculate total revenue from all customers
  const totalRevenue = customers.reduce((sum, customer) => sum + (customer.total_spent || 0), 0);

  // Calculate average revenue per customer
  const avgRevenuePerCustomer = totalCustomers ? Math.round(totalRevenue / totalCustomers) : 0;

  // Calculate total purchases
  const totalPurchases = customers.reduce((sum, customer) => sum + (customer.total_purchases || 0), 0);

  // Find latest customer
  const latestCustomer = customers.length
    ? customers.reduce(
        (latest, current) => (new Date(current.created_at) > new Date(latest.created_at) ? current : latest),
        customers[0],
      )
    : null;

  // Define stat items
  const stats = [
    {
      label: "تعداد کل مشتریان",
      value: totalCustomers,
    },
    {
      label: "مشتریان فعال",
      value: activeCustomers,
    },
    {
      label: "مشتریان غیرفعال",
      value: inactiveCustomers,
    },
    {
      label: "مجموع خرید مشتریان",
      value: totalRevenue,
    },
    {
      label: "میانگین خرید هر مشتری",
      value: avgRevenuePerCustomer,
    },
    {
      label: "مجموع تعداد خرید",
      value: totalPurchases,
    },
  ];

  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="card border-primary flex items-center rounded-lg border-l-4 bg-white p-4 shadow-md transition-shadow duration-300 hover:shadow-lg"
          >
            <div className="w-full">
              <div className="mb-1 text-sm font-medium text-[var(--color-text-light)]">{stat.label}</div>
              <div className="flex items-center text-xl font-bold text-gray-800">
                {stat.value.toLocaleString("fa-IR")}
              </div>
            </div>
          </div>
        ))}
      </div>

      {latestCustomer && (
        <div className="card mt-6 p-4">
          <div className="mb-2 text-sm text-[var(--color-text-light)]">آخرین مشتری افزوده شده</div>
          <div className="flex items-center">
            <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent-1)]">
              <span>👤</span>
            </div>
            <div>
              <div className="font-medium">{latestCustomer.name}</div>
              <div className="text-xs text-[var(--color-text-light)]">
                {new Date(latestCustomer.created_at).toLocaleDateString("fa-IR")}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerStats;
