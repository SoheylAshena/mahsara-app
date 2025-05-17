"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/services/supabaseClient";

export default function PageRefresher() {
  const router = useRouter();

  useEffect(() => {
    const channel = supabase
      .channel("realtime:sale_items")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "sale_items",
        },
        () => {
          router.refresh(); // Re-fetch data in Server Component
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [router]);

  return null;
}
