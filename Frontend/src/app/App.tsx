import { useState, useRef } from "react";
import { ParticipantTile } from "./components/ParticipantTile";
import { ControlBar } from "./components/ControlBar";

export default function App() {
  const [isMuted, setIsMuted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [aiStatus, setAiStatus] = useState<"idle" | "listening" | "processing" | "speaking">("idle");
  const [userStatus, setUserStatus] = useState<"idle" | "listening" | "processing" | "speaking">("idle");
  const [aiTranscript, setAiTranscript] = useState("Hello! I'm your AI assistant. How can I help you today?");
  const [userTranscript, setUserTranscript] = useState("");

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioBlobRef = useRef<Blob | null>(null);

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleToggleRecording = async () => {
    if (!isRecording) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;

        const audioChunks: Blob[] = [];

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunks.push(event.data);
          }
        };

        mediaRecorder.onstop = async () => {
          const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
          audioBlobRef.current = audioBlob;
          console.log("Audio blob recorded:", audioBlob);

          // Stop mic
          stream.getTracks().forEach((track) => track.stop());

          setUserStatus("processing");
          setAiStatus("processing");

          try {
            const formData = new FormData();
            formData.append("file", audioBlob);

            console.log("Sending request to backend...");

            const response = await fetch("http://127.0.0.1:8000/api/v1/transcribe", {
              method: "POST",
              body: formData,
            });

            if (!response.ok) {
              throw new Error("Server error");
            }

            const data = await response.json();
            console.log("Backend response:", data);
            // 🔊 Play AI audio response
if (data.audio_url) {
  const audio = new Audio("http://127.0.0.1:8000" + data.audio_url);
  audio.play();

  setAiStatus("speaking");

  audio.onended = () => {
    setAiStatus("idle");
  };
}

            setUserTranscript(data.text || "");
            setAiTranscript(data.result?.message || "No response from AI");

            setUserStatus("idle");
            setAiStatus("idle");

          } catch (error) {
            console.error("Error sending audio to backend:", error);
            setUserTranscript("Error: Failed to transcribe audio");
            setAiTranscript("Sorry, I encountered an error processing your request.");
            setUserStatus("idle");
            setAiStatus("idle");
          }
        };

        mediaRecorder.start();
        setIsRecording(true);
        setUserStatus("listening");
        setAiStatus("idle");

      } catch (error) {
        console.error("Error accessing microphone:", error);
        alert("Unable to access microphone. Please check permissions.");
      }
    } else {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
        setIsRecording(false);
      }
    }
  };

  const handleSend = () => {
    // Optional: can remove if not needed
  };

  const handleEndSession = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }

    setAiStatus("idle");
    setUserStatus("idle");
    setIsRecording(false);
    setAiTranscript("Session ended. Thank you for using the AI assistant!");
    setUserTranscript("");
    audioBlobRef.current = null;
    mediaRecorderRef.current = null;
  };

  return (
    <div className="size-full bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 overflow-hidden">
      <div className="h-full pb-40 grid grid-cols-2 gap-0">
        <div className="relative h-full border-r border-white/5">
          <ParticipantTile
            name="AI Assistant"
            isAI={true}
            status={aiStatus}
            transcript={aiTranscript}
          />
        </div>

        <div className="relative h-full">
          <ParticipantTile
            name="You"
            isAI={false}
            status={userStatus}
            transcript={userTranscript}
          />
        </div>
      </div>

      <ControlBar
        isMuted={isMuted}
        isRecording={isRecording}
        onToggleMute={handleToggleMute}
        onToggleRecording={handleToggleRecording}
        onSend={handleSend}
        onEndSession={handleEndSession}
      />
    </div>
  );
}