import { useState, useEffect } from "react";
import { Search, Send } from "lucide-react";
import { getSkillMatches } from "@/data/mockData";
import { getAllUsers, addRequest } from "@/data/sharedStore";
import { SkillBadge, RatingStars } from "@/components/SkillComponents";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function SkillBrowser() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  // Get ALL users (mock + registered) excluding self, then compute matches
  const allUsersPool = getAllUsers().filter((u) => u.id !== user.id);
  const matches = getSkillMatches(user, allUsersPool);
  const matchedIds = new Set(matches.map((m) => m.id));
  const nonMatches = allUsersPool
    .filter((u) => !matchedIds.has(u.id))
    .map((u) => ({ ...u, matchScore: 0, matchedSkills: { offered: [] as string[], wanted: [] as string[] } }));
  const allUsers = [...matches, ...nonMatches];

  const filtered = allUsers.filter((u) =>
    search === "" ||
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.skillsOffered.some((s) => s.toLowerCase().includes(search.toLowerCase())) ||
    u.skillsWanted.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  const handleSendRequest = (target: typeof allUsers[0]) => {
    // Build a request and persist it to shared storage
    const matchedOffered = user.skillsOffered.filter((s) => target.skillsWanted.includes(s));
    const matchedWanted = target.skillsOffered.filter((s) => user.skillsWanted.includes(s));

    addRequest({
      id: "r-" + Date.now(),
      senderId: user.id,
      senderName: user.name,
      senderAvatar: user.avatar,
      receiverId: target.id,
      receiverName: target.name,
      message: `I'd love to exchange skills! I can teach ${matchedOffered[0] || user.skillsOffered[0] || "my skills"} and learn ${matchedWanted[0] || target.skillsOffered[0] || "from you"}.`,
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
      skillOffered: matchedOffered[0] || user.skillsOffered[0] || "General",
      skillWanted: matchedWanted[0] || target.skillsOffered[0] || "General",
    });
    toast.success(`Skill exchange request sent to ${target.name}!`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Skill Browser</h1>
        <p className="mt-1 text-sm text-muted-foreground">Find developers to exchange skills with</p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-border bg-secondary pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="Search by name or skill..."
        />
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-muted-foreground">
          No users found. Register more accounts with matching skills to see them here!
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((u) => (
          <div key={u.id} className={`rounded-xl border bg-card p-5 transition-all hover:border-primary/30 ${u.matchScore > 0 ? "border-primary/20 glow-primary" : "border-border"}`}>
            {u.matchScore > 0 && (
              <div className="mb-3 inline-flex rounded-full bg-neon-green/10 px-2.5 py-0.5 text-xs font-medium text-neon-green">
                ✨ Best Match · {u.matchScore} skill{u.matchScore > 1 ? "s" : ""}
              </div>
            )}
            <div className="flex items-center gap-3">
              <img src={u.avatar} alt={u.name} className="h-12 w-12 rounded-full border border-border" />
              <div>
                <p className="font-semibold">{u.name}</p>
                <RatingStars rating={u.rating} />
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground line-clamp-2">{u.bio}</p>
            <div className="mt-3">
              <p className="mb-1 text-xs font-medium text-muted-foreground">Offers</p>
              <div className="flex flex-wrap gap-1">
                {u.skillsOffered.map((s) => <SkillBadge key={s} skill={s} variant={u.matchedSkills?.offered.includes(s) ? "matched" : "offered"} />)}
              </div>
            </div>
            <div className="mt-2">
              <p className="mb-1 text-xs font-medium text-muted-foreground">Wants</p>
              <div className="flex flex-wrap gap-1">
                {u.skillsWanted.map((s) => <SkillBadge key={s} skill={s} variant="wanted" />)}
              </div>
            </div>
            <button
              onClick={() => handleSendRequest(u)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Send className="h-3.5 w-3.5" /> Send Request
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
