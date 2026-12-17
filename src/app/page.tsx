import type { Metadata } from "next";
import Link from "next/link";
import { fetchStaticLandingHighlights } from "@/lib/server-api";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "IdeaHub — Club Proposals, Voting & Real-Time Collaboration",
  description:
    "Propose club projects, events, and improvements. Vote on approved ideas, join fresh discussions, and co-build in real time.",
  openGraph: {
    title: "IdeaHub — Where Club Ideas Take Shape",
    description:
      "A minimalistic platform for proposing, reviewing, voting, and collaborating on club initiatives.",
    type: "website",
  },
};

const PILLARS = [
  {
    step: "01",
    title: "Propose",
    description:
      "Draft projects, workshops, or club improvements with clear scope and category.",
    href: "/propose",
    cta: "Start a proposal",
  },
  {
    step: "02",
    title: "Discover & Vote",
    description:
      "Explore owner-approved ideas, upvote priorities, and shape them through discussion.",
    href: "/explore",
    cta: "Explore feed",
  },
  {
    step: "03",
    title: "Co-build Live",
    description:
      "Jump into the shared real-time workspace to organize tasks and notes together.",
    href: "/workspace",
    cta: "Open workspace",
  },
];

export default async function LandingPage() {
  const { featuredIdeas, totalApproved } = await fetchStaticLandingHighlights();

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="landing-heading">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            Club Governance &amp; Co-Creation
          </span>

          <h1 id="landing-heading" className={styles.heading}>
            Where club ideas
            <br />
            <span className={styles.headingAccent}>take shape.</span>
          </h1>

          <p className={styles.subheading}>
            A quiet, focused space to propose projects, vote on what matters next,
            and collaborate in real time—without the noise.
          </p>

          <div className={styles.heroActions}>
            <Link href="/explore" className="btn btn-primary">
              Explore Ideas
            </Link>
            <Link href="/propose" className="btn btn-secondary">
              Propose an Idea
            </Link>
          </div>

          <dl className={styles.metrics}>
            <div className={styles.metricItem}>
              <dt className={styles.metricLabel}>Approved Ideas</dt>
              <dd className={styles.metricValue}>
                {totalApproved > 0 ? totalApproved : "Open"}
              </dd>
            </div>
            <div className={styles.metricDivider} aria-hidden="true" />
            <div className={styles.metricItem}>
              <dt className={styles.metricLabel}>Collaboration</dt>
              <dd className={styles.metricValue}>Real-Time</dd>
            </div>
            <div className={styles.metricDivider} aria-hidden="true" />
            <div className={styles.metricItem}>
              <dt className={styles.metricLabel}>Shortcut</dt>
              <dd className={styles.metricValue}>
                <kbd className={styles.kbd}>⌘K</kbd>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className={styles.pillarsSection} aria-labelledby="workflow-heading">
        <div className={styles.sectionHeader}>
          <h2 id="workflow-heading" className={styles.sectionTitle}>
            From spark to shipped
          </h2>
          <p className={styles.sectionSubtitle}>
            Three simple stages keep proposals transparent and actionable.
          </p>
        </div>

        <div className={styles.pillarsGrid}>
          {PILLARS.map((pillar) => (
            <article key={pillar.step} className={styles.pillarCard}>
              <span className={styles.pillarStep}>{pillar.step}</span>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarDesc}>{pillar.description}</p>
              <Link href={pillar.href} className={styles.pillarLink}>
                {pillar.cta} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {featuredIdeas.length > 0 && (
        <section className={styles.featuredSection} aria-labelledby="featured-heading">
          <div className={styles.featuredHeader}>
            <div>
              <h2 id="featured-heading" className={styles.sectionTitle}>
                Highlighted proposals
              </h2>
              <p className={styles.sectionSubtitle}>
                Popular initiatives currently gaining traction in the club.
              </p>
            </div>
            <Link href="/explore" className="btn btn-ghost btn-sm">
              View all proposals →
            </Link>
          </div>

          <div className={styles.featuredGrid}>
            {featuredIdeas.map((idea) => (
              <Link
                key={idea.id}
                href={`/ideas/${idea.id}`}
                className={styles.featuredCard}
              >
                <div className={styles.featuredMeta}>
                  <span className={styles.categoryPill}>{idea.category}</span>
                  <span className={styles.votePill}>
                    ▲ {idea.voterIds.length}
                  </span>
                </div>
                <h3 className={styles.featuredTitle}>{idea.title}</h3>
                <p className={styles.featuredDesc}>{idea.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
