import type { Metadata } from "next";
import { Suspense } from "react";
import { MyIdeasClient } from "@/components/MyIdeasClient";
import { DashboardSkeleton } from "@/components/Skeleton";
import { fetchServerCurrentUser, fetchServerMyIdeas } from "@/lib/server-api";

export const metadata: Metadata = {
  title: "My Ideas — IdeaHub",
  description: "Track your submitted proposals, review status, and community engagement.",
};

async function MyIdeasLoader() {
  const [user, ideas] = await Promise.all([
    fetchServerCurrentUser(),
    fetchServerMyIdeas(),
  ]);

  return <MyIdeasClient initialUser={user} initialIdeas={ideas ?? []} />;
}

export default function MyIdeasPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <MyIdeasLoader />
    </Suspense>
  );
}
