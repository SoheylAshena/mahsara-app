"use client";

import Loading from "@/components/Loading";
import CustomerList from "@/components/Customers/CustomerList";
import CustomerForm from "@/components/Customers/CustomerForm";
import CustomerStats from "@/components/Customers/CustomerStats";
import CustomerHeader from "@/components/Customers/CustomerHeader";
import CustomerSearch from "@/components/Customers/CustomerSearch";
import useCustomers from "@/Hooks/pages/Customers/useCustomers";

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
