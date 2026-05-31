import { useState, useEffect } from "react";
import { BookOpen, Users, Clock, Play, Calendar, Plus, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { getClasses, addClass, joinClass, seedMockClasses, CodingClass } from "@/data/sharedStore";
import { toast } from "sonner";

interface Props {
  onJoinClass: (roomId: string, language?: string) => void;
}

export default function ClassesBrowser({ onJoinClass }: Props) {
  const { user } = useAuth();
  const [classes, setClasses] = useState<CodingClass[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [maxStudents, setMaxStudents] = useState(10);
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledDate, setScheduledDate] = useState("");

  useEffect(() => {
    seedMockClasses();
    setClasses(getClasses());

    const handler = (e: StorageEvent) => {
      if (e.key === "codeswap-classes") setClasses(getClasses());
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const handleCreate = () => {
    if (!user || !title.trim()) return toast.error("Title is required");
    const roomId = Math.floor(1000 + Math.random() * 9000).toString();
    const newClass: CodingClass = {
      id: "cls-" + Date.now(),
      title: title.trim(),
      description: description.trim(),
      language,
      teacherId: user.id,
      teacherName: user.name,
      teacherAvatar: user.avatar,
      roomId,
      status: isScheduled ? "scheduled" : "active",
      scheduledAt: isScheduled ? scheduledDate : undefined,
      createdAt: new Date().toISOString(),
      maxStudents,
      students: [],
    };
    addClass(newClass);
    setClasses(getClasses());
    setShowCreate(false);
    setTitle("");
    setDescription("");
    toast.success(`Class "${newClass.title}" created!`);
    if (!isScheduled) onJoinClass(roomId, language);
  };

  const handleJoin = (cls: CodingClass) => {
    if (!user) return;
    if (cls.status === "scheduled") return toast.info("This class hasn't started yet");
    if (cls.students.length >= cls.maxStudents && cls.teacherId !== user.id) return toast.error("Class is full");
    joinClass(cls.id, user.id);
    setClasses(getClasses());
    onJoinClass(cls.roomId, cls.language);
  };

  const languages = ["javascript", "typescript", "python", "c++", "java", "go", "rust"];
  const activeClasses = classes.filter((c) => c.status === "active");
  const scheduledClasses = classes.filter((c) => c.status === "scheduled");

  return (
    <div className="flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <BookOpen className="h-5 w-5 text-primary" />
            Public Classes
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">Browse or create live coding sessions</p>
        </div>
        {user && (
          <button
            onClick={() => setShowCreate(!showCreate)}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            {showCreate ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {showCreate ? "Cancel" : "Create Class"}
          </button>
        )}
      </div>

      {/* Create Class Form */}
      {showCreate && (
        <div className="mb-6 rounded-xl border border-primary/20 bg-card p-4 space-y-3">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Class title (e.g. Python for Beginners)" className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Brief description..." rows={2} className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none resize-none" />
          <div className="flex gap-3">
            <select value={language} onChange={(e) => setLanguage(e.target.value)} className="rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none">
              {languages.map((l) => <option key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</option>)}
            </select>
            <input type="number" value={maxStudents} onChange={(e) => setMaxStudents(Number(e.target.value))} min={2} max={50} className="w-20 rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none" placeholder="Max" />
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" checked={isScheduled} onChange={(e) => setIsScheduled(e.target.checked)} className="rounded" />
              Schedule for later
            </label>
            {isScheduled && (
              <input type="datetime-local" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} className="rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none" />
            )}
          </div>
          <button onClick={handleCreate} className="w-full rounded-lg bg-primary py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            {isScheduled ? "Schedule Class" : "Start Class Now"}
          </button>
        </div>
      )}

      {/* Active Classes */}
      {activeClasses.length > 0 && (
        <div className="mb-6">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-neon-green animate-glow-pulse" />
            Live Now
          </h3>
          <div className="space-y-3">
            {activeClasses.map((cls) => (
              <ClassCard key={cls.id} cls={cls} onJoin={() => handleJoin(cls)} userId={user?.id} />
            ))}
          </div>
        </div>
      )}

      {/* Scheduled Classes */}
      {scheduledClasses.length > 0 && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            Upcoming
          </h3>
          <div className="space-y-3">
            {scheduledClasses.map((cls) => (
              <ClassCard key={cls.id} cls={cls} onJoin={() => handleJoin(cls)} userId={user?.id} />
            ))}
          </div>
        </div>
      )}

      {classes.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">No classes yet. Be the first to create one!</p>
      )}
    </div>
  );
}

function ClassCard({ cls, onJoin, userId }: { cls: CodingClass; onJoin: () => void; userId?: string }) {
  const isTeacher = userId === cls.teacherId;
  const isFull = cls.students.length >= cls.maxStudents;
  const hasJoined = cls.students.includes(userId || "");

  return (
    <div className={`rounded-xl border bg-card p-4 transition-all hover:border-primary/30 ${cls.status === "active" ? "border-neon-green/20" : "border-border"}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img src={cls.teacherAvatar} alt={cls.teacherName} className="h-10 w-10 rounded-full border border-border" />
          <div>
            <p className="font-semibold text-sm">{cls.title}</p>
            <p className="text-xs text-muted-foreground">by {cls.teacherName}</p>
          </div>
        </div>
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${cls.status === "active" ? "bg-neon-green/10 text-neon-green" : "bg-neon-orange/10 text-neon-orange"}`}>
          {cls.status === "active" ? "🟢 LIVE" : "📅 Scheduled"}
        </span>
      </div>
      {cls.description && <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{cls.description}</p>}
      <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="rounded bg-secondary px-2 py-0.5 font-mono">{cls.language}</span>
        <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {cls.students.length}/{cls.maxStudents}</span>
        {cls.scheduledAt && <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {new Date(cls.scheduledAt).toLocaleString()}</span>}
      </div>
      <button
        onClick={onJoin}
        disabled={cls.status === "scheduled" && !isTeacher}
        className={`mt-3 flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-colors ${
          isTeacher
            ? "bg-accent/10 text-accent hover:bg-accent/20"
            : isFull
            ? "bg-secondary text-muted-foreground cursor-not-allowed"
            : hasJoined
            ? "bg-neon-green/10 text-neon-green hover:bg-neon-green/20"
            : "bg-primary text-primary-foreground hover:bg-primary/90"
        }`}
      >
        <Play className="h-3.5 w-3.5" />
        {isTeacher ? "Enter Your Class" : isFull ? "Class Full" : hasJoined ? "Rejoin Class" : "Join Class"}
      </button>
    </div>
  );
}
