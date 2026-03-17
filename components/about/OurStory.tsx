"use client";

export default function OurStory() {
  return (
    <section
      style={{
        background: "#ffffff",
        backgroundImage: "none",
        position: "relative",
        padding: "80px 40px",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

        {/* Label with 3 dots */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
          <span style={{ fontSize: "11px", fontWeight: 600, color: "#9ca3af", letterSpacing: "2px", textTransform: "uppercase" as const }}>
            Our Story
          </span>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f97316", display: "inline-block" }} />
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#0e8c8c", display: "inline-block" }} />
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#3b82f6", display: "inline-block" }} />
        </div>

        {/* Big Headline */}
        <h2 style={{ fontSize: "40px", fontWeight: 900, color: "#111111", lineHeight: 1.2, marginBottom: "40px", maxWidth: "800px" }}>
          We Started with a Simple Question: Why Can&apos;t Every Indian Student Access Great STEM Education?
        </h2>

        {/* 2 col layout */}
        <div style={{ display: "flex", flexDirection: "row", gap: "60px", alignItems: "flex-start" }}>

          {/* Left: Text */}
          <div style={{ width: "50%" }}>
            <p style={{ fontSize: "14px", color: "#111111", lineHeight: 1.8, marginBottom: "20px" }}>
              Bharat Smart STEM was founded by passionate educators and
              technologists who saw a growing gap between classroom learning
              and real-world skills. While students study science and
              technology in theory, many never get the opportunity to build,
              experiment, or innovate — the very skills needed in today&apos;s
              fast-changing, technology-driven world.
            </p>
            <p style={{ fontSize: "14px", color: "#111111", lineHeight: 1.8 }}>
              We started with a simple belief — students learn best by doing.
              Through robotics, AI, coding, electronics, and fully equipped
              STEM labs, we bring experiential learning to schools across
              India, helping students develop creativity, problem-solving, and
              confidence to succeed in future careers and life.
            </p>
          </div>

          {/* Right: Overlapping images */}
          <div style={{ width: "50%", position: "relative", height: "300px" }}>

            {/* Back large image */}
            <img
              src="/story1.jpg"
              alt="Student learning"
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "270px",
                height: "270px",
                borderRadius: "16px",
                objectFit: "cover",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                zIndex: 1,
              }}
            />

            {/* Front overlapping image */}
            <img
              src="/story2.png"
              alt="Robot"
              style={{
                position: "absolute",
                bottom: "10px",
                right: "160px",
                width: "150px",
                height: "150px",
                borderRadius: "16px",
                objectFit: "cover",
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                border: "4px solid white",
                zIndex: 2,
              }}
            />

          </div>
        </div>

        {/* Pull Quote */}
        <div style={{ marginTop: "60px", textAlign: "center" as const, maxWidth: "700px", margin: "60px auto 0" }}>
          <div style={{ fontSize: "40px", fontWeight: 900, color: "#f97316", lineHeight: 1, marginBottom: "12px" }}>
            ❝❝
          </div>
          <p style={{ fontSize: "22px", fontWeight: 800, color: "#111111", lineHeight: 1.4 }}>
            When a child builds something with their own hands and sees it
            work, confidence, curiosity, and creativity come alive.
          </p>
        </div>

      </div>
    </section>
  );
}