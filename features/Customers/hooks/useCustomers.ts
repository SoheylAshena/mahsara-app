import { supabase } from "@/services/supabaseClient";
import { Customer } from "@/types";
import { useEffect, useState } from "react";

const useCustomers = () => {
  const [loading, setLoading] = useState(true);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isAddingCustomer, setIsAddingCustomer] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);

  // Fetch customers data
  useEffect(() => {
    async function fetchCustomers() {
      try {
        setLoading(true);

        // Get customers
        const { data: customersData } = await supabase
          .from("customers")
          .select("*")
          .order("created_at", { ascending: false });

        if (customersData) {
          setCustomers(customersData);
          setFilteredCustomers(customersData);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching customers:", error);
        setLoading(false);
      }
    }

    fetchCustomers();
  }, []);

  // Filter customers based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredCustomers(customers);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(query) ||
        customer.phone?.toLowerCase().includes(query) ||
        customer.email?.toLowerCase().includes(query),
    );

    setFilteredCustomers(filtered);
  }, [searchQuery, customers]);

  // Handle adding a new customer
  const handleAddCustomer = async (customerData: Omit<Customer, "id" | "created_at">) => {
    try {
      const { data, error } = await supabase
        .from("customers")
        .insert([
          {
            ...customerData,
            created_at: new Date().toISOString(),
          },
        ])
        .select();

      if (error) {
        throw error;
      }

      if (data) {
        setCustomers((prevCustomers) => [data[0], ...prevCustomers]);
        setIsAddingCustomer(false);
      }
    } catch (error) {
      console.error("Error adding customer:", error);
    }
  };

  // Handle deleting a customer
  const handleDeleteCustomer = async (customerId: string) => {
    try {
      await supabase.from("customers").delete().eq("id", customerId);

      setCustomers((prevCustomers) => prevCustomers.filter((customer) => customer.id !== customerId));
    } catch (error) {
      console.error("Error deleting customer:", error);
    }
  };

  return {
    loading,
    customers,
    isAddingCustomer,
    searchQuery,
    filteredCustomers,
    handleAddCustomer,
    handleDeleteCustomer,
    setSearchQuery,
    setIsAddingCustomer,
  };
};

export default useCustomers;
