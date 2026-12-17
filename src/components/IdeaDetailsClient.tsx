"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { IdeaDetailSkeleton } from "@/components/Skeleton";
import { StatusBadge } from "@/components/StatusBadge";
import { useIdeaHub } from "@/context/IdeaHubContext";
import { formatDate, formatRelativeDate } from "@/lib/format";
import { Comment, Idea } from "@/lib/types";
import styles from "@/app/ideas/[id]/page.module.css";

interface IdeaDetailsClientProps {
  ideaId: string;
  initialIdea: Idea | null;
  initialComments: Comment[];
}

export function IdeaDetailsClient({
  ideaId,
  initialIdea,
  initialComments,
}: IdeaDetailsClientProps) {
  const {
    state,
    currentUser,
    isHydrated,
    getUserById,
    getCommentsForIdea,
    fetchIdeaDetails,
    toggleVote,
    addComment,
    deleteComment,
  } = useIdeaHub();

  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");
  const [authPrompt, setAuthPrompt] = useState(false);

  useEffect(() => {
    if (!initialIdea) {
      void fetchIdeaDetails(ideaId);
    }
  }, [ideaId, initialIdea, fetchIdeaDetails]);

  const idea = state.ideas.find((i) => i.id === ideaId) ?? initialIdea;
  const liveComments = getCommentsForIdea(ideaId);
  const comments = liveComments.length > 0 ? liveComments : initialComments;

  if (!idea && !isHydrated) {
    return <IdeaDetailSkeleton />;
  }

  if (!idea) {
    notFound();
  }

  const isAuthor = currentUser?.id === idea.authorId;
  const isAdmin = currentUser?.role === "admin";
  const isPublic = idea.status === "Approved";

  if (!isPublic && !isAuthor && !isAdmin) {
    notFound();
  }

  const author = idea.author ?? getUserById(idea.authorId);
  const hasVoted = currentUser ? idea.voterIds.includes(currentUser.id) : false;

  const handleVote = () => {
    if (!currentUser) {
      setAuthPrompt(true);
      return;
    }
    void toggleVote(idea.id);
  };

  const handleCommentSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setCommentError("");
    const res = await addComment(idea.id, commentText);
    if (!res.ok) {
      setCommentError(res.error ?? "Could not post comment.");
      return;
    }
    setCommentText("");
  };

  return (
    <div className={styles.page}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
        <Link href="/explore" className={styles.backLink}>
          ← Back to Explore
        </Link>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {isAuthor && (idea.status === "Pending" || idea.status === "Rejected") && (
            <Link href={`/propose?edit=${idea.id}`} className="btn btn-secondary btn-sm">
              Edit Proposal
            </Link>
          )}
          {isPublic && (
            <Link href={`/workspace?ideaId=${idea.id}`} className="btn btn-secondary btn-sm">
              Open Workspace
            </Link>
          )}
        </div>
      </nav>

      {!isPublic && (
        <aside className={styles.statusNotice} role="status">
          <div className={styles.statusNoticeTop}>
            <StatusBadge status={idea.status} />
            <span>This proposal is not currently visible on the public feed.</span>
          </div>
          {idea.status === "Rejected" && idea.rejectionReason && (
            <p className={styles.rejectionNote}>
              <strong>Reviewer note:</strong> {idea.rejectionReason}
            </p>
          )}
        </aside>
      )}

      <article className={styles.article}>
        <header className={styles.articleHeader}>
          <div className={styles.metaRow}>
            {idea.isPinned && <span className={styles.pinnedTag}>Pinned</span>}
            <span className={styles.categoryTag}>{idea.category}</span>
            <time dateTime={idea.publishedAt ?? idea.createdAt} className={styles.date}>
              {idea.publishedAt
                ? `Published ${formatDate(idea.publishedAt)}`
                : `Submitted ${formatDate(idea.createdAt)}`}
            </time>
          </div>

          <h1 className={styles.title}>{idea.title}</h1>

          <div className={styles.authorBar}>
            <div className={styles.authorInfo}>
              <Avatar
                name={author?.name ?? "Member"}
                src={author?.avatarUrl}
                size="md"
              />
              <div>
                <div className={styles.authorNameRow}>
                  <span className={styles.authorName}>
                    {author?.name ?? "Unknown Member"}
                  </span>
                  {author?.username && (
                    <span className={styles.authorHandle}>@{author.username}</span>
                  )}
                </div>
                {author?.bio && <p className={styles.authorBio}>{author.bio}</p>}
              </div>
            </div>

            {isPublic && (
              <button
                type="button"
                onClick={handleVote}
                aria-pressed={hasVoted}
                className={`${styles.voteBtn} ${hasVoted ? styles.voteBtnActive : ""}`}
              >
                <span aria-hidden="true">▲</span>
                <span>{hasVoted ? "Voted" : "Upvote"}</span>
                <span className={styles.voteCount}>{idea.voterIds.length}</span>
              </button>
            )}
          </div>
        </header>

        {authPrompt && !currentUser && (
          <aside className={styles.authPrompt} role="status">
            <span>Sign in as a club member to vote on this proposal.</span>
            <div className={styles.authPromptActions}>
              <Link href="/login" className="btn btn-primary btn-sm">
                Log in
              </Link>
              <Link href="/signup" className="btn btn-secondary btn-sm">
                Sign up
              </Link>
            </div>
          </aside>
        )}

        <div className={styles.body}>
          {idea.description.split(/\n+/).map((paragraph, idx) => (
            <p key={idx} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>

        {idea.attachments && idea.attachments.length > 0 && (
          <div style={{ marginTop: 20, display: "grid", gap: 10 }}>
            <h2 style={{ fontSize: "0.9rem", fontWeight: 600 }}>
              Attachments ({idea.attachments.length})
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {idea.attachments.map((att) => (
                <a
                  key={att.key}
                  href={att.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  {att.name} ({Math.max(1, Math.round(att.size / 1024))} KB)
                </a>
              ))}
            </div>
          </div>
        )}
      </article>

      {isPublic && (
        <section
          id="discussion"
          className={styles.discussion}
          aria-labelledby="discussion-heading"
        >
          <div className={styles.discussionHeader}>
            <h2 id="discussion-heading" className={styles.discussionTitle}>
              Discussion
            </h2>
            <span className={styles.commentCount}>
              {comments.length} {comments.length === 1 ? "comment" : "comments"}
            </span>
          </div>

          {currentUser ? (
            <form onSubmit={handleCommentSubmit} className={styles.commentForm}>
              <label htmlFor="comment-input" className="sr-only">
                Add a comment
              </label>
              <textarea
                id="comment-input"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share constructive feedback, questions, or offer to help..."
                className="field-textarea"
                rows={3}
              />
              {commentError && <p className="alert-error">{commentError}</p>}
              <div className={styles.commentFormActions}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Post Comment
                </button>
              </div>
            </form>
          ) : (
            <div className={styles.visitorBox}>
              <p>Sign in to participate in the discussion.</p>
              <div className={styles.visitorActions}>
                <Link href="/login" className="btn btn-primary btn-sm">
                  Log in
                </Link>
                <Link href="/signup" className="btn btn-secondary btn-sm">
                  Create account
                </Link>
              </div>
            </div>
          )}

          {comments.length === 0 ? (
            <p className={styles.noComments}>
              No comments yet. Start the conversation above.
            </p>
          ) : (
            <ul className={styles.commentList}>
              {comments.map((comment) => {
                const commentAuthor =
                  comment.author ?? getUserById(comment.authorId);
                const canDelete =
                  isAdmin || currentUser?.id === comment.authorId;

                return (
                  <li key={comment.id} className={styles.commentItem}>
                    <div className={styles.commentMeta}>
                      <div className={styles.commentAuthor}>
                        <Avatar
                          name={commentAuthor?.name ?? "Member"}
                          src={commentAuthor?.avatarUrl}
                          size="sm"
                        />
                        <span className={styles.commentAuthorName}>
                          {commentAuthor?.name ?? "Unknown"}
                        </span>
                        {commentAuthor?.username && (
                          <span className={styles.commentAuthorHandle}>
                            @{commentAuthor.username}
                          </span>
                        )}
                        {commentAuthor?.role === "admin" && (
                          <span className={styles.ownerBadge}>Owner</span>
                        )}
                        <time
                          dateTime={comment.createdAt}
                          className={styles.commentDate}
                        >
                          {formatRelativeDate(comment.createdAt)}
                        </time>
                      </div>

                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => void deleteComment(comment.id)}
                          className={styles.removeBtn}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <p className={styles.commentContent}>{comment.content}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
