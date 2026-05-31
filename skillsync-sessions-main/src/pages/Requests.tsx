import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getRequests, updateRequestStatus } from "@/data/sharedStore";
import { SkillRequest } from "@/data/mockData";
import { toast } from "sonner";
import { Check, X, Clock, Send, Inbox } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Tab = "received" | "sent" | "accepted";

export default function Requests() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("received");
  const [requests, setRequests] = useState<SkillRequest[]>([]);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    // Load from shared store
    setRequests(getRequests());

    // Listen for cross-tab updates
    const handler = (e: StorageEvent) => {
      if (e.key === "codeswap-requests") setRequests(getRequests());
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [user, navigate]);

  if (!user) return null;

  const received = requests.filter((r) => r.receiverId === user.id);
  const sent = requests.filter((r) => r.senderId === user.id);
  const accepted = requests.filter((r) => r.status === "accepted" && (r.receiverId === user.id || r.senderId === user.id));

  const handleAction = (id: string, action: "accepted" | "rejected") => {
    updateRequestStatus(id, action);
    setRequests(getRequests());
    toast.success(`Request ${action}`);
  };

  const items = tab === "received" ? received : tab === "sent" ? sent : accepted;
  const tabs: { key: Tab; label: string; icon: React.ElementType; count: number }[] = [
    { key: "received", label: "Received", icon: Inbox, count: received.filter((r) => r.status === "pending").length },
    { key: "sent", label: "Sent", icon: Send, count: sent.length },
    { key: "accepted", label: "Accepted", icon: Check, count: accepted.length },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold">Skill Requests</h1>

      <div className="mb-6 flex gap-1 rounded-lg border border-border bg-secondary p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              tab === t.key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
            {t.count > 0 && <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-xs text-primary">{t.count}</span>}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">No requests here yet</p>
        ) : (
          items.map((r) => (
            <div key={r.id} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-start gap-3">
                <img src={r.senderId === user.id ? user.avatar : r.senderAvatar} alt="" className="h-10 w-10 rounded-full border border-border" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{r.senderId === user.id ? `To: ${r.receiverName}` : r.senderName}</p>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      r.status === "pending" ? "bg-neon-orange/10 text-neon-orange" :
                      r.status === "accepted" ? "bg-neon-green/10 text-neon-green" :
                      "bg-destructive/10 text-destructive"
                    }`}>
                      {r.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{r.message}</p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" /> {r.createdAt}
                    <span className="font-mono text-primary">{r.skillOffered}</span>
                    <span>⇄</span>
                    <span className="font-mono text-neon-purple">{r.skillWanted}</span>
                  </div>
                </div>
              </div>
              {r.status === "pending" && r.receiverId === user.id && (
                <div className="mt-3 flex gap-2 border-t border-border pt-3">
                  <button onClick={() => handleAction(r.id, "accepted")} className="flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90">
                    <Check className="h-3 w-3" /> Accept
                  </button>
                  <button onClick={() => handleAction(r.id, "rejected")} className="flex items-center gap-1 rounded-md bg-destructive/10 px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/20">
                    <X className="h-3 w-3" /> Decline
                  </button>
                </div>
              )}
              {r.status === "accepted" && (
                <div className="mt-3 border-t border-border pt-3">
                  <a href="/room" className="inline-flex items-center gap-1 rounded-md bg-neon-green/10 px-3 py-1.5 text-xs font-medium text-neon-green hover:bg-neon-green/20">
                    Start Session →
                  </a>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
