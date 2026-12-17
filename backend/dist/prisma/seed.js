"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    const existingUsers = await prisma.user.count();
    if (existingUsers > 0) {
        console.log('Database already seeded. Skipping.');
        return;
    }
    const passwordHash = await bcrypt.hash('password123', 10);
    const claire = await prisma.user.create({
        data: {
            name: 'Claire Moreau',
            username: 'claire',
            email: 'claire@ideahub.club',
            passwordHash,
            role: client_1.UserRole.ADMIN,
            bio: 'Club president & community steward. Reviewing proposals and keeping discussions constructive.',
            avatarUrl: '',
        },
    });
    const marcus = await prisma.user.create({
        data: {
            name: 'Marcus Vance',
            username: 'marcus',
            email: 'marcus@ideahub.club',
            passwordHash,
            role: client_1.UserRole.MEMBER,
            bio: 'Full-stack builder interested in open-source club tooling and weekend hack nights.',
            avatarUrl: '',
        },
    });
    const sara = await prisma.user.create({
        data: {
            name: 'Sara Lin',
            username: 'sara',
            email: 'sara@ideahub.club',
            passwordHash,
            role: client_1.UserRole.MEMBER,
            bio: 'Design systems enthusiast and event organizer for the club’s monthly workshops.',
            avatarUrl: '',
        },
    });
    const idea1 = await prisma.idea.create({
        data: {
            title: 'Open-Source Club Portal & Member Directory',
            description: 'Build a lightweight, searchable member directory and project showcase maintained by club members. New members often struggle to find who is working on what or where to jump in.\n\nA shared directory with skill tags, active projects, and office-hours availability would make onboarding effortless and encourage cross-team collaboration.',
            category: client_1.IdeaCategory.PROJECT,
            status: client_1.IdeaStatus.APPROVED,
            isPinned: true,
            authorId: marcus.id,
            publishedAt: new Date('2026-11-19T09:00:00.000Z'),
        },
    });
    const idea2 = await prisma.idea.create({
        data: {
            title: 'Monthly Design Critique & Demo Night',
            description: 'Host an informal 90-minute evening session on the last Thursday of every month where members can show works-in-progress—whether code, hardware, or visual design—and get structured, constructive feedback in small groups.',
            category: client_1.IdeaCategory.EVENT,
            status: client_1.IdeaStatus.APPROVED,
            isPinned: true,
            authorId: sara.id,
            publishedAt: new Date('2026-11-25T10:15:00.000Z'),
        },
    });
    const idea3 = await prisma.idea.create({
        data: {
            title: 'Quiet Study Hours in the Club Room',
            description: 'Designate Tuesday and Thursday mornings (09:00–12:00) as quiet focus hours in the main club space. During this window, tables remain open for deep work without loud calls or group meetings, while the side lounge stays available for collaboration.',
            category: client_1.IdeaCategory.IMPROVEMENT,
            status: client_1.IdeaStatus.APPROVED,
            isPinned: false,
            authorId: sara.id,
            publishedAt: new Date('2026-12-02T12:00:00.000Z'),
        },
    });
    await prisma.idea.create({
        data: {
            title: 'Shared Hardware & Microcontroller Lending Library',
            description: 'Create a simple checkout shelf stocked with Raspberry Pis, ESP32 boards, logic analyzers, and USB-C power meters that members can borrow for two-week sprints. A QR sticker on each kit would log checkouts.',
            category: client_1.IdeaCategory.PROJECT,
            status: client_1.IdeaStatus.APPROVED,
            isPinned: false,
            authorId: marcus.id,
            publishedAt: new Date('2026-12-07T09:40:00.000Z'),
            votes: {
                create: [{ userId: claire.id }],
            },
        },
    });
    await prisma.idea.create({
        data: {
            title: 'Winter Accessibility & Keyboard Navigation Audit',
            description: 'Organize a focused half-day sprint to audit our club’s public web tools for keyboard navigation, screen-reader landmarks, and color contrast, then ship fixes together.',
            category: client_1.IdeaCategory.EVENT,
            status: client_1.IdeaStatus.PENDING,
            authorId: marcus.id,
        },
    });
    await prisma.idea.create({
        data: {
            title: 'Replace Coffee Machine with Espresso Bar Subscription',
            description: 'Switch our current drip brewer to a commercial espresso lease with weekly barista delivery.',
            category: client_1.IdeaCategory.IMPROVEMENT,
            status: client_1.IdeaStatus.REJECTED,
            rejectionReason: 'Monthly lease cost exceeds the club’s refreshment budget for this semester. A simpler bean-to-cup upgrade proposal would be welcome.',
            authorId: marcus.id,
        },
    });
    await prisma.idea.create({
        data: {
            title: 'Autumn Merch Pre-Order Campaign',
            description: 'Run a limited batch of heavyweight canvas tote bags and embroidered caps for the autumn semester.',
            category: client_1.IdeaCategory.PROJECT,
            status: client_1.IdeaStatus.ARCHIVED,
            authorId: sara.id,
            publishedAt: new Date('2026-10-11T09:00:00.000Z'),
        },
    });
    await prisma.vote.createMany({
        data: [
            { ideaId: idea1.id, userId: claire.id },
            { ideaId: idea1.id, userId: marcus.id },
            { ideaId: idea1.id, userId: sara.id },
            { ideaId: idea2.id, userId: claire.id },
            { ideaId: idea2.id, userId: sara.id },
            { ideaId: idea3.id, userId: marcus.id },
            { ideaId: idea3.id, userId: sara.id },
        ],
    });
    await prisma.comment.createMany({
        data: [
            {
                ideaId: idea1.id,
                authorId: sara.id,
                content: 'Strongly support this. Having a filter by availability or current project would save new members a lot of guesswork.',
            },
            {
                ideaId: idea1.id,
                authorId: claire.id,
                content: 'Approved and pinned for visibility. If anyone wants to co-lead the initial data schema, reply here.',
            },
            {
                ideaId: idea2.id,
                authorId: marcus.id,
                content: 'Count me in for the first session—I can bring an early prototype of the lending library tracker.',
            },
            {
                ideaId: idea3.id,
                authorId: claire.id,
                content: 'We can test this schedule for three weeks starting next Tuesday and gather feedback.',
            },
        ],
    });
    await prisma.auditLog.create({
        data: {
            actorId: claire.id,
            action: 'APPROVE_AND_PIN_IDEA',
            targetType: 'Idea',
            targetId: idea1.id,
            details: 'Initial featured proposal approved and pinned.',
        },
    });
    console.log('Seeded IdeaHub PostgreSQL database successfully.');
}
main()
    .catch((err) => {
    console.error(err);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map