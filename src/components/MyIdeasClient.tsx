"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { AuthRequired } from "@/components/AuthRequired";
import { DashboardSkeleton } from "@/components/Skeleton";
import { StatusBadge } from "@/components/StatusBadge";
import { useIdeaHub } from "@/context/IdeaHubContext";
import { formatDate } from "@/lib/format";
import { Idea, IdeaCategory, IdeaStatus, User } from "@/lib/types";
import styles from "@/app/my-ideas/page.module.css";

const STATUS_FILTERS: Array<"All" | IdeaStatus> = [
  "All",
  "Pending",
  "Approved",
  "Rejected",
  "Archived",
];

interface MyIdeasClientProps {
  initialUser: User | null;
  initialIdeas: Idea[];
}

export function MyIdeasClient({ initialUser, initialIdeas }: MyIdeasClientProps) {
  const searchParams = useSearchParams();
  const justSubmitted = searchParams.get("submitted") === "1";

  const {
    state,
    currentUser,
    isHydrated,
    getCommentsForIdea,
    editIdea,
    withdrawIdea,
  } = useIdeaHub();

  const activeUser = currentUser ?? (isHydrated ? null : initialUser);

  const [statusFilter, setStatusFilter] = useState<"All" | IdeaStatus>("All");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] = useState<IdeaCategory>("Project");
  const [editDescription, setEditDescription] = useState("");
  const [editError, setEditError] = useState("");
  const [confirmWithdrawId, setConfirmWithdrawId] = useState<string | null>(null);

  const sourceIdeas = useMemo(() => {
    if (!activeUser) return [];
    const fromContext = state.ideas.filter((i) => i.authorId === activeUser.id);
    if (fromContext.length > 0) return fromContext;
    return initialIdeas;
  }, [activeUser, state.ideas, initialIdeas]);

  const myIdeas = useMemo(() => {
    return sourceIdeas
      .filter((i) => statusFilter === "All" || i.status === statusFilter)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }, [sourceIdeas, statusFilter]);

  if (!isHydrated && !initialUser) {
    return <DashboardSkeleton />;
  }

  if (!activeUser) {
    return (
      <AuthRequired
        title="Sign in to view your ideas"
        description="Track your submitted proposals, check review status, and manage edits."
      />
    );
  }

  const startEdit = (idea: Idea) => {
    setEditingId(idea.id);
    setEditTitle(idea.title);
    setEditCategory(idea.category);
    setEditDescription(idea.description);
    setEditError("");
    setConfirmWithdrawId(null);
  };

  const handleEditSubmit = async (e: FormEvent, id: string) => {
    e.preventDefault();
    setEditError("");
    const res = await editIdea(id, {
      title: editTitle,
      category: editCategory,
      description: editDescription,
    });
    if (!res.ok) {
      setEditError(res.error ?? "Unable to save changes.");
      return;
    }
    setEditingId(null);
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>My Ideas</h1>
          <p className={styles.subtitle}>
            Track submission status, review feedback, and community engagement.
          </p>
        </div>
        <Link href="/propose" className="btn btn-primary">
          Propose an Idea
        </Link>
      </header>

      {justSubmitted && (
        <aside className="alert-success" role="status">
          Proposal submitted. It is now pending review by the club owner.
        </aside>
      )}

      <div className={styles.filters} role="tablist" aria-label="Filter by status">
        {STATUS_FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            role="tab"
            aria-selected={statusFilter === status}
            onClick={() => setStatusFilter(status)}
            className={`${styles.filterBtn} ${
              statusFilter === status ? styles.filterBtnActive : ""
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {myIdeas.length === 0 ? (
        <section className={styles.empty}>
          <h2>No proposals found</h2>
          <p>
            {statusFilter === "All"
              ? "You haven't submitted any ideas yet."
              : `You have no ${statusFilter.toLowerCase()} proposals.`}
          </p>
          <Link href="/propose" className="btn btn-secondary btn-sm">
            Submit your first idea
          </Link>
        </section>
      ) : (
        <ul className={styles.list}>
          {myIdeas.map((idea) => {
            const commentsCount = getCommentsForIdea(idea.id).length;
            const isEditing = editingId === idea.id;
            const isConfirmingWithdraw = confirmWithdrawId === idea.id;

            return (
              <li key={idea.id} className={styles.item}>
                {isEditing ? (
                  <form
                    onSubmit={(e) => handleEditSubmit(e, idea.id)}
                    className={styles.editForm}
                  >
                    <div className="field-group">
                      <label htmlFor={`edit-title-${idea.id}`} className="field-label">
                        Title
                      </label>
                      <input
                        id={`edit-title-${idea.id}`}
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="field-input"
                        required
                      />
                    </div>

                    <div className="field-group">
                      <label htmlFor={`edit-cat-${idea.id}`} className="field-label">
                        Category
                      </label>
                      <select
                        id={`edit-cat-${idea.id}`}
                        value={editCategory}
                        onChange={(e) =>
                          setEditCategory(e.target.value as IdeaCategory)
                        }
                        className="field-select"
                      >
                        <option value="Project">Project</option>
                        <option value="Event">Event</option>
                        <option value="Improvement">Improvement</option>
                      </select>
                    </div>

                    <div className="field-group">
                      <label htmlFor={`edit-desc-${idea.id}`} className="field-label">
                        Description
                      </label>
                      <textarea
                        id={`edit-desc-${idea.id}`}
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="field-textarea"
                        rows={4}
                        required
                      />
                    </div>

                    {editError && <p className="alert-error">{editError}</p>}

                    <div className={styles.editActions}>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="btn btn-secondary btn-sm"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary btn-sm">
                        {idea.status === "Rejected"
                          ? "Save & Resubmit for Review"
                          : "Save Changes"}
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className={styles.itemTop}>
                      <div className={styles.badges}>
                        <StatusBadge status={idea.status} />
                        <span className={styles.category}>{idea.category}</span>
                        {idea.isPinned && (
                          <span className={styles.pinnedTag}>Pinned</span>
                        )}
                      </div>
                      <div className={styles.counts}>
                        <span>{idea.voterIds.length} votes</span>
                        <span aria-hidden="true">·</span>
                        <span>{idea.commentsCount ?? commentsCount} comments</span>
                      </div>
                    </div>

                    <h2 className={styles.itemTitle}>
                      <Link href={`/ideas/${idea.id}`} className={styles.itemLink}>
                        {idea.title}
                      </Link>
                    </h2>

                    <div className={styles.dates}>
                      <span>Submitted {formatDate(idea.createdAt)}</span>
                      {idea.publishedAt && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Published {formatDate(idea.publishedAt)}</span>
                        </>
                      )}
                    </div>

                    {idea.status === "Rejected" && idea.rejectionReason && (
                      <div className={styles.rejectionBox}>
                        <strong>Rejection reason:</strong> {idea.rejectionReason}
                      </div>
                    )}

                    <div className={styles.itemActions}>
                      <button
                        type="button"
                        onClick={() => startEdit(idea)}
                        className="btn btn-secondary btn-sm"
                      >
                        {idea.status === "Rejected" ? "Edit & Resubmit" : "Edit"}
                      </button>
                      <Link
                        href={`/propose?edit=${idea.id}`}
                        className="btn btn-ghost btn-sm"
                      >
                        Open in Editor
                      </Link>

                      {isConfirmingWithdraw ? (
                        <div className={styles.confirmRow}>
                          <span className={styles.confirmText}>Withdraw this idea?</span>
                          <button
                            type="button"
                            onClick={async () => {
                              await withdrawIdea(idea.id);
                              setConfirmWithdrawId(null);
                            }}
                            className="btn btn-danger btn-sm"
                          >
                            Confirm Withdraw
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmWithdrawId(null)}
                            className="btn btn-ghost btn-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmWithdrawId(idea.id)}
                          className="btn btn-ghost btn-sm"
                        >
                          Withdraw
                        </button>
                      )}
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
