"use client";

import { useEffect, useState } from "react";
import { hasEnvVars } from "./env";
import { createClient } from "@/lib/supabase/client";

type Account = { name: string; email: string };

export function useAccount() {
  const [account, setAccount] = useState<Account | null>(null);
  useEffect(() => {
    if (!hasEnvVars) return;
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      const email = user?.email ?? "";
      setAccount(user ? { email, name: String(user.user_metadata?.name || email) } : null);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  return account;
}
