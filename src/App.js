import React from "react"
import { useState, useEffect } from "react";

const questions = [
  {
    id: 1,
    category: "Creative",
    icon: "✦",
    question: "Where are you creatively right now?",
    options: [
      { label: "Blocked — I have ideas but can't execute", value: "blocked" },
      { label: "Scattered — I start but never finish", value: "scattered" },
      { label: "Stagnant — I haven't created in a while", value: "stagnant" },
      { label: "Active — but I'm not growing", value: "active" },
    ],
  },
  {
    id: 2,
    category: "Financial",
    icon: "◈",
    question: "How is your music generating income right now?",
    options: [
      { label: "It's not — I haven't monetized yet", value: "none" },
      { label: "Occasionally — shows or beat sales here and there", value: "occasional" },
      { label: "Some streams — but not consistent", value: "streams" },
      { label: "Multiple income sources but unstable", value: "multiple" },
    ],
  },
  {
    id: 3,
    category: "Ownership",
    icon: "⬡",
    question: "Do you own your masters and publishing?",
    options: [
      { label: "I don't know what that means fully", value: "unaware" },
      { label: "I know I should but haven't set it up", value: "aware" },
      { label: "Partially — some works are registered", value: "partial" },
      { label: "Yes — I'm registered with a PRO and own my masters", value: "full" },
    ],
  },
  {
    id: 4,
    category: "Strategy",
    icon: "◉",
    question: "What's your biggest strategic challenge?",
    options: [
      { label: "I don't have a clear direction or plan", value: "no_plan" },
      { label: "I have a plan but no consistency", value: "inconsistent" },
      { label: "I'm consistent but not reaching the right people", value: "reach" },
      { label: "I'm growing but don't know how to scale", value: "scale" },
    ],
  },
  {
    id: 5,
    category: "AI & Future",
    icon: "◎",
    question: "How are you thinking about AI in your music career?",
    options: [
      { label: "It scares me — I don't know where I fit", value: "scared" },
      { label: "I'm curious but haven't explored it", value: "curious" },
      { label: "I'm experimenting but haven't monetized it", value: "experimenting" },
      { label: "I'm actively using AI as a tool in my workflow", value: "using" },
    ],
  },
];

const results = {
  primary: {
    blocked: {
      label: "The Blocked Visionary",
      description: "You have a clear vision but something internal is stopping the flow. This isn't a skill problem — it's a clarity and system problem. You need a framework, not more inspiration.",
    },
    scattered: {
      label: "The Scattered Creator",
      description: "Your ideas outrun your execution. You're gifted but spread thin. What you need is ruthless prioritization and a single focus for the next 90 days.",
    },
    stagnant: {
      label: "The Dormant Force",
      description: "You've created before and you'll create again — but something shut you down. This is about reigniting the identity, not just the output.",
    },
    active: {
      label: "The Hungry Artist",
      description: "You're in motion but not leveling up. You've outgrown your current environment or strategy. Time to play a bigger game.",
    },
  },
};

const getRoadmap = (answers) => {
  const roadmap = [];

  if (answers[1] === "blocked" || answers[1] === "scattered") {
    roadmap.push({ step: "01", title: "Creative Unblocking Session", desc: "1:1 deep dive into what's stopping the flow. We identify the root, not the symptom." });
  }
  if (answers[2] === "none" || answers[2] === "occasional") {
    roadmap.push({ step: "02", title: "Monetization Blueprint", desc: "Map your first or next income stream — sync licensing, ghost production, or consulting." });
  }
  if (answers[3] === "unaware" || answers[3] === "aware") {
    roadmap.push({ step: "03", title: "Ownership Foundation", desc: "PRO registration, master ownership, and publishing setup. You can't build on land you don't own." });
  }
  if (answers[4] === "no_plan" || answers[4] === "inconsistent") {
    roadmap.push({ step: "04", title: "90-Day Strategy Build", desc: "One goal, one platform, one week at a time. Clarity over complexity." });
  }
  if (answers[5] === "scared" || answers[5] === "curious") {
    roadmap.push({ step: "05", title: "AI Era Positioning", desc: "Learn how to use AI as infrastructure, not competition. Own the back-end." });
  }

  if (roadmap.length === 0) {
    roadmap.push({ step: "01", title: "Scale & Systems Session", desc: "You've built the foundation. Now we architect the next level — catalog, consulting, and creator economy." });
  }

  return roadmap;
};

export default function CreativeArchitectQuiz() {
  const [screen, setScreen] = useState("intro"); // intro | quiz | results
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (screen === "results") {
      setTimeout(() => setRevealed(true), 300);
    }
  }, [screen]);

  const handleSelect = (value) => {
    setSelected(value);
  };

  const handleNext = () => {
    if (!selected) return;
    const newAnswers = { ...answers, [questions[current].id]: selected };
    setAnswers(newAnswers);
    setAnimating(true);
    setTimeout(() => {
      if (current < questions.length - 1) {
        setCurrent(current + 1);
        setSelected(null);
        setAnimating(false);
      } else {
        setScreen("results");
        setAnimating(false);
      }
    }, 400);
  };

  const archetype = results.primary[answers[1]] || results.primary["active"];
  const roadmap = getRoadmap(answers);
  const progress = ((current) / questions.length) * 100;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080808",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#e8d5a3",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Ambient grain overlay */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
        opacity: 0.6,
      }} />

      {/* Gold top line */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, #c9a84c, transparent)", zIndex: 10 }} />

      {/* INTRO SCREEN */}
      {screen === "intro" && (
        <div style={{
          minHeight: "100vh", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", padding: "40px 24px",
          textAlign: "center", position: "relative", zIndex: 1,
          animation: "fadeUp 0.8s ease forwards",
        }}>
          <style>{`
            @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            @keyframes slideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
            @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
          `}</style>

          <div style={{ marginBottom: "32px", animation: "pulse 4s ease-in-out infinite" }}>
            <div style={{ fontSize: "11px", letterSpacing: "6px", color: "#c9a84c", textTransform: "uppercase", marginBottom: "16px" }}>
              Jahvon Capel · The Creative Architect
            </div>
            <div style={{ width: "1px", height: "60px", background: "linear-gradient(#c9a84c, transparent)", margin: "0 auto" }} />
          </div>

          <h1 style={{
            fontSize: "clamp(36px, 6vw, 72px)", fontWeight: "normal",
            letterSpacing: "-1px", lineHeight: 1.05, marginBottom: "24px",
            color: "#f5e6c8",
          }}>
            Where Are You<br />
            <span style={{ color: "#c9a84c", fontStyle: "italic" }}>Really</span> Right Now?
          </h1>

          <p style={{
            fontSize: "16px", lineHeight: 1.8, color: "#8a7a5a",
            maxWidth: "480px", marginBottom: "56px", fontStyle: "italic",
          }}>
            A 5-question diagnostic for artists who are ready to stop guessing and start building with intention.
          </p>

          <button
            onClick={() => setScreen("quiz")}
            style={{
              background: "transparent", border: "1px solid #c9a84c",
              color: "#c9a84c", padding: "16px 48px", fontSize: "12px",
              letterSpacing: "4px", textTransform: "uppercase", cursor: "pointer",
              fontFamily: "inherit", transition: "all 0.3s ease",
              position: "relative", overflow: "hidden",
            }}
            onMouseEnter={e => { e.target.style.background = "#c9a84c"; e.target.style.color = "#080808"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#c9a84c"; }}
          >
            Begin the Diagnostic
          </button>

          <div style={{ marginTop: "48px", fontSize: "11px", letterSpacing: "3px", color: "#3a3228", textTransform: "uppercase" }}>
            Free · 3 Minutes · No Email Required
          </div>
        </div>
      )}

      {/* QUIZ SCREEN */}
      {screen === "quiz" && (
        <div style={{
          minHeight: "100vh", display: "flex", flexDirection: "column",
          padding: "40px 24px", maxWidth: "680px", margin: "0 auto",
          position: "relative", zIndex: 1,
          opacity: animating ? 0 : 1, transform: animating ? "translateY(12px)" : "translateY(0)",
          transition: "all 0.4s ease",
        }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "64px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#c9a84c", textTransform: "uppercase" }}>
              The Creative Architect
            </div>
            <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#3a3228" }}>
              {current + 1} / {questions.length}
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ height: "1px", background: "#1a1a1a", marginBottom: "64px", position: "relative" }}>
            <div style={{
              position: "absolute", top: 0, left: 0, height: "100%",
              background: "#c9a84c", width: `${progress}%`,
              transition: "width 0.5s ease",
            }} />
          </div>

          {/* Category */}
          <div style={{ marginBottom: "20px", display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ color: "#c9a84c", fontSize: "20px" }}>{questions[current].icon}</span>
            <span style={{ fontSize: "10px", letterSpacing: "5px", color: "#5a4a2a", textTransform: "uppercase" }}>
              {questions[current].category}
            </span>
          </div>

          {/* Question */}
          <h2 style={{
            fontSize: "clamp(22px, 4vw, 36px)", fontWeight: "normal",
            lineHeight: 1.2, marginBottom: "48px", color: "#f5e6c8",
            letterSpacing: "-0.5px",
          }}>
            {questions[current].question}
          </h2>

          {/* Options */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
            {questions[current].options.map((opt, i) => (
              <button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                style={{
                  background: selected === opt.value ? "rgba(201,168,76,0.08)" : "transparent",
                  border: selected === opt.value ? "1px solid #c9a84c" : "1px solid #1e1e1e",
                  color: selected === opt.value ? "#f5e6c8" : "#5a4a2a",
                  padding: "20px 24px", textAlign: "left", cursor: "pointer",
                  fontFamily: "inherit", fontSize: "15px", lineHeight: 1.4,
                  transition: "all 0.25s ease",
                  display: "flex", alignItems: "center", gap: "16px",
                  animation: `slideUp 0.4s ease ${i * 0.08}s both`,
                }}
                onMouseEnter={e => { if (selected !== opt.value) { e.currentTarget.style.borderColor = "#3a3228"; e.currentTarget.style.color = "#8a7a5a"; }}}
                onMouseLeave={e => { if (selected !== opt.value) { e.currentTarget.style.borderColor = "#1e1e1e"; e.currentTarget.style.color = "#5a4a2a"; }}}
              >
                <span style={{
                  width: "24px", height: "24px", borderRadius: "50%",
                  border: selected === opt.value ? "1px solid #c9a84c" : "1px solid #2a2a2a",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, transition: "all 0.25s ease",
                  background: selected === opt.value ? "#c9a84c" : "transparent",
                }}>
                  {selected === opt.value && (
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#080808" }} />
                  )}
                </span>
                {opt.label}
              </button>
            ))}
          </div>

          {/* Next button */}
          <div style={{ marginTop: "48px" }}>
            <button
              onClick={handleNext}
              disabled={!selected}
              style={{
                background: selected ? "#c9a84c" : "transparent",
                border: "1px solid",
                borderColor: selected ? "#c9a84c" : "#1e1e1e",
                color: selected ? "#080808" : "#2a2a2a",
                padding: "16px 40px", fontSize: "11px",
                letterSpacing: "4px", textTransform: "uppercase",
                cursor: selected ? "pointer" : "not-allowed",
                fontFamily: "inherit", transition: "all 0.3s ease",
                fontWeight: selected ? "bold" : "normal",
              }}
            >
              {current < questions.length - 1 ? "Continue" : "See My Roadmap"}
            </button>
          </div>
        </div>
      )}

      {/* RESULTS SCREEN */}
      {screen === "results" && (
        <div style={{
          minHeight: "100vh", padding: "60px 24px",
          maxWidth: "720px", margin: "0 auto",
          position: "relative", zIndex: 1,
          opacity: revealed ? 1 : 0, transition: "opacity 0.6s ease",
        }}>
          {/* Header */}
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#c9a84c", textTransform: "uppercase", marginBottom: "64px" }}>
            The Creative Architect · Your Diagnosis
          </div>

          {/* Divider */}
          <div style={{ width: "40px", height: "1px", background: "#c9a84c", marginBottom: "40px" }} />

          {/* Archetype */}
          <div style={{ marginBottom: "64px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#3a3228", textTransform: "uppercase", marginBottom: "16px" }}>
              Your Archetype
            </div>
            <h1 style={{
              fontSize: "clamp(32px, 5vw, 56px)", fontWeight: "normal",
              color: "#f5e6c8", letterSpacing: "-1px", marginBottom: "24px",
              fontStyle: "italic",
            }}>
              {archetype.label}
            </h1>
            <p style={{
              fontSize: "17px", lineHeight: 1.8, color: "#8a7a5a",
              maxWidth: "560px",
            }}>
              {archetype.description}
            </p>
          </div>

          {/* Roadmap */}
          <div style={{ marginBottom: "72px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#3a3228", textTransform: "uppercase", marginBottom: "32px" }}>
              Your Personalized Roadmap
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {roadmap.map((item, i) => (
                <div key={i} style={{
                  display: "flex", gap: "24px",
                  padding: "28px 0",
                  borderBottom: i < roadmap.length - 1 ? "1px solid #111" : "none",
                  animation: `slideUp 0.5s ease ${i * 0.12}s both`,
                }}>
                  <div style={{
                    fontSize: "11px", letterSpacing: "2px", color: "#c9a84c",
                    fontFamily: "monospace", minWidth: "28px", paddingTop: "3px",
                  }}>
                    {item.step}
                  </div>
                  <div>
                    <div style={{ fontSize: "16px", color: "#f5e6c8", marginBottom: "8px", letterSpacing: "-0.3px" }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: "14px", color: "#5a4a2a", lineHeight: 1.6 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={{
            border: "1px solid #1e1e1e", padding: "48px 40px",
            background: "linear-gradient(135deg, rgba(201,168,76,0.03), transparent)",
            animation: "fadeIn 0.8s ease 0.6s both",
          }}>
            <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#c9a84c", textTransform: "uppercase", marginBottom: "20px" }}>
              Next Step
            </div>
            <h3 style={{ fontSize: "24px", fontWeight: "normal", color: "#f5e6c8", marginBottom: "16px", fontStyle: "italic" }}>
              Book a 1:1 Creative Architect Session
            </h3>
            <p style={{ fontSize: "14px", color: "#5a4a2a", lineHeight: 1.7, marginBottom: "36px", maxWidth: "460px" }}>
              In one session we go deeper than this diagnostic. We identify your exact blocks, map your income path, and build the system you've been missing.
            </p>
            <button
              onClick={() => window.open("https://calendly.com/jreamverse", "_blank")}
              style={{
                background: "#c9a84c", border: "none", color: "#080808",
                padding: "18px 48px", fontSize: "11px", letterSpacing: "4px",
                textTransform: "uppercase", cursor: "pointer",
                fontFamily: "inherit", fontWeight: "bold",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={e => { e.target.style.background = "#e8c870"; }}
              onMouseLeave={e => { e.target.style.background = "#c9a84c"; }}
            >
              Book Your Session
            </button>

            <div style={{ marginTop: "24px", fontSize: "11px", color: "#2a2a2a", letterSpacing: "2px" }}>
              @thejreamverse · jahvoncapel
            </div>
          </div>

          {/* Retake */}
          <div style={{ marginTop: "40px", textAlign: "center" }}>
            <button
              onClick={() => { setScreen("intro"); setCurrent(0); setAnswers({}); setSelected(null); setRevealed(false); }}
              style={{
                background: "transparent", border: "none", color: "#3a3228",
                fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase",
                cursor: "pointer", fontFamily: "inherit",
              }}
            >
              Retake Diagnostic
            </button>
          </div>
        </div>
      )}
    </div>
  );
}