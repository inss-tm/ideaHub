import type { Metadata } from "next";
import { Suspense } from "react";
import { IdeaDetailsClient } from "@/components/IdeaDetailsClient";
import { IdeaDetailSkeleton } from "@/components/Skeleton";
import { fetchServerIdeaById } from "@/lib/server-api";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await fetchServerIdeaById(id);
  if (!data) {
    return {
      title: "Proposal Details — IdeaHub",
    };
  }
  return {
    title: `${data.idea.title} — IdeaHub`,
    description: data.idea.description.slice(0, 155),
  };
}

async function IdeaDetailsLoader({ params }: PageProps) {
  const { id } = await params;
  const data = await fetchServerIdeaById(id);

  return (
    <IdeaDetailsClient
      ideaId={id}
      initialIdea={data?.idea ?? null}
      initialComments={data?.comments ?? []}
    />
  );
}

export default function IdeaDetailsPage({ params }: PageProps) {
  return (
    <Suspense fallback={<IdeaDetailSkeleton />}>
      <IdeaDetailsLoader params={params} />
    </Suspense>
  );
}
