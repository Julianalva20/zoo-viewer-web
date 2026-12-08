/*
 * Author: Yassine Ouzzi (000987422)
 * Date: December 8, 2026
 * Description:
 * This component shares the login with every page.
 * Inputs: the pages inside it, and login changes sent by Supabase.
 * Processing: it listens for log in and log out, then checks the admins table.
 * loading stays true until both answers are known, so pages never guess.
 * Output: a context with the session, isAdmin and loading.
 */

"use client";

import { createContext, useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

type AuthContextType = {
  session: Session | null;
  isAdmin: boolean;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  session: null,
  isAdmin: false,
  loading: true,
});

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [adminCheck, setAdminCheck] = useState({ userId: "", isAdmin: false });

  const userId = session ? session.user.id : "";

  // Listen for log in and log out
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);
      setReady(true);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  // Ask the database if this user is an admin
  useEffect(() => {
    if (!userId) {
      return;
    }

    let active = true;

    const checkAdmin = async () => {
      const { data } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", userId);

      if (active) {
        setAdminCheck({ userId, isAdmin: data !== null && data.length > 0 });
      }
    };

    checkAdmin();

    return () => {
      active = false;
    };
  }, [userId]);

  // The answer only counts if it belongs to the current user
  const checked = adminCheck.userId === userId;
  const isAdmin = userId !== "" && checked && adminCheck.isAdmin;
  const loading = !ready || (userId !== "" && !checked);

  return (
    <AuthContext.Provider value={{ session, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
