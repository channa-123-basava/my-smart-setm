"use client";

export default function WhyStem() {
  const reasons = [
    {
      num: "01",
      img: "url(/small1.jpg) lightgray 50% / cover no-repeat",
      title: "Future Careers Need Future Skills",
      desc: "The fastest-growing careers require skills in technology, problem-solving, and innovation — not just theory.",
    },
    {
      num: "02",
      img: "url(/small2.jpg) lightgray 50% / cover no-repeat",
      title: "Students Learn Best by Doing",
      desc: "Hands-on learning improves understanding, creativity, and confidence. When students build and experiment, learning becomes real.",
    },
    {
      num: "03",
      img: "url(/small3.png) lightgray 50% / cover no-repeat",
      title: "Innovation Mindset",
      desc: "Students who learn to question, experiment, fail, and iterate early become the entrepreneurs, scientists, and leaders of tomorrow — STEM builds them.",
    },
    {
      num: "04",
      img: "url(/small4.png) lightgray 50% / cover no-repeat",
      title: "Real-World Relevance",
      desc: "STEM connects classroom learning to real challenges — climate change, healthcare, infrastructure, and technology. Students see why what they learn actually matters.",
    },
    {
      num: "05",
      img: "url(/small5.png) lightgray 50% / cover no-repeat",
      title: "Digital Literacy",
      desc: "In a world run by technology, understanding coding, electronics, and computational thinking is as fundamental as reading and writing. STEM makes students future-literate.",
    },
    {
      num: "06",
      img: "url(/mission1.png) lightgray 50% / cover no-repeat",
      title: "Aligned with Modern Education",
      desc: "NEP 2020 mandates experiential, competency-based learning — STEM brings this directly to classrooms across India.",
    },
  ];

  return (
    <section style={{ background: "#f4f4f4", padding: "80px 40px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "11px", fontWeight: 600, color: "#9ca3af", letterSpacing: "2px", textTransform: "uppercase" as const }}>
              Why STEM Matters
            </span>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f97316", display: "inline-block" }} />
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#0e8c8c", display: "inline-block" }} />
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#3b82f6", display: "inline-block" }} />
          </div>
          <span style={{ fontSize: "13px", color: "#9ca3af", fontStyle: "italic" }}>
            Preparing students for the world of tomorrow.
          </span>
        </div>

        <h2 style={{ fontSize: "40px", fontWeight: 900, color: "#111", marginBottom: "60px" }}>
          Why STEM Education Matters
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px 80px" }}>
          {reasons.map((item) => (
            <div key={item.num} style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>

              <span
                style={{
                  fontSize: "64px",
                  fontWeight: 900,
                  lineHeight: 1,
                  minWidth: "80px",
                  flexShrink: 0,
                  background: item.img,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontFamily: "Georgia, serif",
                }}
              >
                {item.num}
              </span>

              <div style={{ paddingTop: "8px" }}>
                <h4 style={{ fontSize: "18px", fontWeight: 900, color: "#111", marginBottom: "10px", lineHeight: 1.3 }}>
                  {item.title}
                </h4>
                <p style={{ fontSize: "13px", color: "#6b7280", lineHeight: 1.8 }}>
                  {item.desc}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}