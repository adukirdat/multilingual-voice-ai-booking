import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface ParticipantTileProps {
  name: string;
  isAI?: boolean;
  status?: "idle" | "listening" | "processing" | "speaking";
  transcript?: string;
}

export function ParticipantTile({ name, isAI = false, status = "idle", transcript }: ParticipantTileProps) {
  const [waveformBars, setWaveformBars] = useState<number[]>([]);

  useEffect(() => {
    if (status === "speaking" || status === "listening") {
      const interval = setInterval(() => {
        setWaveformBars(Array.from({ length: 5 }, () => Math.random() * 100));
      }, 100);
      return () => clearInterval(interval);
    } else {
      setWaveformBars([]);
    }
  }, [status]);

  const getStatusColor = () => {
    switch (status) {
      case "listening":
        return "from-blue-500 to-cyan-500";
      case "processing":
        return "from-purple-500 to-pink-500";
      case "speaking":
        return "from-green-500 to-emerald-500";
      default:
        return "from-gray-600 to-gray-700";
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "listening":
        return "Listening...";
      case "processing":
        return "Processing...";
      case "speaking":
        return "Speaking...";
      default:
        return "Idle";
    }
  };

  return (
    <div className="flex flex-col h-full gap-4 p-6">
      {/* Video Tile */}
      <div className="relative flex-1 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl">
        {/* Glass effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm" />

        {/* Avatar/Orb */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className={`relative rounded-full bg-gradient-to-br ${getStatusColor()} shadow-2xl`}
            animate={{
              scale: status === "speaking" ? [1, 1.1, 1] : 1,
              boxShadow: status === "speaking"
                ? [
                    "0 0 20px rgba(59, 130, 246, 0.5)",
                    "0 0 60px rgba(59, 130, 246, 0.8)",
                    "0 0 20px rgba(59, 130, 246, 0.5)"
                  ]
                : "0 0 20px rgba(59, 130, 246, 0.3)"
            }}
            transition={{
              duration: 2,
              repeat: status === "speaking" ? Infinity : 0,
              ease: "easeInOut"
            }}
            style={{
              width: isAI ? "200px" : "180px",
              height: isAI ? "200px" : "180px"
            }}
          >
            {/* Inner glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent" />

            {/* Center icon/symbol */}
            <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold">
              {isAI ? "AI" : "U"}
            </div>

            {/* Pulse rings */}
            {status === "speaking" && (
              <>
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-white/30"
                  animate={{
                    scale: [1, 1.5],
                    opacity: [0.5, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-white/30"
                  animate={{
                    scale: [1, 1.5],
                    opacity: [0.5, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: 0.5
                  }}
                />
              </>
            )}
          </motion.div>
        </div>

        {/* Waveform visualization */}
        {(status === "listening" || status === "speaking") && (
          <div className="absolute bottom-8 left-0 right-0 flex items-end justify-center gap-1 px-8">
            {waveformBars.map((height, i) => (
              <motion.div
                key={i}
                className="w-2 bg-white/60 rounded-full"
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.1 }}
                style={{ minHeight: "4px", maxHeight: "80px" }}
              />
            ))}
          </div>
        )}

        {/* Name badge */}
        <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
          <span className="text-white font-medium">{name}</span>
        </div>

        {/* Status badge */}
        <div className="absolute top-4 right-4 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
          <div className="flex items-center gap-2">
            <motion.div
              className={`w-2 h-2 rounded-full bg-gradient-to-r ${getStatusColor()}`}
              animate={{
                opacity: status !== "idle" ? [1, 0.5, 1] : 1
              }}
              transition={{
                duration: 1.5,
                repeat: status !== "idle" ? Infinity : 0
              }}
            />
            <span className="text-white text-sm">{getStatusText()}</span>
          </div>
        </div>
      </div>

      {/* Transcript area */}
      {transcript && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-6 py-4 rounded-xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-md border border-white/5 shadow-xl"
        >
          <p className="text-white/90 text-sm leading-relaxed">{transcript}</p>
        </motion.div>
      )}
    </div>
  );
}
