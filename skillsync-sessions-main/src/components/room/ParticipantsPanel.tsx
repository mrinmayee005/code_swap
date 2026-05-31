import { Mic, MicOff, Camera, CameraOff } from "lucide-react";

interface Participant {
  name: string;
  role: string;
  micOn: boolean;
  camOn: boolean;
  isSpeaking: boolean;
}

interface Props {
  participants: Participant[];
}

export default function ParticipantsPanel({ participants }: Props) {
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Participants
      </h3>
      <div className="space-y-2">
        {participants.map((p) => (
          <div key={p.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`h-2 w-2 rounded-full ${
                  p.isSpeaking ? "bg-accent animate-glow-pulse" : "bg-muted-foreground/40"
                }`}
              />
              <span className="text-sm text-foreground">{p.name}</span>
              <span className="text-[10px] text-muted-foreground">({p.role})</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              {p.micOn ? <Mic className="h-3 w-3 text-accent" /> : <MicOff className="h-3 w-3" />}
              {p.camOn ? <Camera className="h-3 w-3 text-accent" /> : <CameraOff className="h-3 w-3" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
