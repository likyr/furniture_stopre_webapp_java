'use client';

import { useEffect } from "react";
import { useAdmin } from "@/context/UserContext";
import { useRouter } from "next/navigation";

export default function AdminLayout({ children }) {
  const isAdmin = useAdmin();
  const router = useRouter();

  useEffect(() => {
    if (!isAdmin) {
      router.replace('/');
    }
  }, [isAdmin, router]);

  return children;
}
