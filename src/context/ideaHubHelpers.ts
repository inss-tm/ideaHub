import type { Comment, Idea, User } from "@/lib/types";

export function mergeIdeas(lists: Idea[][]): Idea[] {
  const map = new Map<string, Idea>();
  for (const list of lists) {
    for (const item of list) {
      map.set(item.id, item);
    }
  }
  return Array.from(map.values());
}

export function collectUsers(
  ideas: Idea[],
  comments: Comment[],
  me: User | null,
): User[] {
  const map = new Map<string, User>();
  if (me) map.set(me.id, me);
  for (const idea of ideas) {
    if (idea.author) map.set(idea.author.id, idea.author);
  }
  for (const comment of comments) {
    if (comment.author) map.set(comment.author.id, comment.author);
  }
  return Array.from(map.values());
}
