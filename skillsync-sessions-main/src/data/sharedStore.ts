/**
 * Shared localStorage-based store for cross-account data visibility.
 * This bridges multiple browser sessions until a real backend is added.
 */
import { User, SkillRequest, mockUsers, currentUser as defaultUser } from "./mockData";

const KEYS = {
  USERS: "codeswap-registered",
  REQUESTS: "codeswap-requests",
  CLASSES: "codeswap-classes",
} as const;

// ── User Pool ──
// Returns all users: built-in mock users + any registered via the app
export function getAllUsers(): User[] {
  const registered: User[] = JSON.parse(localStorage.getItem(KEYS.USERS) || "[]");
  const builtIn = [defaultUser, ...mockUsers];
  // Merge, avoiding duplicates by id
  const seen = new Set<string>();
  const all: User[] = [];
  for (const u of [...builtIn, ...registered]) {
    if (!seen.has(u.id)) {
      seen.add(u.id);
      all.push(u);
    }
  }
  return all;
}

// ── Skill Requests ──
export function getRequests(): SkillRequest[] {
  return JSON.parse(localStorage.getItem(KEYS.REQUESTS) || "[]");
}

export function saveRequests(requests: SkillRequest[]) {
  localStorage.setItem(KEYS.REQUESTS, JSON.stringify(requests));
  // Dispatch storage event for other tabs
  window.dispatchEvent(new StorageEvent("storage", { key: KEYS.REQUESTS }));
}

export function addRequest(req: SkillRequest) {
  const all = getRequests();
  all.push(req);
  saveRequests(all);
}

export function updateRequestStatus(id: string, status: "accepted" | "rejected") {
  const all = getRequests().map((r) => (r.id === id ? { ...r, status } : r));
  saveRequests(all);
}

// ── Public Coding Classes ──
export interface CodingClass {
  id: string;
  title: string;
  description: string;
  language: string;
  teacherId: string;
  teacherName: string;
  teacherAvatar: string;
  roomId: string;
  status: "active" | "scheduled";
  scheduledAt?: string; // ISO date for scheduled classes
  createdAt: string;
  maxStudents: number;
  students: string[]; // user IDs of joined students
}

export function getClasses(): CodingClass[] {
  return JSON.parse(localStorage.getItem(KEYS.CLASSES) || "[]");
}

export function saveClasses(classes: CodingClass[]) {
  localStorage.setItem(KEYS.CLASSES, JSON.stringify(classes));
  window.dispatchEvent(new StorageEvent("storage", { key: KEYS.CLASSES }));
}

export function addClass(cls: CodingClass) {
  const all = getClasses();
  all.push(cls);
  saveClasses(all);
}

export function joinClass(classId: string, userId: string) {
  const all = getClasses().map((c) => {
    if (c.id === classId && !c.students.includes(userId) && c.students.length < c.maxStudents) {
      return { ...c, students: [...c.students, userId] };
    }
    return c;
  });
  saveClasses(all);
}

export function endClass(classId: string) {
  const all = getClasses().filter((c) => c.id !== classId);
  saveClasses(all);
}

// ── Mock seed data for classes ──
export function seedMockClasses() {
  if (getClasses().length > 0) return;
  const seed: CodingClass[] = [
    {
      id: "cls-1",
      title: "React Hooks Masterclass",
      description: "Deep dive into useState, useEffect, useCallback and custom hooks",
      language: "javascript",
      teacherId: "u2",
      teacherName: "Sarah Kim",
      teacherAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      roomId: "1001",
      status: "active",
      createdAt: new Date().toISOString(),
      maxStudents: 10,
      students: ["u5"],
    },
    {
      id: "cls-2",
      title: "Go Concurrency Patterns",
      description: "Learn goroutines, channels, and sync patterns in Go",
      language: "go",
      teacherId: "u3",
      teacherName: "Marcus Johnson",
      teacherAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
      roomId: "1002",
      status: "scheduled",
      scheduledAt: new Date(Date.now() + 86400000).toISOString(),
      createdAt: new Date().toISOString(),
      maxStudents: 8,
      students: [],
    },
  ];
  saveClasses(seed);
}
