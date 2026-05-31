import { useState } from "react";
import { Monitor, Copy } from "lucide-react";
import { toast } from "sonner";

interface Props {
  onJoin: (roomId: string, language?: string) => void;
}

export default function RoomLobby({ onJoin }: Props) {
  const [roomId, setRoomId] = useState("");

  const generateRoom = () => {
    const id = Math.floor(1000 + Math.random() * 9000).toString();
    setRoomId(id);
    toast.success(`Room ${id} created!`);
  };

  const joinRoom = () => {
    if (!roomId) return toast.error("Enter a room ID");
    onJoin(roomId);
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 glow-primary-strong">
          <Monitor className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Live Coding Room</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Create or join a room for 1:1 pair programming
        </p>

        <div className="mt-8 space-y-4">
          <button onClick={generateRoom} className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 glow-primary">
            Create New Room
          </button>

          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">or join existing</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="flex gap-2">
            <input
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="flex-1 rounded-lg border border-border bg-secondary px-4 py-3 text-center font-mono text-lg tracking-widest text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="Room ID"
              maxLength={4}
            />
            <button onClick={joinRoom} className="rounded-lg bg-secondary px-6 font-medium text-foreground transition-colors hover:bg-muted border border-border">
              Join
            </button>
          </div>

          {roomId && (
            <button
              onClick={() => { navigator.clipboard.writeText(roomId); toast.success("Room ID copied!"); }}
              className="flex items-center gap-1 mx-auto text-sm text-primary hover:underline"
            >
              <Copy className="h-3.5 w-3.5" /> Copy Room ID: {roomId}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
