"use client";

export default function TeamMembers() {
  const team = [
    { name: "Team Member 1", role: "Robotics Lead", img: "/team1.png" },
    { name: "Team Member 2", role: "IoT Specialist", img: "/team2.png" },
    { name: "Team Member 3", role: "Curriculum Designer", img: "/team3.png" },
    { name: "Team Member 4", role: "STEM Trainer", img: "/team4.png" },
    { name: "Team Member 5", role: "Lab Setup Expert", img: "/team5.png" },
    { name: "Team Member 6", role: "Developer", img: "/team6.png" },
  ];

  return (
    <section style={{ background: "#f4f4f4", backgroundImage: "none", padding: "80px 40px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

        {/* Label row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "11px", fontWeight: 600, color: "#9ca3af", letterSpacing: "2px", textTransform: "uppercase" as const }}>
              Our Vision, Mission &amp; Values
            </span>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f97316", display: "inline-block" }} />
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#0e8c8c", display: "inline-block" }} />
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#3b82f6", display: "inline-block" }} />
          </div>
          <span style={{ fontSize: "13px", color: "#9ca3af", fontStyle: "italic" }}>
            The Purpose That Drives Us Forward
          </span>
        </div>

        {/* Heading */}
        <h2 style={{ fontSize: "40px", fontWeight: 900, color: "#111", marginBottom: "40px" }}>
          Team members
        </h2>

        {/* Featured CEO card */}
        <div style={{
          display: "flex",
          flexDirection: "row",
          borderRadius: "16px",
          overflow: "hidden",
          marginBottom: "24px",
          border: "2px solid #f97316",
          height: "280px",
        }}>
          {/* Left: Photo */}
          <div style={{ width: "45%", position: "relative", background: "#e5e7eb" }}>
            <img
              src="/ceo.png"
              alt="CEO"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          {/* Right: Info */}
          <div style={{
            width: "55%",
            background: "#1F6FBF",
            padding: "32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}>
            <h3 style={{ fontSize: "18px", fontWeight: 900, color: "#ffffff", marginBottom: "4px" }}>
              Founder / CEO Name
            </h3>
            <p style={{ fontSize: "13px", fontWeight: 700, color: "#bfdbfe", marginBottom: "16px" }}>
              CEO &amp; Founder
            </p>
            <p style={{ fontSize: "13px", color: "#ffffff", lineHeight: 1.7, marginBottom: "12px" }}>
              A passionate educator and technologist on a mission to make world-class
              STEM education accessible to every student in India. Founded Bharat Smart
              STEM to bridge the gap between classroom theory and real-world skills.
            </p>
            <p style={{ fontSize: "13px", color: "#bfdbfe", lineHeight: 1.7 }}>
              With deep expertise in curriculum design, lab infrastructure, and teacher
              training, our founder has partnered with 50+ schools across India to
              deliver hands-on STEM experiences that truly transform students.
            </p>
          </div>
        </div>

        {/* Team grid 3x2 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
          {team.map((member, i) => (
            <div
              key={i}
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                border: "2px solid #f97316",
                background: "#ffffff",
              }}
            >
              {/* Photo */}
              <div style={{ height: "200px", overflow: "hidden" }}>
                <img
                  src={member.img}
                  alt={member.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              {/* Name & Role */}
              <div style={{ padding: "16px 20px", background: "#ffffff" }}>
                <p style={{ fontWeight: 900, fontSize: "15px", color: "#111", marginBottom: "4px" }}>
                  {member.name}
                </p>
                <p style={{ fontSize: "13px", color: "#6b7280" }}>
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}