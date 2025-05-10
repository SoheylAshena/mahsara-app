import React, { useState } from "react";
import Link from "next/link";

interface Customer {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  total_purchases?: number;
  total_spent?: number;
  last_purchase_date?: string;
  created_at: string;
}

interface CustomerListProps {
  customers: Customer[];
  onDelete: (id: string) => void;
}

const CustomerList: React.FC<CustomerListProps> = ({ customers, onDelete }) => {
  const [expandedCustomer, setExpandedCustomer] = useState<string | null>(null);

  const toggleExpand = (customerId: string) => {
    if (expandedCustomer === customerId) {
      setExpandedCustomer(null);
    } else {
      setExpandedCustomer(customerId);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("fa-IR");
  };

  if (customers.length === 0) {
    return (
      <div className="card p-8 text-center text-[var(--color-text-light)]">
        مشتری یافت نشد
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[var(--color-card-border)]">
          <thead className="bg-[var(--color-accent-3)]">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-right text-xs font-medium text-[var(--color-text-light)] uppercase tracking-wider"
              >
                نام
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-right text-xs font-medium text-[var(--color-text-light)] uppercase tracking-wider"
              >
                اطلاعات تماس
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-right text-xs font-medium text-[var(--color-text-light)] uppercase tracking-wider"
              >
                تعداد خرید
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-right text-xs font-medium text-[var(--color-text-light)] uppercase tracking-wider"
              >
                مبلغ کل خرید
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-right text-xs font-medium text-[var(--color-text-light)] uppercase tracking-wider"
              >
                آخرین خرید
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-right text-xs font-medium text-[var(--color-text-light)] uppercase tracking-wider"
              >
                عملیات
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[var(--color-card-border)]">
            {customers.map((customer) => (
              <React.Fragment key={customer.id}>
                <tr
                  className={`hover:bg-[var(--color-accent-3)] cursor-pointer transition-colors duration-150 ${
                    expandedCustomer === customer.id
                      ? "bg-[var(--color-accent-3)]"
                      : ""
                  }`}
                  onClick={() => toggleExpand(customer.id)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-[var(--color-text)]">
                      {customer.name}
                    </div>
                    <div className="text-xs text-[var(--color-text-light)]">
                      {formatDate(customer.created_at)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      {customer.phone && (
                        <div className="flex items-center">
                          <span className="text-xs ml-1">📱</span>
                          <span>{customer.phone}</span>
                        </div>
                      )}
                      {customer.email && (
                        <div className="flex items-center">
                          <span className="text-xs ml-1">📧</span>
                          <span>{customer.email}</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {customer.total_purchases || 0}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {(customer.total_spent || 0).toLocaleString()} تومان
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {formatDate(customer.last_purchase_date)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex space-x-2 space-x-reverse">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (
                            window.confirm(
                              "آیا از حذف این مشتری اطمینان دارید؟"
                            )
                          ) {
                            onDelete(customer.id);
                          }
                        }}
                        className="text-[var(--color-error)] hover:text-[var(--color-error)] transition-colors"
                      >
                        حذف
                      </button>
                      <Link
                        href={`/customers/${customer.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] transition-colors"
                      >
                        ویرایش
                      </Link>
                    </div>
                  </td>
                </tr>
                {expandedCustomer === customer.id && (
                  <tr className="bg-[var(--color-accent-3)]">
                    <td colSpan={6} className="px-6 py-4">
                      <div className="text-sm">
                        <h4 className="font-medium mb-2">تاریخچه خرید</h4>
                        <div className="text-center py-4 text-[var(--color-text-light)]">
                          اطلاعات تاریخچه خرید در دسترس نیست
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerList;
