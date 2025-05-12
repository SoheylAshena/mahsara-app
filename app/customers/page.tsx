"use client";

import Loading from "@/features/layout/components/Loading";
import CustomerList from "@/features/Customers/components/CustomerList";
import CustomerForm from "@/features/Customers/components/CustomerForm";
import CustomerStats from "@/features/Customers/components/CustomerStats";
import CustomerHeader from "@/features/Customers/components/CustomerHeader";
import CustomerSearch from "@/features/Customers/components/CustomerSearch";
import useCustomers from "@/features/Customers/hooks/useCustomers";

export default function CustomersPage() {
  const {
    loading,
    customers,
    isAddingCustomer,
    searchQuery,
    filteredCustomers,
    handleAddCustomer,
    handleDeleteCustomer,
    setSearchQuery,
    setIsAddingCustomer,
  } = useCustomers();

  if (loading) {
    return <Loading />;
  }

  return (
    <main className="bg-background mx-auto mt-20 min-h-screen w-full max-w-7xl px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <CustomerHeader onAddCustomer={() => setIsAddingCustomer(true)} />

        <CustomerStats customers={customers} />

        <CustomerSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        {isAddingCustomer && (
          <div className="mb-8">
            <CustomerForm onSubmit={handleAddCustomer} onCancel={() => setIsAddingCustomer(false)} />
          </div>
        )}

        <CustomerList customers={filteredCustomers} onDelete={handleDeleteCustomer} />
      </div>
    </main>
  );
}
