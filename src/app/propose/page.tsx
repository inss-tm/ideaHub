"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, FormEvent, Suspense, useEffect, useState } from "react";
import { AuthRequired } from "@/components/AuthRequired";
import { DashboardSkeleton } from "@/components/Skeleton";
import { useIdeaHub } from "@/context/IdeaHubContext";
import {
  checkDuplicateIdeas,
  deleteR2Attachment,
  suggestCategoryAndTags,
  uploadIdeaAttachmentToR2,
} from "@/lib/api";
import { DuplicateMatch, IdeaAttachment, IdeaCategory } from "@/lib/types";
import styles from "./page.module.css";

const CATEGORIES: IdeaCategory[] = ["Project", "Event", "Improvement"];

function ProposeFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  const {
    state,
    currentUser,
    isHydrated,
    proposeIdea,
    editIdea,
    fetchIdeaDetails,
  } = useIdeaHub();

  const existingIdea = editId
    ? state.ideas.find((i) => i.id === editId)
    : undefined;

  const [title, setTitle] = useState(existingIdea?.title ?? "");
  const [category, setCategory] = useState<IdeaCategory>(
    existingIdea?.category ?? "Project",
  );
  const [tags, setTags] = useState<string[]>(existingIdea?.tags ?? []);
  const [tagInput, setTagInput] = useState("");
  const [attachments, setAttachments] = useState<IdeaAttachment[]>(
    existingIdea?.attachments ?? [],
  );
  const [uploadingAttachment, setUploadingAttachment] = useState(false);
  const [description, setDescription] = useState(
    existingIdea?.description ?? "",
  );
  const [initializedForEdit, setInitializedForEdit] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // AI Intelligence states
  const [duplicates, setDuplicates] = useState<DuplicateMatch[]>([]);
  const [checkingDuplicates, setCheckingDuplicates] = useState(false);
  const [aiCategorizing, setAiCategorizing] = useState(false);
  const [aiReason, setAiReason] = useState("");

  useEffect(() => {
    if (!editId) return;
    if (existingIdea && !initializedForEdit) {
      queueMicrotask(() => {
        setTitle(existingIdea.title);
        setCategory(existingIdea.category);
        setTags(existingIdea.tags ?? []);
        setAttachments(existingIdea.attachments ?? []);
        setDescription(existingIdea.description);
        setInitializedForEdit(true);
      });
    } else if (!existingIdea) {
      void fetchIdeaDetails(editId);
    }
  }, [editId, existingIdea, initializedForEdit, fetchIdeaDetails]);

  const hasDuplicateInputs =
    !editId &&
    Boolean(currentUser) &&
    title.trim().length >= 5 &&
    description.trim().length >= 10;

  // Debounced duplicate detection when creating a new idea
  useEffect(() => {
    if (!hasDuplicateInputs) return;
    const cleanTitle = title.trim();
    const cleanDesc = description.trim();

    let cancelled = false;
    const timer = setTimeout(async () => {
      setCheckingDuplicates(true);
      try {
        const res = await checkDuplicateIdeas(cleanTitle, cleanDesc);
        if (!cancelled) {
          setDuplicates(res.matches);
        }
      } catch {
        if (!cancelled) setDuplicates([]);
      } finally {
        if (!cancelled) setCheckingDuplicates(false);
      }
    }, 650);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [hasDuplicateInputs, title, description]);

  const visibleDuplicates = hasDuplicateInputs ? duplicates : [];

  if (!isHydrated) {
    return <DashboardSkeleton />;
  }

  if (!currentUser) {
    return (
      <AuthRequired
        title={editId ? "Sign in to edit this proposal" : "Sign in to propose an idea"}
        description="Club members can submit and refine projects, events, and improvements."
      />
    );
  }

  const handleSuggestCategoryAndTags = async () => {
    const cleanTitle = title.trim();
    const cleanDesc = description.trim();
    if (cleanTitle.length < 3 || cleanDesc.length < 10) {
      setError("Enter a title (3+ chars) and description (10+ chars) first so AI can categorize your idea.");
      return;
    }
    setError("");
    setAiCategorizing(true);
    try {
      const suggestion = await suggestCategoryAndTags(cleanTitle, cleanDesc);
      setCategory(suggestion.category);
      setTags(suggestion.tags);
      setAiReason(suggestion.reason);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate AI suggestion.");
    } finally {
      setAiCategorizing(false);
    }
  };

  const handleAddTag = () => {
    const clean = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (!clean) return;
    if (!tags.includes(clean) && tags.length < 8) {
      setTags((prev) => [...prev, clean]);
    }
    setTagInput("");
  };

  const handleRemoveTag = (tag: string) => {
    setTags((prev) => prev.filter((t) => t !== tag));
  };

  const handleAttachmentChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (attachments.length >= 5) {
      setError("You can attach up to 5 files per proposal.");
      return;
    }
    setError("");
    setUploadingAttachment(true);
    try {
      const uploaded = await uploadIdeaAttachmentToR2(file);
      setAttachments((prev) => [...prev, uploaded]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not upload attachment to R2.",
      );
    } finally {
      setUploadingAttachment(false);
    }
  };

  const handleRemoveAttachment = async (key: string) => {
    setAttachments((prev) => prev.filter((a) => a.key !== key));
    try {
      await deleteR2Attachment(key);
    } catch {
      // Ignore cleanup errors if object was already removed
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const res = editId
      ? await editIdea(editId, { title, description, category, tags, attachments })
      : await proposeIdea({ title, description, category, tags, attachments });

    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Could not save proposal.");
      return;
    }
    router.push(editId ? `/ideas/${editId}` : "/my-ideas?submitted=1");
  };

  return (
    <section className={styles.page} aria-labelledby="propose-heading">
      <header className={styles.header}>
        <h1 id="propose-heading" className={styles.title}>
          {editId ? "Edit Proposal" : "Propose an Idea"}
        </h1>
        <p className={styles.subtitle}>
          {editId
            ? "Refine your proposal details. Rejected proposals are resubmitted for review."
            : "All proposals are reviewed by the club owner before appearing on the public feed."}
        </p>
      </header>

      <form onSubmit={handleSubmit} className={styles.card}>
        <div className="field-group">
          <label htmlFor="idea-title" className="field-label">
            Title
          </label>
          <input
            id="idea-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Weekend Hardware Prototyping Workshop"
            className="field-input"
            required
          />
          <span className="field-hint">
            Keep it clear and specific (minimum 5 characters · {title.trim().length} chars).
          </span>
        </div>

        <div className="field-group">
          <label htmlFor="idea-description" className="field-label">
            Description
          </label>
          <textarea
            id="idea-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the goal, who it benefits, and what resources or volunteers are needed..."
            className="field-textarea"
            rows={7}
            required
          />
          <span className="field-hint">
            Minimum 20 characters ({description.trim().length} chars).
          </span>
        </div>

        {(checkingDuplicates || visibleDuplicates.length > 0) && (
          <aside className={styles.duplicateBox} role="status" aria-live="polite">
            <div className={styles.duplicateHeader}>
              <span>
                {checkingDuplicates
                  ? "Checking for similar existing ideas..."
                  : `Similar ideas found (${visibleDuplicates.length})`}
              </span>
            </div>
            {visibleDuplicates.length > 0 && (
              <ul className={styles.duplicateList}>
                {visibleDuplicates.map((match) => (
                  <li key={match.id} className={styles.duplicateItem}>
                    <Link
                      href={`/ideas/${match.id}`}
                      target="_blank"
                      className={styles.duplicateLink}
                    >
                      {match.title}
                    </Link>
                    <span className={styles.duplicateBadge}>
                      {match.similarity}% similar
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        )}

        <div className="field-group">
          <div className={styles.aiRow}>
            <label htmlFor="idea-category" className="field-label">
              Category & Tags
            </label>
            <button
              type="button"
              onClick={() => void handleSuggestCategoryAndTags()}
              disabled={aiCategorizing}
              className="btn btn-secondary btn-sm"
            >
              {aiCategorizing ? "Analyzing..." : "✨ AI Suggest Category & Tags"}
            </button>
          </div>
          <select
            id="idea-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as IdeaCategory)}
            className="field-select"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {aiReason && <span className={styles.aiHint}>{aiReason}</span>}

          <div className={styles.aiRow} style={{ marginTop: "6px" }}>
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddTag();
                }
              }}
              placeholder="Add a tag (e.g. hardware, workshop)..."
              className="field-input"
              style={{ flex: 1 }}
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="btn btn-ghost btn-sm"
            >
              Add tag
            </button>
          </div>

          {tags.length > 0 && (
            <div className={styles.tagsWrap}>
              {tags.map((tag) => (
                <span key={tag} className={styles.tagChip}>
                  #{tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    aria-label={`Remove tag ${tag}`}
                    className={styles.tagRemoveBtn}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="field-group">
          <div className={styles.aiRow}>
            <label className="field-label">Attachments (Cloudflare R2)</label>
            <label className="btn btn-secondary btn-sm">
              {uploadingAttachment ? "Uploading..." : "Attach file"}
              <input
                type="file"
                accept=".png,.jpg,.jpeg,.webp,.gif,.pdf,.txt,.md,.zip,.docx"
                onChange={handleAttachmentChange}
                disabled={uploadingAttachment || attachments.length >= 5}
                className="sr-only"
              />
            </label>
          </div>
          <span className="field-hint">
            Optional mockups, specs, or PDFs stored in Cloudflare R2 (max 5 files, 10 MB each).
          </span>
          {attachments.length > 0 && (
            <div className={styles.tagsWrap}>
              {attachments.map((att) => (
                <span key={att.key} className={styles.tagChip}>
                  <a href={att.url} target="_blank" rel="noreferrer">
                    {att.name}
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleRemoveAttachment(att.key)}
                    aria-label={`Remove attachment ${att.name}`}
                    className={styles.tagRemoveBtn}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {error && (
          <p className="alert-error" role="alert">
            {error}
          </p>
        )}

        <div className={styles.actions}>
          <Link
            href={editId ? `/ideas/${editId}` : "/explore"}
            className="btn btn-secondary"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary"
          >
            {submitting
              ? "Saving..."
              : editId
                ? "Save Changes"
                : "Submit for Review"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default function ProposeIdeaPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <ProposeFormContent />
    </Suspense>
  );
}
