import { useState, useEffect, useRef } from "react";

const PRAYER_DURATION = 5 * 60; // 5 minutes in seconds

const verses = [
  { text: "Be still, and know that I am God.", ref: "Psalm 46:10" },
  { text: "The Lord is near to all who call on him.", ref: "Psalm 145:18" },
  { text: "Come to me, all you who are weary and burdened, and I will give you rest.", ref: "Matthew 11:28" },
  { text: "Do not be anxious about anything, but in every situation, by prayer and petition, present your requests to God.", ref: "Philippians 4:6" },
  { text: "Rejoice always, pray continually, give thanks in all circumstances.", ref: "1 Thessalonians 5:16-18" },
];

const prompts = [
  ["Thank God for 3 things right now — be specific.", "Ask for wisdom for today.", "Bring one worry and leave it with Him."],
  ["Open with praise — just who He is, not what He did.", "Pray for someone you know who needs it.", "Ask for His will in one area of your life."],
  ["Start with repentance — anything weighing on you?", "Pray for your day ahead.", "End by listening. 30 seconds of silence."],
  ["Thank Him for bringing you through yesterday.", "Ask for strength in one specific area.", "Pray for your family by name."],
  ["Worship first — speak His names aloud.", "Intercede for a friend.", "Ask Him what He wants from you today."],
];

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function PrayerTimer() {
  const [phase, setPhase] = useState("ready"); // ready | active | done
  const [timeLeft, setTimeLeft] = useState(PRAYER_DURATION);
  const [verse] = useState(() => verses[Math.floor(Math.random() * verses.length)]);
  const [promptSet] = useState(() => prompts[Math.floor(Math.random() * prompts.length)]);
  const [activePrompt, setActivePrompt] = useState(0);
  const [particles, setParticles] = useState([]);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    const p = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.4 + 0.1,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 5,
    }));
    setParticles(p);
  }, []);

  useEffect(() => {
    if (phase === "active") {
      startTimeRef.current = Date.now();
      intervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
        const remaining = PRAYER_DURATION - elapsed;
        if (remaining <= 0) {
          clearInterval(intervalRef.current);
          setTimeLeft(0);
          setPhase("done");
        } else {
          setTimeLeft(remaining);
          const promptIndex = Math.floor((elapsed / PRAYER_DURATION) * 3);
          setActivePrompt(Math.min(promptIndex, 2));
        }
      }, 500);
    }
    return () => clearInterval(intervalRef.current);
  }, [phase]);

  const progress = (PRAYER_DURATION - timeLeft) / PRAYER_DURATION;
  const circumference = 2 * Math.PI * 110;
  const dashOffset = circumference * (1 - progress);

  const timeOfDay = () => {
    const h = new Date().getHours();
    if (h < 12) return "morning";
    if (h < 17) return "afternoon";
    return "evening";
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080c14",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "'Georgia', serif",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background particles */}
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: `${p.x}%`,
          top: `${p.y}%`,
          width: `${p.size}px`,
          height: `${p.size}px`,
          borderRadius: "50%",
          background: "#c9a84c",
          opacity: p.opacity,
          animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
          pointerEvents: "none",
        }} />
      ))}

      {/* Radial glow */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <style>{`
        @keyframes float {
          from { transform: translateY(0px) scale(1); }
          to { transform: translateY(-20px) scale(1.2); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes ringPulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.05); opacity: 0.6; }
        }
      `}</style>

      {/* READY PHASE */}
      {phase === "ready" && (
        <div style={{ textAlign: "center", animation: "fadeIn 0.8s ease forwards", maxWidth: "360px", zIndex: 1 }}>
          <div style={{
            fontSize: "11px",
            letterSpacing: "4px",
            color: "#c9a84c",
            textTransform: "uppercase",
            marginBottom: "28px",
            opacity: 0.8,
          }}>
            Good {timeOfDay()}
          </div>

          <div style={{
            fontSize: "34px",
            fontWeight: "400",
            color: "#f0ead6",
            lineHeight: "1.25",
            marginBottom: "12px",
          }}>
            Time to Pray
          </div>

          <div style={{
            width: "40px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
            margin: "0 auto 28px",
          }} />

          <div style={{
            fontSize: "14px",
            color: "#8a9bb8",
            fontStyle: "italic",
            lineHeight: "1.7",
            marginBottom: "8px",
          }}>
            "{verse.text}"
          </div>
          <div style={{ fontSize: "11px", color: "#c9a84c", letterSpacing: "1px", marginBottom: "44px" }}>
            — {verse.ref}
          </div>

          <div style={{ marginBottom: "32px" }}>
            <div style={{ fontSize: "12px", color: "#4a5568", letterSpacing: "2px", marginBottom: "16px", textTransform: "uppercase" }}>
              Today's focus
            </div>
            {promptSet.map((p, i) => (
              <div key={i} style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                marginBottom: "12px",
                textAlign: "left",
              }}>
                <div style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  border: "1px solid #c9a84c44",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "1px",
                }}>
                  <span style={{ fontSize: "9px", color: "#c9a84c" }}>{i + 1}</span>
                </div>
                <span style={{ fontSize: "13px", color: "#8a9bb8", lineHeight: "1.5" }}>{p}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setPhase("active")}
            style={{
              width: "100%",
              padding: "16px",
              background: "linear-gradient(135deg, #c9a84c, #e8c96a, #c9a84c)",
              backgroundSize: "200% auto",
              border: "none",
              borderRadius: "12px",
              color: "#080c14",
              fontSize: "14px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              fontFamily: "Georgia, serif",
              fontWeight: "600",
              cursor: "pointer",
              animation: "shimmer 3s linear infinite",
            }}
          >
            Begin Prayer
          </button>

          <div style={{ fontSize: "11px", color: "#2a3448", marginTop: "16px" }}>5 minutes · Find a quiet place</div>
        </div>
      )}

      {/* ACTIVE PHASE */}
      {phase === "active" && (
        <div style={{ textAlign: "center", animation: "fadeIn 0.6s ease forwards", maxWidth: "320px", zIndex: 1 }}>
          <div style={{
            fontSize: "10px",
            letterSpacing: "4px",
            color: "#c9a84c",
            textTransform: "uppercase",
            marginBottom: "32px",
            opacity: 0.7,
            animation: "pulse 3s ease infinite",
          }}>
            In Prayer
          </div>

          {/* Timer ring */}
          <div style={{ position: "relative", width: "260px", height: "260px", margin: "0 auto 36px" }}>
            {/* Outer glow ring */}
            <div style={{
              position: "absolute",
              inset: "-8px",
              borderRadius: "50%",
              border: "1px solid #c9a84c22",
              animation: "ringPulse 4s ease infinite",
            }} />
            <svg width="260" height="260" style={{ transform: "rotate(-90deg)", position: "absolute", top: 0, left: 0 }}>
              {/* Track */}
              <circle cx="130" cy="130" r="110" fill="none" stroke="#1a2235" strokeWidth="3" />
              {/* Progress */}
              <circle
                cx="130" cy="130" r="110"
                fill="none"
                stroke="url(#goldGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                style={{ transition: "stroke-dashoffset 0.5s ease" }}
              />
              <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#c9a84c" />
                  <stop offset="100%" stopColor="#f0d080" />
                </linearGradient>
              </defs>
            </svg>
            <div style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
            }}>
              <div style={{
                fontSize: "48px",
                color: "#f0ead6",
                fontWeight: "300",
                letterSpacing: "2px",
                lineHeight: "1",
              }}>
                {formatTime(timeLeft)}
              </div>
              <div style={{ fontSize: "10px", color: "#4a5568", letterSpacing: "2px", marginTop: "8px" }}>
                remaining
              </div>
            </div>
          </div>

          {/* Current prompt */}
          <div style={{
            background: "#0d1525",
            border: "1px solid #1e2d45",
            borderRadius: "12px",
            padding: "20px",
            marginBottom: "24px",
          }}>
            <div style={{ fontSize: "10px", color: "#c9a84c", letterSpacing: "2px", marginBottom: "10px", textTransform: "uppercase" }}>
              Right now
            </div>
            <div style={{ fontSize: "15px", color: "#c8d4e8", lineHeight: "1.6" }}>
              {promptSet[activePrompt]}
            </div>
          </div>

          {/* Prompt dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "28px" }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                width: i === activePrompt ? "20px" : "6px",
                height: "6px",
                borderRadius: "3px",
                background: i === activePrompt ? "#c9a84c" : "#1e2d45",
                transition: "all 0.3s ease",
              }} />
            ))}
          </div>

          <button
            onClick={() => { clearInterval(intervalRef.current); setPhase("done"); }}
            style={{
              background: "transparent",
              border: "1px solid #1e2d45",
              borderRadius: "8px",
              color: "#4a5568",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              padding: "10px 20px",
              cursor: "pointer",
              fontFamily: "Georgia, serif",
            }}
          >
            Done Early
          </button>
        </div>
      )}

      {/* DONE PHASE */}
      {phase === "done" && (
        <div style={{ textAlign: "center", animation: "fadeIn 0.8s ease forwards", maxWidth: "320px", zIndex: 1 }}>
          <div style={{
            fontSize: "48px",
            marginBottom: "16px",
          }}>✦</div>

          <div style={{
            fontSize: "11px",
            letterSpacing: "4px",
            color: "#c9a84c",
            textTransform: "uppercase",
            marginBottom: "16px",
          }}>
            Amen
          </div>

          <div style={{
            fontSize: "22px",
            color: "#f0ead6",
            marginBottom: "12px",
            fontWeight: "400",
          }}>
            Well done.
          </div>

          <div style={{
            width: "40px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
            margin: "0 auto 20px",
          }} />

          <div style={{
            fontSize: "13px",
            color: "#8a9bb8",
            lineHeight: "1.7",
            marginBottom: "36px",
            fontStyle: "italic",
          }}>
            He sees every effort you make to draw near to Him.
            Even the small ones count.
          </div>

          <button
            onClick={() => { setTimeLeft(PRAYER_DURATION); setPhase("ready"); }}
            style={{
              width: "100%",
              padding: "14px",
              background: "transparent",
              border: "1px solid #c9a84c44",
              borderRadius: "12px",
              color: "#c9a84c",
              fontSize: "12px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              fontFamily: "Georgia, serif",
              cursor: "pointer",
            }}
          >
            Pray Again
          </button>
        </div>
      )}
    </div>
  );
}
