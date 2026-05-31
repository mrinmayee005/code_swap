import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Code2, Eye, EyeOff, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", bio: "" });
  const [skillInput, setSkillInput] = useState("");
  const [wantInput, setWantInput] = useState("");
  const [offered, setOffered] = useState<string[]>([]);
  const [wanted, setWanted] = useState<string[]>([]);

  const addSkill = (type: "offered" | "wanted") => {
    const val = type === "offered" ? skillInput.trim() : wantInput.trim();
    if (!val) return;
    if (type === "offered" && !offered.includes(val)) {
      setOffered([...offered, val]);
      setSkillInput("");
    } else if (type === "wanted" && !wanted.includes(val)) {
      setWanted([...wanted, val]);
      setWantInput("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register({
      name: form.name,
      email: form.email,
      bio: form.bio,
      skillsOffered: offered,
      skillsWanted: wanted,
    });
    toast.success("Account created!");
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 glow-primary">
            <Code2 className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Join the CodeSwap community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium">Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Your name" required />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="you@example.com" required />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium">Password</label>
            <div className="relative">
              <input type={showPw ? "text" : "password"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full rounded-lg border border-border bg-secondary px-4 py-2.5 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="••••••••" required />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium">Bio</label>
            <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={2} className="w-full rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" placeholder="Tell others about yourself..." />
          </div>

          {/* Skills Offered */}
          <div>
            <label className="mb-1.5 block text-sm font-medium">Skills I Can Teach</label>
            <div className="flex gap-2">
              <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill("offered"))} className="flex-1 rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="e.g. Python" />
              <button type="button" onClick={() => addSkill("offered")} className="rounded-lg bg-primary/10 px-4 text-sm font-medium text-primary hover:bg-primary/20">Add</button>
            </div>
            {offered.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {offered.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary font-mono">
                    {s}
                    <button onClick={() => setOffered(offered.filter((x) => x !== s))}><X className="h-3 w-3" /></button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Skills Wanted */}
          <div>
            <label className="mb-1.5 block text-sm font-medium">Skills I Want to Learn</label>
            <div className="flex gap-2">
              <input value={wantInput} onChange={(e) => setWantInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill("wanted"))} className="flex-1 rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="e.g. React" />
              <button type="button" onClick={() => addSkill("wanted")} className="rounded-lg bg-neon-purple/10 px-4 text-sm font-medium text-neon-purple hover:bg-neon-purple/20">Add</button>
            </div>
            {wanted.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {wanted.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1 rounded-full border border-neon-purple/20 bg-neon-purple/10 px-2.5 py-0.5 text-xs font-medium text-neon-purple font-mono">
                    {s}
                    <button onClick={() => setWanted(wanted.filter((x) => x !== s))}><X className="h-3 w-3" /></button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <button type="submit" className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 glow-primary">
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
