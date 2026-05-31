import { mockSessions, mockProgress } from "@/data/mockData";
import { SkillBadge, RatingStars, ProgressBar } from "@/components/SkillComponents";
import { Calendar, Award } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Profile Header */}
      <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <img src={user.avatar} alt={user.name} className="h-24 w-24 rounded-full border-2 border-primary/30 glow-primary" />
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{user.email}</p>
            <p className="mt-3 text-sm text-secondary-foreground leading-relaxed">{user.bio || "No bio yet."}</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground sm:justify-start">
              <RatingStars rating={user.rating} size="md" />
              <span className="flex items-center gap-1"><Award className="h-4 w-4" />{user.sessionsCompleted} sessions</span>
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />Joined Mar 2026</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Skills */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Skills I Offer</h2>
          <div className="flex flex-wrap gap-2">
            {user.skillsOffered.length === 0 && <p className="text-sm text-muted-foreground">No skills added yet</p>}
            {user.skillsOffered.map((s) => <SkillBadge key={s} skill={s} variant="offered" />)}
          </div>
          <h2 className="mb-4 mt-6 text-lg font-semibold">Skills I Want to Learn</h2>
          <div className="flex flex-wrap gap-2">
            {user.skillsWanted.length === 0 && <p className="text-sm text-muted-foreground">No skills added yet</p>}
            {user.skillsWanted.map((s) => <SkillBadge key={s} skill={s} variant="wanted" />)}
          </div>
        </div>

        {/* Progress */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Learning Progress</h2>
          <div className="space-y-4">
            {mockProgress.map((p) => <ProgressBar key={p.skill} {...p} />)}
          </div>
        </div>
      </div>

      {/* Session History */}
      <div className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 text-lg font-semibold">Session History</h2>
        <div className="space-y-3">
          {mockSessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-4">
              <div className="flex items-center gap-3">
                <img src={s.partnerAvatar} alt={s.partnerName} className="h-9 w-9 rounded-full border border-border" />
                <div>
                  <p className="font-medium">{s.skill}</p>
                  <p className="text-xs text-muted-foreground">with {s.partnerName} · {s.date}</p>
                </div>
              </div>
              <div className="text-right">
                <RatingStars rating={s.rating} />
                <p className="mt-1 text-xs text-muted-foreground">{s.duration}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
