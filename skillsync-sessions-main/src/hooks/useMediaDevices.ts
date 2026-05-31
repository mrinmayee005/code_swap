import { useState, useRef, useCallback } from "react";
import { toast } from "sonner";

export function useMediaDevices() {
  const [micOn, setMicOn] = useState(false);
  const [camOn, setCamOn] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const localStream = useRef<MediaStream | null>(null);
  const screenStream = useRef<MediaStream | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const stopVoiceDetection = useCallback(() => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    setIsSpeaking(false);
  }, []);

  const startVoiceDetection = useCallback((stream: MediaStream) => {
    try {
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      analyserRef.current = analyser;

      const data = new Uint8Array(analyser.frequencyBinCount);
      const detect = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        setIsSpeaking(avg > 20);
        animFrameRef.current = requestAnimationFrame(detect);
      };
      detect();
    } catch {
      // AudioContext not supported
    }
  }, []);

  const toggleMic = useCallback(async () => {
    if (micOn) {
      localStream.current?.getAudioTracks().forEach((t) => t.stop());
      stopVoiceDetection();
      setMicOn(false);
      toast.info("Microphone off");
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!localStream.current) localStream.current = stream;
        else stream.getAudioTracks().forEach((t) => localStream.current!.addTrack(t));
        startVoiceDetection(stream);
        setMicOn(true);
        toast.success("Microphone on");
      } catch {
        toast.error("Microphone permission denied");
      }
    }
  }, [micOn, startVoiceDetection, stopVoiceDetection]);

  const toggleCam = useCallback(async () => {
    if (camOn) {
      localStream.current?.getVideoTracks().forEach((t) => t.stop());
      if (localVideoRef.current) localVideoRef.current.srcObject = null;
      setCamOn(false);
      toast.info("Camera off");
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (!localStream.current) localStream.current = stream;
        else stream.getVideoTracks().forEach((t) => localStream.current!.addTrack(t));
        if (localVideoRef.current) localVideoRef.current.srcObject = stream;
        setCamOn(true);
        toast.success("Camera on");
      } catch {
        toast.error("Camera permission denied");
      }
    }
  }, [camOn]);

  const toggleScreen = useCallback(async () => {
    if (screenSharing) {
      screenStream.current?.getTracks().forEach((t) => t.stop());
      setScreenSharing(false);
      toast.info("Screen sharing stopped");
    } else {
      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        screenStream.current = stream;
        stream.getVideoTracks()[0].onended = () => {
          setScreenSharing(false);
          toast.info("Screen sharing stopped");
        };
        setScreenSharing(true);
        toast.success("Screen sharing started");
      } catch {
        toast.error("Screen sharing cancelled");
      }
    }
  }, [screenSharing]);

  const cleanup = useCallback(() => {
    localStream.current?.getTracks().forEach((t) => t.stop());
    screenStream.current?.getTracks().forEach((t) => t.stop());
    stopVoiceDetection();
    setMicOn(false);
    setCamOn(false);
    setScreenSharing(false);
  }, [stopVoiceDetection]);

  return {
    micOn, camOn, screenSharing, isSpeaking,
    localVideoRef,
    toggleMic, toggleCam, toggleScreen, cleanup,
  };
}
