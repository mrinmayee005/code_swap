import { ArrowRight, Code2, Users, Zap, Monitor } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-20 pb-32 sm:px-6">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
            <Zap className="h-3.5 w-3.5" />
            Peer-to-Peer Skill Exchange
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
            Swap Skills.{" "}
            <span className="text-gradient-primary">Ship Faster.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            CodeSwap connects developers who want to teach what they know and learn what they don't.
            Find your perfect skill partner, start a live coding session, and grow together.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary/90 glow-primary-strong"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 font-semibold text-secondary-foreground transition-colors hover:bg-muted"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Users, title: "Smart Matching", desc: "Our algorithm finds developers whose skills perfectly complement yours." },
            { icon: Monitor, title: "Live Coding Sessions", desc: "Screen share, voice chat, and collaborative code editing in real time." },
            { icon: Code2, title: "Shared Code Editor", desc: "Write code together with syntax highlighting and real-time sync." },
          ].map((f) => (
            <div key={f.title} className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:glow-primary">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-card/50 px-4 py-20 text-center sm:px-6">
        <h2 className="text-3xl font-bold">Ready to swap skills?</h2>
        <p className="mt-3 text-muted-foreground">Join hundreds of developers exchanging knowledge every day.</p>
        <Link
          to="/register"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary/90 glow-primary"
        >
          Create Your Profile <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
