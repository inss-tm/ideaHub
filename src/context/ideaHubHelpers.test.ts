import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { Comment, Idea, User } from "../lib/types.ts";
import { collectUsers, mergeIdeas } from "./ideaHubHelpers.ts";

const userA: User = {
  id: "u1",
  name: "Alice",
  username: "alice",
  email: "alice@example.com",
  role: "member",
  bio: "",
  avatarUrl: "",
  createdAt: "2026-01-01T00:00:00.000Z",
};

const userB: User = {
  ...userA,
  id: "u2",
  name: "Bob",
  username: "bob",
};

const idea1: Idea = {
  id: "i1",
  title: "Idea One",
  description: "Description one",
  category: "Project",
  tags: [],
  status: "Approved",
  isPinned: false,
  authorId: "u1",
  author: userA,
  voterIds: [],
  commentsCount: 0,
  createdAt: "2026-01-01T00:00:00.000Z",
  publishedAt: "2026-01-01T00:00:00.000Z",
};

describe("ideaHubHelpers", () => {
  it("mergeIdeas deduplicates by id and keeps latest entry", () => {
    const updated = { ...idea1, title: "Idea One Updated" };
    const merged = mergeIdeas([[idea1], [updated]]);
    assert.equal(merged.length, 1);
    assert.equal(merged[0]?.title, "Idea One Updated");
  });

  it("collectUsers gathers unique authors and current user", () => {
    const comment: Comment = {
      id: "c1",
      ideaId: "i1",
      authorId: "u2",
      author: userB,
      content: "Nice!",
      createdAt: "2026-01-01T00:00:00.000Z",
    };
    const users = collectUsers([idea1], [comment], userA);
    assert.equal(users.length, 2);
    assert.deepEqual(
      users.map((u) => u.id).sort(),
      ["u1", "u2"],
    );
  });
});
