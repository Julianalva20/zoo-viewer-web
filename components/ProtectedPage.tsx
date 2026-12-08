/*
 * Author: Yassine Ouzzi (000987422)
 * Date: December 8, 2026
 * Description:
 * This component protects a page from people who should not see it.
 * Inputs: the page content, and adminOnly for pages that need an admin.
 * Processing: it waits for AuthProvider, then checks the login and the role.
 * Visitors are sent to /login, and regular users cannot open admin pages.
 * Output: the page content, or a message.
 */

"use client";

import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/components/AuthProvider";

type ProtectedPageProps = {
  children: React.ReactNode;
  adminOnly?: boolean;
};

const ProtectedPage = ({ children, adminOnly = false }: ProtectedPageProps) => {
  const { session, isAdmin, loading } = useContext(AuthContext);
  const router = useRouter();

  // Nobody logged in: go to the login page
  useEffect(() => {
    if (!loading && !session) {
      router.replace("/login");
    }
  }, [loading, session, router]);

  if (loading || !session) {
    return <p className="text-center py-20">Loading...</p>;
  }

  // Logged in, but not an admin
  if (adminOnly && !isAdmin) {
    return <p className="text-center py-20">Only admins can see this page.</p>;
  }

  return children;
};

export default ProtectedPage;
