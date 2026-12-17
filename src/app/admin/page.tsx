import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { DashboardSkeleton } from "@/components/Skeleton";
import { fetchServerAdminData, fetchServerCurrentUser } from "@/lib/server-api";

export const metadata: Metadata = {
  title: "Admin Dashboard — IdeaHub",
  description: "Review club proposals, moderate discussions, and inspect audit logs.",
};

async function AdminLoader() {
  const [user, adminData] = await Promise.all([
    fetchServerCurrentUser(),
    fetchServerAdminData(),
  ]);

  return (
    <AdminDashboardClient
      initialUser={user}
      initialIdeas={adminData?.ideas ?? []}
      initialComments={adminData?.comments ?? []}
      initialAuditLogs={adminData?.auditLogs ?? []}
    />
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <AdminLoader />
    </Suspense>
  );
}
