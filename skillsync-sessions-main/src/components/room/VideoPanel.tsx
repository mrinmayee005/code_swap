import { Camera, CameraOff, User } from "lucide-react";
import React from "react";

interface Props {
  label: string;
  isLocal?: boolean;
  camOn: boolean;
  isSpeaking?: boolean;
  videoRef?: React.RefObject<HTMLVideoElement>;
}

export default function VideoPanel({ label, isLocal, camOn, isSpeaking, videoRef }: Props) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-lg border bg-card overflow-hidden transition-shadow ${
        isSpeaking ? "border-accent shadow-[0_0_12px_hsl(var(--accent)/0.5)]" : "border-border"
      }`}
      style={{ minHeight: 140 }}
    >
      {camOn ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={isLocal}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <User className="h-10 w-10" />
          <span className="text-xs">Camera off</span>
        </div>
      )}

      {/* Label overlay */}
      <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1.5 rounded-md bg-background/80 px-2 py-0.5 text-xs font-medium text-foreground backdrop-blur-sm">
        {camOn ? <Camera className="h-3 w-3 text-accent" /> : <CameraOff className="h-3 w-3 text-muted-foreground" />}
        {label}
      </div>
    </div>
  );
}
