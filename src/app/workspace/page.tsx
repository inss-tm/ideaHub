"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { DashboardSkeleton } from "@/components/Skeleton";
import { useIdeaHub } from "@/context/IdeaHubContext";
import { API_BASE_URL, getStoredToken } from "@/lib/api";
import { formatRelativeDate } from "@/lib/format";
import styles from "./page.module.css";

interface WorkspaceTask {
  id: string;
  text: string;
  done: boolean;
  author: string;
}

interface WorkspaceState {
  notes: string;
  tasks: WorkspaceTask[];
  updatedAt: string;
  updatedBy: string;
}

interface PresenceUser {
  socketId: string;
  username: string;
}

function WorkspaceContent() {
  const searchParams = useSearchParams();
  const initialRoom = searchParams.get("ideaId") || "club-lounge";

  const { state, currentUser, isHydrated } = useIdeaHub();
  const [roomId, setRoomId] = useState(initialRoom);
  const [connected, setConnected] = useState(false);
  const [presence, setPresence] = useState<PresenceUser[]>([]);
  const [notes, setNotes] = useState("");
  const [tasks, setTasks] = useState<WorkspaceTask[]>([]);
  const [lastSynced, setLastSynced] = useState<{
    at: string;
    by: string;
  } | null>(null);
  const [newTaskText, setNewTaskText] = useState("");

  const socketRef = useRef<Socket | null>(null);

  const approvedIdeas = useMemo(
    () => state.ideas.filter((i) => i.status === "Approved"),
    [state.ideas],
  );

  const activeUsername = currentUser?.username ?? "Guest";

  useEffect(() => {
    const token = getStoredToken();
    const socketOrigin = API_BASE_URL.replace(/\/api\/?$/, "");
    const socket = io(`${socketOrigin}/realtime`, {
      auth: token ? { token } : undefined,
      withCredentials: true,
      transports: ["websocket", "polling"],
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      setConnected(true);
      socket.emit("workspace:join", {
        ideaId: roomId,
        username: activeUsername,
      });
    });

    socket.on("disconnect", () => {
      setConnected(false);
    });

    socket.on("workspace:presence", (users: PresenceUser[]) => {
      setPresence(users);
    });

    socket.on("workspace:state", (next: WorkspaceState) => {
      setNotes(next.notes ?? "");
      setTasks(Array.isArray(next.tasks) ? next.tasks : []);
      setLastSynced({
        at: next.updatedAt,
        by: next.updatedBy,
      });
    });

    return () => {
      socket.emit("workspace:leave", { ideaId: roomId });
      socket.disconnect();
      socketRef.current = null;
    };
  }, [roomId, activeUsername]);

  const emitUpdate = (nextNotes: string, nextTasks: WorkspaceTask[]) => {
    const now = new Date().toISOString();
    setLastSynced({ at: now, by: activeUsername });
    socketRef.current?.emit("workspace:update", {
      ideaId: roomId,
      notes: nextNotes,
      tasks: nextTasks,
      username: activeUsername,
    });
  };

  const handleNotesChange = (value: string) => {
    setNotes(value);
    emitUpdate(value, tasks);
  };

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    const clean = newTaskText.trim();
    if (!clean) return;
    const nextTasks: WorkspaceTask[] = [
      ...tasks,
      {
        id: `task-${crypto.randomUUID()}`,
        text: clean,
        done: false,
        author: activeUsername,
      },
    ];
    setTasks(nextTasks);
    setNewTaskText("");
    emitUpdate(notes, nextTasks);
  };

  const handleToggleTask = (taskId: string) => {
    const nextTasks = tasks.map((t) =>
      t.id === taskId ? { ...t, done: !t.done } : t,
    );
    setTasks(nextTasks);
    emitUpdate(notes, nextTasks);
  };

  const handleRemoveTask = (taskId: string) => {
    const nextTasks = tasks.filter((t) => t.id !== taskId);
    setTasks(nextTasks);
    emitUpdate(notes, nextTasks);
  };

  if (!isHydrated) {
    return <DashboardSkeleton />;
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Collaborative Workspace</h1>
            <span
              className={`${styles.statusPill} ${
                connected ? styles.statusOnline : styles.statusOffline
              }`}
              role="status"
            >
              <span className={styles.statusDot} aria-hidden="true" />
              {connected ? "Connected" : "Connecting..."}
            </span>
          </div>
          <p className={styles.subtitle}>
            Real-time shared notes and action items synced across active club members.
          </p>
        </div>

        <div className={styles.roomControl}>
          <label htmlFor="workspace-room" className="sr-only">
            Select workspace room
          </label>
          <select
            id="workspace-room"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="field-select"
          >
            <option value="club-lounge">General Club Lounge</option>
            {approvedIdeas.map((idea) => (
              <option key={idea.id} value={idea.id}>
                {idea.title}
              </option>
            ))}
          </select>
          {roomId !== "club-lounge" && (
            <Link href={`/ideas/${roomId}`} className="btn btn-secondary btn-sm">
              View Idea
            </Link>
          )}
        </div>
      </header>

      <section className={styles.presenceBar} aria-label="Active collaborators">
        <span className={styles.presenceLabel}>
          Active now ({presence.length})
        </span>
        <div className={styles.presenceList}>
          {presence.length === 0 ? (
            <span className={styles.presenceEmpty}>Waiting for peers...</span>
          ) : (
            presence.map((user) => (
              <span key={user.socketId} className={styles.presenceChip}>
                <span className={styles.presenceDot} aria-hidden="true" />
                @{user.username}
              </span>
            ))
          )}
        </div>
        {lastSynced && (
          <span className={styles.syncMeta}>
            Last edit by @{lastSynced.by} · {formatRelativeDate(lastSynced.at)}
          </span>
        )}
      </section>

      <div className={styles.grid}>
        <section className={styles.panel} aria-labelledby="notes-heading">
          <div className={styles.panelHeader}>
            <h2 id="notes-heading" className={styles.panelTitle}>
              Shared Scratchpad
            </h2>
            <span className={styles.panelHint}>Auto-synced live</span>
          </div>
          <label htmlFor="workspace-notes" className="sr-only">
            Shared notes
          </label>
          <textarea
            id="workspace-notes"
            value={notes}
            onChange={(e) => handleNotesChange(e.target.value)}
            placeholder="Outline architecture, event logistics, roles, or meeting notes..."
            className={`field-textarea ${styles.notesArea}`}
            rows={12}
          />
        </section>

        <section className={styles.panel} aria-labelledby="tasks-heading">
          <div className={styles.panelHeader}>
            <h2 id="tasks-heading" className={styles.panelTitle}>
              Action Items
            </h2>
            <span className={styles.panelHint}>
              {tasks.filter((t) => t.done).length}/{tasks.length} done
            </span>
          </div>

          <form onSubmit={handleAddTask} className={styles.taskForm}>
            <label htmlFor="new-task-input" className="sr-only">
              New action item
            </label>
            <input
              id="new-task-input"
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="Add a shared task..."
              className="field-input"
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Add
            </button>
          </form>

          {tasks.length === 0 ? (
            <p className={styles.emptyTasks}>
              No action items yet. Add one above to coordinate with collaborators.
            </p>
          ) : (
            <ul className={styles.taskList} aria-live="polite">
              {tasks.map((task) => (
                <li key={task.id} className={styles.taskItem}>
                  <label className={styles.taskLabel}>
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => handleToggleTask(task.id)}
                      className={styles.checkbox}
                    />
                    <span
                      className={`${styles.taskText} ${
                        task.done ? styles.taskTextDone : ""
                      }`}
                    >
                      {task.text}
                    </span>
                  </label>
                  <div className={styles.taskMeta}>
                    <span className={styles.taskAuthor}>@{task.author}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTask(task.id)}
                      className={styles.removeTaskBtn}
                      aria-label={`Remove task ${task.text}`}
                    >
                      ×
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default function WorkspacePage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <WorkspaceContent />
    </Suspense>
  );
}
