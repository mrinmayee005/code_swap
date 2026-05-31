import { useState, useEffect, useCallback } from "react";
import {
  Mic, MicOff, Camera, CameraOff, Monitor, MonitorOff,
  PhoneOff, Users, Clock, Keyboard,
} from "lucide-react";
import { toast } from "sonner";

import RoomLobby from "@/components/room/RoomLobby";
import CodeEditorPanel from "@/components/room/CodeEditorPanel";
import VideoPanel from "@/components/room/VideoPanel";
import TerminalOutput from "@/components/room/TerminalOutput";
import ParticipantsPanel from "@/components/room/ParticipantsPanel";
import ClassesBrowser from "@/components/room/ClassesBrowser";
import { useSessionTimer } from "@/hooks/useSessionTimer";
import { useMediaDevices } from "@/hooks/useMediaDevices";
import { useAuth } from "@/contexts/AuthContext";

export default function CodingRoom() {
  const { user } = useAuth();
  const [roomId, setRoomId] = useState("");
  const [joined, setJoined] = useState(false);
  const [language, setLanguage] = useState("javascript");
  const [terminalOutput, setTerminalOutput] = useState("");
  const [showTerminal, setShowTerminal] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);

  const timer = useSessionTimer(joined);
  const media = useMediaDevices();

  // Keyboard shortcuts
  useEffect(() => {
    if (!joined) return;
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case "enter":
            e.preventDefault();
            document.dispatchEvent(new CustomEvent("codeswap:run"));
            break;
          case "m":
            e.preventDefault();
            media.toggleMic();
            break;
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [joined, media]);

  const handleJoin = useCallback((id: string, lang?: string) => {
    setRoomId(id);
    if (lang) setLanguage(lang);
    setJoined(true);
    toast.success(`Joined room ${id}`);
  }, []);

  const handleLeave = useCallback(() => {
    media.cleanup();
    setJoined(false);
    setShowTerminal(false);
    setTerminalOutput("");
    toast.info("Left session");
  }, [media]);

  const handleRun = useCallback((output: string) => {
    setTerminalOutput(output);
    setShowTerminal(true);
    toast.success("Code executed!");
  }, []);

  const userName = user?.name || "You";
  const participants = [
    { name: `${userName} (You)`, role: "Teacher", micOn: media.micOn, camOn: media.camOn, isSpeaking: media.isSpeaking },
    { name: "Peer", role: "Learner", micOn: true, camOn: false, isSpeaking: false },
  ];

  // Show lobby + classes browser when not joined
  if (!joined) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <RoomLobby onJoin={handleJoin} />
          <ClassesBrowser onJoinClass={handleJoin} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-64px)] flex-col bg-background">
      {/* Top Info Bar */}
      <div className="flex items-center justify-between border-b border-border bg-card px-4 py-2">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            <span className="h-2 w-2 rounded-full bg-accent animate-glow-pulse" />
            Room {roomId}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" /> {userName}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {language.charAt(0).toUpperCase() + language.slice(1)}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> {timer}
          </span>
          <button onClick={() => setShowShortcuts(!showShortcuts)} className="text-muted-foreground hover:text-foreground" title="Keyboard shortcuts">
            <Keyboard className="h-4 w-4" />
          </button>
        </div>
      </div>

      {showShortcuts && (
        <div className="absolute right-4 top-[120px] z-50 rounded-lg border border-border bg-card p-3 shadow-lg text-xs space-y-1 text-muted-foreground">
          <p className="font-semibold text-foreground mb-1">Shortcuts</p>
          <p><kbd className="rounded bg-secondary px-1 text-foreground">Ctrl+Enter</kbd> Run Code</p>
          <p><kbd className="rounded bg-secondary px-1 text-foreground">Ctrl+M</kbd> Toggle Mic</p>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex flex-1 flex-col border-r border-border">
          <CodeEditorPanel language={language} onLanguageChange={setLanguage} roomId={roomId} onRun={handleRun} isTyping={isTyping} onTyping={setIsTyping} />
          <TerminalOutput output={terminalOutput} visible={showTerminal} onClose={() => setShowTerminal(false)} />
        </div>

        <div className="hidden w-72 flex-col gap-2 p-2 lg:flex">
          <VideoPanel label="Remote Peer" camOn={false} isSpeaking={false} />
          <VideoPanel label={userName} isLocal camOn={media.camOn} isSpeaking={media.isSpeaking} videoRef={media.localVideoRef as React.RefObject<HTMLVideoElement>} />
          {media.screenSharing && (
            <div className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-center text-xs text-primary">
              <Monitor className="mx-auto mb-1 h-4 w-4" />
              You are sharing your screen
            </div>
          )}
          <ParticipantsPanel participants={participants} />
        </div>
      </div>

      {/* Bottom Control Bar */}
      <div className="flex items-center justify-between border-t border-border bg-card px-4 py-2.5">
        <div className="flex items-center gap-2">
          <ControlBtn active={media.micOn} onClick={media.toggleMic} icon={media.micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />} label={media.micOn ? "Mute" : "Unmute"} />
          <ControlBtn active={media.camOn} onClick={media.toggleCam} icon={media.camOn ? <Camera className="h-4 w-4" /> : <CameraOff className="h-4 w-4" />} label={media.camOn ? "Stop Cam" : "Start Cam"} />
          <ControlBtn active={media.screenSharing} onClick={media.toggleScreen} icon={media.screenSharing ? <MonitorOff className="h-4 w-4" /> : <Monitor className="h-4 w-4" />} label={media.screenSharing ? "Stop Share" : "Share Screen"} />
        </div>
        <button onClick={handleLeave} className="flex items-center gap-2 rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground transition-colors hover:bg-destructive/90">
          <PhoneOff className="h-4 w-4" /> Leave
        </button>
      </div>
    </div>
  );
}

function ControlBtn({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button onClick={onClick} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground hover:bg-muted"}`}>
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
