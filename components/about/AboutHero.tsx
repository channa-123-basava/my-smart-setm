
"use client";

export default function AboutHero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #f5f0e8 0%, #e8ede8 50%, #d4e8d4 100%)",
        minHeight: "500px",
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,80,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,80,0,0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "64px 40px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "40px",
        }}
      >
        {/* Left: Text */}
        <div style={{ width: "55%" }}>
          <span
            style={{
              display: "inline-block",
              background: "#0E8C8C",
              color: "#fff",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "2px",
              padding: "6px 14px",
              borderRadius: "6px",
              marginBottom: "24px",
              textTransform: "uppercase",
            }}
          >
            About Us
          </span>

          <h1
            style={{
              fontSize: "52px",
              fontWeight: 900,
              lineHeight: 1.1,
              color: "#1A3C5E",
              marginBottom: "20px",
            }}
          >
            Building India&apos;s<br />
            Innovation Generation
          </h1>

          <p style={{ fontSize: "16px", color: "#6b7280", lineHeight: 1.7, maxWidth: "420px" }}>
            We design, install, and manage fully equipped STEM labs with
            robotics, electronics, coding, curriculum, and a trained teacher —
            everything included.
          </p>
        </div>

        {/* Right: Image */}
        <div style={{ width: "45%", display: "flex", justifyContent: "flex-end" }}>
          <img
            src="/about-hero.png"
            alt="STEM Lab"
            style={{
              width: "100%",
              maxWidth: "420px",
              height: "320px",
              borderRadius: "16px",
              objectFit: "cover",
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
            }}
          />
        </div>

      </div>
    </section>
  );
}