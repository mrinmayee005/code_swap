import { Link, useNavigate } from "react-router-dom";
import { Users, ArrowRight, Clock, BookOpen } from "lucide-react";
import { mockSessions, mockProgress, getSkillMatches } from "@/data/mockData";
import { getAllUsers, getRequests } from "@/data/sharedStore";
import { SkillBadge, RatingStars, ProgressBar } from "@/components/SkillComponents";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  // Use ALL users (mock + registered) for matching
  const allUsersPool = getAllUsers().filter((u) => u.id !== user.id);
  const matches = getSkillMatches(user, allUsersPool);
  const receivedRequests = getRequests().filter((r) => r.receiverId === user.id && r.status === "pending");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Welcome back, <span className="text-gradient-primary">{user.name}</span>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Here's your skill exchange overview</p>
        </div>
        <Link to="/browse" className="hidden items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:inline-flex">
          Find Partners <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-4">
        {[
          { label: "Sessions", value: user.sessionsCompleted, icon: BookOpen },
          { label: "Rating", value: user.rating.toFixed(1), icon: Users },
          { label: "Skills Offered", value: user.skillsOffered.length, icon: ArrowRight },
          { label: "Pending Requests", value: receivedRequests.length, icon: Clock },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{s.label}</span>
              <s.icon className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left: Matches + Requests */}
        <div className="lg:col-span-2 space-y-8">
          {/* Skill Matches */}
          <div>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <Users className="h-5 w-5 text-primary" />
              Best Skill Matches
            </h2>
            <div className="space-y-3">
              {matches.length === 0 && (
                <p className="text-sm text-muted-foreground">Add skills to your profile to find matches!</p>
              )}
              {matches.slice(0, 3).map((m) => (
                <div key={m.id} className="rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img src={m.avatar} alt={m.name} className="h-10 w-10 rounded-full border border-border" />
                      <div>
                        <p className="font-semibold">{m.name}</p>
                        <RatingStars rating={m.rating} />
                      </div>
                    </div>
                    <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      {m.matchScore} match{m.matchScore > 1 ? "es" : ""}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {m.matchedSkills.offered.map((s) => <SkillBadge key={s} skill={s} variant="matched" />)}
                    {m.matchedSkills.wanted.map((s) => <SkillBadge key={s} skill={s} variant="wanted" />)}
                  </div>
                  <Link to="/browse" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                    Connect <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Requests */}
          <div>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <Clock className="h-5 w-5 text-primary" />
              Pending Requests
            </h2>
            {receivedRequests.length === 0 ? (
              <p className="text-sm text-muted-foreground">No pending requests</p>
            ) : (
              <div className="space-y-3">
                {receivedRequests.map((r) => (
                  <div key={r.id} className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center gap-3">
                      <img src={r.senderAvatar} alt={r.senderName} className="h-9 w-9 rounded-full border border-border" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{r.senderName}</p>
                        <p className="text-xs text-muted-foreground">{r.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-8">
          {/* My Skills */}
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Skills I Offer</h3>
            <div className="flex flex-wrap gap-1.5">
              {user.skillsOffered.length === 0 && <p className="text-xs text-muted-foreground">No skills added yet</p>}
              {user.skillsOffered.map((s) => <SkillBadge key={s} skill={s} variant="offered" />)}
            </div>
            <h3 className="mb-3 mt-5 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Skills I Want</h3>
            <div className="flex flex-wrap gap-1.5">
              {user.skillsWanted.length === 0 && <p className="text-xs text-muted-foreground">No skills added yet</p>}
              {user.skillsWanted.map((s) => <SkillBadge key={s} skill={s} variant="wanted" />)}
            </div>
          </div>

          {/* Learning Progress */}
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Learning Progress</h3>
            <div className="space-y-3">
              {mockProgress.map((p) => (
                <ProgressBar key={p.skill} {...p} />
              ))}
            </div>
          </div>

          {/* Session History */}
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recent Sessions</h3>
            <div className="space-y-3">
              {mockSessions.slice(0, 3).map((s) => (
                <div key={s.id} className="flex items-center gap-3">
                  <img src={s.partnerAvatar} alt={s.partnerName} className="h-8 w-8 rounded-full border border-border" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{s.skill}</p>
                    <p className="text-xs text-muted-foreground">{s.date} · {s.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
