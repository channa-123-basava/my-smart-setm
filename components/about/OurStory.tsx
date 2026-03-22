"use client";

export default function OurStory() {
  return (
    <section
      style={{
        background: "#ffffff",
        position: "relative",
        padding: "100px 60px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Label with dots */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <span
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#9ca3af",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Our Story
          </span>

          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#f97316",
            }}
          />
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#169A4C",
            }}
          />
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#3b82f6",
            }}
          />
        </div>

        {/* Heading */}
        <h2
          style={{
            fontSize: "48px",
            fontWeight: 600,
            color: "#111111",
            lineHeight: "48px",
            marginBottom: "50px",
            maxWidth: "100%",
          }}
        >
          We Started with a Simple Question: Why Can&apos;t Every Indian Student
          Access Great STEM Education?
        </h2>

        {/* Layout */}
        <div
          style={{
            display: "flex",
            gap: "80px",
            alignItems: "flex-start",
          }}
        >
          {/* Left Text */}
          <div style={{ flex: 1 }}>
            <p
              style={{
                fontSize: "15px",
                color: "#000000",
                lineHeight: 1.8,
                marginBottom: "22px",
                maxWidth: "520px",
              }}
            >
              Bharat Smart STEM was founded by passionate 
              educators and technologists who saw a growing gap 
              between classroom learning and real-world skills. While 
              students study science and technology in theory, many 
              never get the opportunity to build, experiment, or
              innovate — the very skills needed in today&apos;s fast-
              changing,technology-driven world.
            </p>

            <p
              style={{
                fontSize: "15px",
                color: "#000000",
                lineHeight: 1.8,
                maxWidth: "520px",
              }}
            >
              We started with a simple belief — students learn best by doing.
              Through robotics, AI, coding, electronics, and fully equipped
              STEM labs, we bring experiential learning to schools across India,
              helping students develop creativity, problem-solving, and
              confidence to succeed in future careers and life.
            </p>
          </div>

          {/* Right Images */}
          <div style={{ flex: 1, position: "relative", height: "320px" }}>
            <img
              src="/story1.jpg"
              alt="Student learning"
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "300px",
                height: "300px",
                borderRadius: "20px",
                objectFit: "cover",
                boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              }}
            />

            <img
              src="/story2.png"
              alt="Robot"
              style={{
                position: "absolute",
                bottom: "20px",
                right: "200px",
                width: "160px",
                height: "160px",
                borderRadius: "16px",
                objectFit: "cover",
                boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
                border: "6px solid white",
              }}
            />
          </div>
        </div>

        {/* Quote */}
        <div
          style={{
            marginTop: "100px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "40px",
              color: "#f97316",
              marginBottom: "10px",
            }}
          >
            ❝
          </div>

          <p
            style={{
              fontSize: "28px",
              fontWeight: 700,
              lineHeight: "1.5",
              maxWidth: "950px",
              margin: "0 auto",
              background:
                "linear-gradient(to bottom, #111111 0%, #6b7280 50%, #a1a1aa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            When a child builds something with their own hands and sees it work,
            <br />
            confidence, curiosity, and creativity come
            <br />
            alive.
          </p>
        </div>
      </div>
    </section>
  );
}