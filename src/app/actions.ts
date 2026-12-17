"use server";

import { revalidatePath, revalidateTag } from "next/cache";

export async function revalidateIdeasCache() {
  revalidateTag("ideas", "max");
  revalidatePath("/explore");
  revalidatePath("/");
}

export async function revalidateIdeaDetail(id: string) {
  revalidateTag(`idea-${id}`, "max");
  revalidateTag("ideas", "max");
  revalidatePath(`/ideas/${id}`);
  revalidatePath("/explore");
}
