"use client";

import Link from "next/link";
import { useIdeaHub } from "@/context/IdeaHubContext";
import { formatDate } from "@/lib/format";
import { Idea } from "@/lib/types";
import { Avatar } from "./Avatar";
import styles from "./IdeaCard.module.css";

interface IdeaCardProps {
  idea: Idea;
  onRequireAuth?: () => void;
}

export function IdeaCard({ idea, onRequireAuth }: IdeaCardProps) {
  const { currentUser, getUserById, getCommentsForIdea, toggleVote } = useIdeaHub();
  const author = getUserById(idea.authorId) ?? idea.author;
  const commentsCount =
    idea.commentsCount ?? getCommentsForIdea(idea.id).length;
  const hasVoted = currentUser ? idea.voterIds.includes(currentUser.id) : false;
  const matchScore = idea.similarity ?? idea.relevance;

  const handleVote = () => {
    if (!currentUser) {
      onRequireAuth?.();
      return;
    }
    void toggleVote(idea.id);
  };

  return (
    <article className={`${styles.card} ${idea.isPinned ? styles.cardPinned : ""}`}>
      <div className={styles.voteColumn}>
        <button
          type="button"
          onClick={handleVote}
          aria-pressed={hasVoted}
          aria-label={`${hasVoted ? "Remove vote from" : "Vote for"} ${idea.title}. Current votes: ${idea.voterIds.length}`}
          className={`${styles.voteBtn} ${hasVoted ? styles.voteBtnActive : ""}`}
        >
          <span className={styles.voteArrow} aria-hidden="true">
            ▲
          </span>
          <span className={styles.voteCount}>{idea.voterIds.length}</span>
        </button>
      </div>

      <div className={styles.content}>
        <div className={styles.metaTop}>
          {idea.isPinned && <span className={styles.pinnedTag}>Pinned</span>}
          <span className={styles.categoryTag}>{idea.category}</span>
          {matchScore !== undefined && (
            <span className={styles.aiMatchTag}>
              {matchScore}% {idea.similarity !== undefined ? "match" : "for you"}
            </span>
          )}
          <time
            dateTime={idea.publishedAt ?? idea.createdAt}
            className={styles.date}
          >
            {formatDate(idea.publishedAt ?? idea.createdAt)}
          </time>
        </div>

        <h2 className={styles.title}>
          <Link href={`/ideas/${idea.id}`} className={styles.titleLink}>
            {idea.title}
          </Link>
        </h2>

        <p className={styles.excerpt}>{idea.description}</p>

        {idea.tags && idea.tags.length > 0 && (
          <div className={styles.tagsRow} aria-label="Idea tags">
            {idea.tags.slice(0, 4).map((tag) => (
              <span key={tag} className={styles.tagPill}>
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className={styles.footer}>
          <div className={styles.author}>
            <Avatar
              name={author?.name ?? "Member"}
              src={author?.avatarUrl}
              size="sm"
            />
            <span className={styles.authorName}>{author?.name ?? "Unknown"}</span>
            {author?.username && (
              <span className={styles.authorHandle}>@{author.username}</span>
            )}
          </div>

          <Link href={`/ideas/${idea.id}#discussion`} className={styles.commentsLink}>
            <span>{commentsCount}</span>
            <span>{commentsCount === 1 ? "comment" : "comments"}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
