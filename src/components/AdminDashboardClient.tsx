"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { AuthRequired } from "@/components/AuthRequired";
import { Avatar } from "@/components/Avatar";
import { DashboardSkeleton } from "@/components/Skeleton";
import { StatusBadge } from "@/components/StatusBadge";
import { useIdeaHub } from "@/context/IdeaHubContext";
import { formatDate, formatRelativeDate } from "@/lib/format";
import { AuditLogItem, Comment, Idea, IdeaStatus, User } from "@/lib/types";
import styles from "@/app/admin/page.module.css";

type AdminTab = "submissions" | "comments" | "audit";
type StatusFilter = "All" | IdeaStatus;

const STATUS_FILTERS: StatusFilter[] = [
  "Pending",
  "Approved",
  "Rejected",
  "Archived",
  "All",
];

interface AdminDashboardClientProps {
  initialUser: User | null;
  initialIdeas: Idea[];
  initialComments: Comment[];
  initialAuditLogs: AuditLogItem[];
}

export function AdminDashboardClient({
  initialUser,
  initialIdeas,
  initialComments,
  initialAuditLogs,
}: AdminDashboardClientProps) {
  const {
    state,
    currentUser,
    isHydrated,
    auditLogs,
    getUserById,
    approveIdea,
    rejectIdea,
    togglePinIdea,
    unpublishIdea,
    republishIdea,
    deleteComment,
  } = useIdeaHub();

  const activeUser = currentUser ?? (isHydrated ? null : initialUser);

  const [activeTab, setActiveTab] = useState<AdminTab>("submissions");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("Pending");
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectError, setRejectError] = useState("");

  const activeIdeas =
    state.ideas.length > 0 ? state.ideas : initialIdeas;
  const activeComments =
    state.comments.length > 0 ? state.comments : initialComments;
  const activeAuditLogs =
    auditLogs.length > 0 ? auditLogs : initialAuditLogs;

  const counts = useMemo(() => {
    return {
      Pending: activeIdeas.filter((i) => i.status === "Pending").length,
      Approved: activeIdeas.filter((i) => i.status === "Approved").length,
      Rejected: activeIdeas.filter((i) => i.status === "Rejected").length,
      Archived: activeIdeas.filter((i) => i.status === "Archived").length,
      Pinned: activeIdeas.filter((i) => i.status === "Approved" && i.isPinned).length,
      All: activeIdeas.length,
    };
  }, [activeIdeas]);

  const filteredIdeas = useMemo(() => {
    return activeIdeas
      .filter((i) => statusFilter === "All" || i.status === statusFilter)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }, [activeIdeas, statusFilter]);

  const sortedComments = useMemo(() => {
    return [...activeComments].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [activeComments]);

  if (!isHydrated && !initialUser) {
    return <DashboardSkeleton />;
  }

  if (!activeUser) {
    return (
      <AuthRequired
        title="Owner sign-in required"
        description="Log in with the application owner account to review submissions and moderate discussions."
      />
    );
  }

  if (activeUser.role !== "admin") {
    return (
      <section className={styles.denied} aria-labelledby="denied-title">
        <h1 id="denied-title" className={styles.deniedTitle}>
          Owner access only
        </h1>
        <p className={styles.deniedText}>
          You are currently signed in as a member (@{activeUser.username}). Only the application owner can review proposals and moderate discussions.
        </p>
        <Link href="/explore" className="btn btn-primary">
          Back to Explore
        </Link>
      </section>
    );
  }

  const startReject = (id: string) => {
    setRejectingId(id);
    setRejectReason("");
    setRejectError("");
  };

  const handleRejectSubmit = async (e: FormEvent, id: string) => {
    e.preventDefault();
    const res = await rejectIdea(id, rejectReason);
    if (!res.ok) {
      setRejectError(res.error ?? "Please enter a reason.");
      return;
    }
    setRejectingId(null);
    setRejectReason("");
    setRejectError("");
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Owner Dashboard</h1>
          <p className={styles.subtitle}>
            Review club proposals, manage pinned items, and moderate community discussions.
          </p>
        </div>
      </header>

      <section className={styles.statsGrid} aria-label="Overview metrics">
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Pending Review</span>
          <strong className={styles.statValue}>{counts.Pending}</strong>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Approved</span>
          <strong className={styles.statValue}>{counts.Approved}</strong>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Pinned</span>
          <strong className={styles.statValue}>{counts.Pinned}</strong>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Comments</span>
          <strong className={styles.statValue}>{activeComments.length}</strong>
        </div>
      </section>

      <div className={styles.mainTabs} role="tablist" aria-label="Admin sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "submissions"}
          onClick={() => setActiveTab("submissions")}
          className={`${styles.mainTab} ${
            activeTab === "submissions" ? styles.mainTabActive : ""
          }`}
        >
          Proposals ({activeIdeas.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "comments"}
          onClick={() => setActiveTab("comments")}
          className={`${styles.mainTab} ${
            activeTab === "comments" ? styles.mainTabActive : ""
          }`}
        >
          Discussion Moderation ({activeComments.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "audit"}
          onClick={() => setActiveTab("audit")}
          className={`${styles.mainTab} ${
            activeTab === "audit" ? styles.mainTabActive : ""
          }`}
        >
          Audit Logs ({activeAuditLogs.length})
        </button>
      </div>

      {activeTab === "submissions" ? (
        <section className={styles.section} aria-label="Proposal submissions">
          <div className={styles.statusFilters} role="tablist" aria-label="Status filter">
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={statusFilter === status}
                onClick={() => setStatusFilter(status)}
                className={`${styles.filterPill} ${
                  statusFilter === status ? styles.filterPillActive : ""
                }`}
              >
                {status} ({counts[status]})
              </button>
            ))}
          </div>

          {filteredIdeas.length === 0 ? (
            <div className={styles.empty}>
              <p>
                No {statusFilter === "All" ? "" : statusFilter.toLowerCase()} proposals right now.
              </p>
            </div>
          ) : (
            <ul className={styles.list}>
              {filteredIdeas.map((idea) => {
                const author = idea.author ?? getUserById(idea.authorId);
                const isRejecting = rejectingId === idea.id;

                return (
                  <li key={idea.id} className={styles.card}>
                    <div className={styles.cardTop}>
                      <div className={styles.badges}>
                        <StatusBadge status={idea.status} />
                        <span className={styles.category}>{idea.category}</span>
                        {idea.isPinned && (
                          <span className={styles.pinnedTag}>Pinned</span>
                        )}
                      </div>
                      <time dateTime={idea.createdAt} className={styles.date}>
                        Submitted {formatDate(idea.createdAt)}
                      </time>
                    </div>

                    <h2 className={styles.ideaTitle}>
                      <Link href={`/ideas/${idea.id}`} className={styles.ideaLink}>
                        {idea.title}
                      </Link>
                    </h2>

                    <p className={styles.description}>{idea.description}</p>

                    <div className={styles.authorRow}>
                      <Avatar
                        name={author?.name ?? "Member"}
                        src={author?.avatarUrl}
                        size="sm"
                      />
                      <span>
                        {author?.name ?? "Unknown"}{" "}
                        <span className={styles.handle}>
                          @{author?.username ?? "member"}
                        </span>
                      </span>
                      <span className={styles.votes}>
                        · {idea.voterIds.length} votes
                      </span>
                    </div>

                    {idea.status === "Rejected" && idea.rejectionReason && (
                      <div className={styles.rejectionNote}>
                        <strong>Rejection reason:</strong> {idea.rejectionReason}
                      </div>
                    )}

                    {isRejecting ? (
                      <form
                        onSubmit={(e) => handleRejectSubmit(e, idea.id)}
                        className={styles.rejectForm}
                      >
                        <label
                          htmlFor={`reject-reason-${idea.id}`}
                          className="field-label"
                        >
                          Rejection reason (visible to author)
                        </label>
                        <textarea
                          id={`reject-reason-${idea.id}`}
                          value={rejectReason}
                          onChange={(e) => setRejectReason(e.target.value)}
                          placeholder="Explain why this proposal is not accepted right now..."
                          className="field-textarea"
                          rows={2}
                          required
                        />
                        {rejectError && <p className="alert-error">{rejectError}</p>}
                        <div className={styles.rejectActions}>
                          <button
                            type="button"
                            onClick={() => setRejectingId(null)}
                            className="btn btn-secondary btn-sm"
                          >
                            Cancel
                          </button>
                          <button type="submit" className="btn btn-danger btn-sm">
                            Confirm Reject
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className={styles.cardActions}>
                        {idea.status === "Pending" && (
                          <>
                            <button
                              type="button"
                              onClick={() => void approveIdea(idea.id)}
                              className="btn btn-primary btn-sm"
                            >
                              Approve &amp; Publish
                            </button>
                            <button
                              type="button"
                              onClick={() => startReject(idea.id)}
                              className="btn btn-danger btn-sm"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {idea.status === "Approved" && (
                          <>
                            <button
                              type="button"
                              onClick={() => void togglePinIdea(idea.id)}
                              className="btn btn-secondary btn-sm"
                            >
                              {idea.isPinned ? "Unpin from Top" : "Pin to Top"}
                            </button>
                            <button
                              type="button"
                              onClick={() => void unpublishIdea(idea.id)}
                              className="btn btn-ghost btn-sm"
                            >
                              Unpublish (Archive)
                            </button>
                          </>
                        )}

                        {idea.status === "Rejected" && (
                          <button
                            type="button"
                            onClick={() => void approveIdea(idea.id)}
                            className="btn btn-secondary btn-sm"
                          >
                            Approve Anyway
                          </button>
                        )}

                        {idea.status === "Archived" && (
                          <button
                            type="button"
                            onClick={() => void republishIdea(idea.id)}
                            className="btn btn-secondary btn-sm"
                          >
                            Republish
                          </button>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ) : activeTab === "comments" ? (
        <section className={styles.section} aria-label="Comment moderation">
          {sortedComments.length === 0 ? (
            <div className={styles.empty}>
              <p>No comments to moderate.</p>
            </div>
          ) : (
            <ul className={styles.list}>
              {sortedComments.map((comment) => {
                const author = comment.author ?? getUserById(comment.authorId);
                const idea = activeIdeas.find((i) => i.id === comment.ideaId);

                return (
                  <li key={comment.id} className={styles.commentCard}>
                    <div className={styles.commentTop}>
                      <div className={styles.commentAuthor}>
                        <Avatar
                          name={author?.name ?? "Member"}
                          src={author?.avatarUrl}
                          size="sm"
                        />
                        <span className={styles.commentAuthorName}>
                          {author?.name ?? "Unknown"}
                        </span>
                        <span className={styles.handle}>
                          @{author?.username ?? "member"}
                        </span>
                        <time dateTime={comment.createdAt} className={styles.date}>
                          · {formatRelativeDate(comment.createdAt)}
                        </time>
                      </div>

                      <button
                        type="button"
                        onClick={() => void deleteComment(comment.id)}
                        className="btn btn-danger btn-sm"
                      >
                        Remove
                      </button>
                    </div>

                    <p className={styles.commentBody}>{comment.content}</p>

                    {(comment.ideaTitle || idea) && (
                      <p className={styles.commentIdeaRef}>
                        On:{" "}
                        <Link
                          href={`/ideas/${comment.ideaId}`}
                          className={styles.ideaLink}
                        >
                          {comment.ideaTitle ?? idea?.title}
                        </Link>
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ) : (
        <section className={styles.section} aria-label="Admin audit logs">
          {activeAuditLogs.length === 0 ? (
            <div className={styles.empty}>
              <p>No audit log entries recorded yet.</p>
            </div>
          ) : (
            <ul className={styles.list}>
              {activeAuditLogs.map((log) => (
                <li key={log.id} className={styles.commentCard}>
                  <div className={styles.commentTop}>
                    <div className={styles.commentAuthor}>
                      <span className={styles.auditAction}>{log.action}</span>
                      <span className={styles.handle}>
                        by @{log.actor.username}
                      </span>
                    </div>
                    <time dateTime={log.createdAt} className={styles.date}>
                      {formatRelativeDate(log.createdAt)}
                    </time>
                  </div>
                  {log.details && (
                    <p className={styles.commentBody}>{log.details}</p>
                  )}
                  <p className={styles.commentIdeaRef}>
                    {log.targetType} · {log.targetId}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
