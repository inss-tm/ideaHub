import type { Metadata } from "next";
import { Suspense } from "react";
import { ProfileClient } from "@/components/ProfileClient";
import { DashboardSkeleton } from "@/components/Skeleton";
import { fetchServerCurrentUser } from "@/lib/server-api";

export const metadata: Metadata = {
  title: "Profile Settings — IdeaHub",
  description: "Manage your IdeaHub display name, username, biography, and avatar.",
};

async function ProfileLoader() {
  const user = await fetchServerCurrentUser();
  return <ProfileClient initialUser={user} />;
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <ProfileLoader />
    </Suspense>
  );
}
