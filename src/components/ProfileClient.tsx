"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { AuthRequired } from "@/components/AuthRequired";
import { Avatar } from "@/components/Avatar";
import { DashboardSkeleton } from "@/components/Skeleton";
import { useIdeaHub } from "@/context/IdeaHubContext";
import { User } from "@/lib/types";
import styles from "@/app/profile/page.module.css";

function ProfileForm({ user }: { user: User }) {
  const { updateProfile, uploadAvatar } = useIdeaHub();

  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username);
  const [bio, setBio] = useState(user.bio);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Profile image must be smaller than 5 MB.");
      return;
    }

    setError("");
    setSaved(false);
    setUploadingAvatar(true);

    const res = await uploadAvatar(file);
    setUploadingAvatar(false);

    if (res.ok && res.avatarUrl) {
      setAvatarUrl(res.avatarUrl);
      setSaved(true);
      return;
    }

    // Fallback to local data URI preview if Cloudinary is not configured
    if (res.error?.toLowerCase().includes("not configured")) {
      if (file.size > 1024 * 1024) {
        setError("Cloudinary is not configured; local fallback max size is 1 MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setAvatarUrl(reader.result);
          setError("");
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    setError(res.error ?? "Could not upload avatar to Cloudinary.");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSaved(false);

    const res = await updateProfile({ name, username, bio, avatarUrl });
    if (!res.ok) {
      setError(res.error ?? "Could not update profile.");
      return;
    }
    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.card}>
      <div className={styles.avatarSection}>
        <Avatar name={name || user.name} src={avatarUrl} size="lg" />
        <div className={styles.avatarControls}>
          <div className={styles.avatarButtons}>
            <label className="btn btn-secondary btn-sm">
              {uploadingAvatar ? "Uploading..." : "Upload photo"}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleFileChange}
                disabled={uploadingAvatar}
                className="sr-only"
              />
            </label>
            {avatarUrl && (
              <button
                type="button"
                onClick={() => {
                  setAvatarUrl("");
                  setSaved(false);
                }}
                className="btn btn-ghost btn-sm"
              >
                Remove
              </button>
            )}
          </div>
          <span className="field-hint">
            Uploads to Cloudinary (max 5 MB, auto-cropped) or paste an image URL below.
          </span>
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="profile-avatar-url" className="field-label">
          Profile picture URL
        </label>
        <input
          id="profile-avatar-url"
          type="url"
          value={avatarUrl.startsWith("data:") ? "" : avatarUrl}
          onChange={(e) => {
            setAvatarUrl(e.target.value);
            setSaved(false);
          }}
          placeholder="https://example.com/avatar.jpg"
          className="field-input"
        />
      </div>

      <div className={styles.twoCol}>
        <div className="field-group">
          <label htmlFor="profile-name" className="field-label">
            Full name
          </label>
          <input
            id="profile-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSaved(false);
            }}
            className="field-input"
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="profile-username" className="field-label">
            Username
          </label>
          <input
            id="profile-username"
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setSaved(false);
            }}
            className="field-input"
            required
          />
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="profile-bio" className="field-label">
          Biography
        </label>
        <textarea
          id="profile-bio"
          value={bio}
          onChange={(e) => {
            setBio(e.target.value);
            setSaved(false);
          }}
          placeholder="Tell club members about your interests or what you like to build..."
          className="field-textarea"
          rows={4}
        />
      </div>

      {error && (
        <p className="alert-error" role="alert">
          {error}
        </p>
      )}
      {saved && (
        <p className="alert-success" role="status">
          Profile updated successfully.
        </p>
      )}

      <div className={styles.actions}>
        <button type="submit" className="btn btn-primary">
          Save changes
        </button>
      </div>
    </form>
  );
}

export function ProfileClient({ initialUser }: { initialUser: User | null }) {
  const { currentUser, isHydrated } = useIdeaHub();
  const activeUser = currentUser ?? (isHydrated ? null : initialUser);

  if (!isHydrated && !initialUser) {
    return <DashboardSkeleton />;
  }

  if (!activeUser) {
    return (
      <AuthRequired
        title="Sign in to manage your profile"
        description="Your club profile lets members know who proposed an idea."
      />
    );
  }

  return (
    <section className={styles.page} aria-labelledby="profile-heading">
      <header className={styles.header}>
        <h1 id="profile-heading" className={styles.title}>
          Profile Settings
        </h1>
        <p className={styles.subtitle}>
          Manage your display name, username, biography, and profile picture.
        </p>
      </header>

      <ProfileForm key={activeUser.id} user={activeUser} />
    </section>
  );
}
