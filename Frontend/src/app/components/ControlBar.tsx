import { Mic, MicOff, Circle, Send, PhoneOff } from "lucide-react";
import { motion } from "motion/react";

interface ControlBarProps {
  isMuted: boolean;
  isRecording: boolean;
  onToggleMute: () => void;
  onToggleRecording: () => void;
  onSend: () => void;
  onEndSession: () => void;
}

export function ControlBar({
  isMuted,
  isRecording,
  onToggleMute,
  onToggleRecording,
  onSend,
  onEndSession
}: ControlBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Glassmorphic control bar */}
        <div className="px-8 py-6 rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="flex items-center justify-center gap-4">
            {/* Mute/Unmute button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onToggleMute}
              className={`p-4 rounded-full transition-all duration-300 ${
                isMuted
                  ? "bg-red-500/20 text-red-400 border-2 border-red-500/50"
                  : "bg-gray-700/50 text-white border-2 border-gray-600/50 hover:bg-gray-600/50"
              }`}
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </motion.button>

            {/* Record/Speak button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onToggleRecording}
              className={`relative p-6 rounded-full transition-all duration-300 ${
                isRecording
                  ? "bg-gradient-to-br from-red-500 to-pink-600 text-white shadow-lg shadow-red-500/50"
                  : "bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/50"
              }`}
              title={isRecording ? "Stop Recording" : "Start Recording"}
            >
              {isRecording && (
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-red-400"
                  animate={{
                    scale: [1, 1.3],
                    opacity: [0.8, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                />
              )}
              <Circle className="w-8 h-8" fill="currentColor" />
            </motion.button>

            {/* Send/Confirm button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSend}
              className="p-4 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 text-white border-2 border-green-400/50 hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300"
              title="Send"
            >
              <Send className="w-6 h-6" />
            </motion.button>

            {/* End session button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onEndSession}
              className="p-4 rounded-full bg-red-500/20 text-red-400 border-2 border-red-500/50 hover:bg-red-500/30 transition-all duration-300"
              title="End Session"
            >
              <PhoneOff className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
