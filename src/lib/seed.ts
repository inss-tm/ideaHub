import { Comment, Idea, User } from "./types";

interface SeedUser extends User {
  password?: string;
}

interface IdeaHubState {
  currentUserId: string | null;
  users: SeedUser[];
  ideas: Idea[];
  comments: Comment[];
}

export const SEED_STATE: IdeaHubState = {
  currentUserId: null,
  users: [
    {
      id: "user-admin",
      name: "Claire Moreau",
      username: "claire",
      email: "claire@ideahub.club",
      password: "password123",
      role: "admin",
      bio: "Club president & community steward. Reviewing proposals and keeping discussions constructive.",
      avatarUrl: "",
      createdAt: "2026-09-01T10:00:00.000Z",
    },
    {
      id: "user-marcus",
      name: "Marcus Vance",
      username: "marcus",
      email: "marcus@ideahub.club",
      password: "password123",
      role: "member",
      bio: "Full-stack builder interested in open-source club tooling and weekend hack nights.",
      avatarUrl: "",
      createdAt: "2026-09-12T14:30:00.000Z",
    },
    {
      id: "user-sara",
      name: "Sara Lin",
      username: "sara",
      email: "sara@ideahub.club",
      password: "password123",
      role: "member",
      bio: "Design systems enthusiast and event organizer for the club's monthly workshops.",
      avatarUrl: "",
      createdAt: "2026-10-03T09:15:00.000Z",
    },
  ],
  ideas: [
    {
      id: "idea-1",
      title: "Open-Source Club Portal & Member Directory",
      description:
        "Build a lightweight, searchable member directory and project showcase maintained by club members. New members often struggle to find who is working on what or where to jump in.\n\nA shared directory with skill tags, active projects, and office-hours availability would make onboarding effortless and encourage cross-team collaboration.",
      category: "Project",
      status: "Approved",
      isPinned: true,
      rejectionReason: null,
      authorId: "user-marcus",
      voterIds: ["user-admin", "user-marcus", "user-sara"],
      createdAt: "2026-11-18T11:20:00.000Z",
      publishedAt: "2026-11-19T09:00:00.000Z",
    },
    {
      id: "idea-2",
      title: "Monthly Design Critique & Demo Night",
      description:
        "Host an informal 90-minute evening session on the last Thursday of every month where members can show works-in-progress—whether code, hardware, or visual design—and get structured, constructive feedback in small groups.",
      category: "Event",
      status: "Approved",
      isPinned: true,
      rejectionReason: null,
      authorId: "user-sara",
      voterIds: ["user-admin", "user-sara"],
      createdAt: "2026-11-24T16:45:00.000Z",
      publishedAt: "2026-11-25T10:15:00.000Z",
    },
    {
      id: "idea-3",
      title: "Quiet Study Hours in the Club Room",
      description:
        "Designate Tuesday and Thursday mornings (09:00–12:00) as quiet focus hours in the main club space. During this window, tables remain open for deep work without loud calls or group meetings, while the side lounge stays available for collaboration.",
      category: "Improvement",
      status: "Approved",
      isPinned: false,
      rejectionReason: null,
      authorId: "user-sara",
      voterIds: ["user-marcus", "user-sara"],
      createdAt: "2026-12-01T08:30:00.000Z",
      publishedAt: "2026-12-02T12:00:00.000Z",
    },
    {
      id: "idea-4",
      title: "Shared Hardware & Microcontroller Lending Library",
      description:
        "Create a simple checkout shelf stocked with Raspberry Pis, ESP32 boards, logic analyzers, and USB-C power meters that members can borrow for two-week sprints. A QR sticker on each kit would log checkouts.",
      category: "Project",
      status: "Approved",
      isPinned: false,
      rejectionReason: null,
      authorId: "user-marcus",
      voterIds: ["user-admin"],
      createdAt: "2026-12-06T19:10:00.000Z",
      publishedAt: "2026-12-07T09:40:00.000Z",
    },
    {
      id: "idea-5",
      title: "Winter Accessibility & Keyboard Navigation Audit",
      description:
        "Organize a focused half-day sprint to audit our club's public web tools for keyboard navigation, screen-reader landmarks, and color contrast, then ship fixes together.",
      category: "Event",
      status: "Pending",
      isPinned: false,
      rejectionReason: null,
      authorId: "user-marcus",
      voterIds: [],
      createdAt: "2026-12-11T15:00:00.000Z",
      publishedAt: null,
    },
    {
      id: "idea-6",
      title: "Replace Coffee Machine with Espresso Bar Subscription",
      description:
        "Switch our current drip brewer to a commercial espresso lease with weekly barista delivery.",
      category: "Improvement",
      status: "Rejected",
      isPinned: false,
      rejectionReason:
        "Monthly lease cost exceeds the club's refreshment budget for this semester. A simpler bean-to-cup upgrade proposal would be welcome.",
      authorId: "user-marcus",
      voterIds: [],
      createdAt: "2026-11-28T10:00:00.000Z",
      publishedAt: null,
    },
    {
      id: "idea-7",
      title: "Autumn Merch Pre-Order Campaign",
      description:
        "Run a limited batch of heavyweight canvas tote bags and embroidered caps for the autumn semester.",
      category: "Project",
      status: "Archived",
      isPinned: false,
      rejectionReason: null,
      authorId: "user-sara",
      voterIds: ["user-sara", "user-marcus"],
      createdAt: "2026-10-10T12:00:00.000Z",
      publishedAt: "2026-10-11T09:00:00.000Z",
    },
  ],
  comments: [
    {
      id: "comment-1",
      ideaId: "idea-1",
      authorId: "user-sara",
      content:
        "Strongly support this. Having a filter by availability or current project would save new members a lot of guesswork.",
      createdAt: "2026-11-19T14:20:00.000Z",
    },
    {
      id: "comment-2",
      ideaId: "idea-1",
      authorId: "user-admin",
      content:
        "Approved and pinned for visibility. If anyone wants to co-lead the initial data schema, reply here.",
      createdAt: "2026-11-19T16:05:00.000Z",
    },
    {
      id: "comment-3",
      ideaId: "idea-2",
      authorId: "user-marcus",
      content:
        "Count me in for the first session—I can bring an early prototype of the lending library tracker.",
      createdAt: "2026-11-26T09:30:00.000Z",
    },
    {
      id: "comment-4",
      ideaId: "idea-3",
      authorId: "user-admin",
      content:
        "We can test this schedule for three weeks starting next Tuesday and gather feedback.",
      createdAt: "2026-12-03T11:10:00.000Z",
    },
  ],
};
