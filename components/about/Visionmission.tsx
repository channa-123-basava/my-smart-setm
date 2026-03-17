"use client";

export default function VisionMission() {
  return (
    <section className="py-20 px-10" style={{ background: "#f8f8f8", backgroundImage: "none" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

        {/* Label row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span className="text-xs font-semibold text-gray-400 tracking-widest">
              Our Vision, Mission &amp; Values
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-orange-400 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
          </div>
          <span className="text-sm text-gray-400 italic">The Purpose That Drives Us Forward</span>
        </div>

        <h2 className="text-4xl font-black text-black mb-14">
          Vision, Mission &amp; Core Values
        </h2>

        {/* ── OUR VISION ── */}
        <div style={{ display: "flex", flexDirection: "row", gap: "40px", marginBottom: "60px", alignItems: "flex-start" }}>
          <div style={{ width: "50%" }}>
            <h3 className="text-2xl font-black text-black mb-4">Our Vision</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              To become India&apos;s most trusted partner in STEM education,
              empowering every student with the skills, confidence, and
              innovative mindset needed to lead in a technology-driven world.
            </p>
          </div>
          <div style={{ width: "50%", position: "relative", height: "220px" }}>
            <img src="/vision1.png" alt="Vision" style={{ position: "absolute", top: 0, right: 0, width: "260px", height: "200px", borderRadius: "16px", objectFit: "cover", boxShadow: "0 4px 16px rgba(0,0,0,0.12)", zIndex: 1 }} />
            <img src="/vision2.png" alt="Vision 2" style={{ position: "absolute", bottom: 0, right: "160px", width: "120px", height: "120px", borderRadius: "16px", objectFit: "cover", border: "4px solid white", boxShadow: "0 4px 16px rgba(0,0,0,0.12)", zIndex: 2 }} />
          </div>
        </div>

        {/* ── OUR MISSION ── */}
        <div style={{ display: "flex", flexDirection: "row", gap: "40px", marginBottom: "80px", alignItems: "flex-start" }}>
          <div style={{ width: "50%", position: "relative", height: "260px" }}>
            <img src="/mission1.png" alt="Mission" style={{ position: "absolute", top: 0, left: 0, width: "260px", height: "210px", borderRadius: "16px", objectFit: "cover", boxShadow: "0 4px 16px rgba(0,0,0,0.12)", zIndex: 1 }} />
            <img src="/mission2.png" alt="Mission 2" style={{ position: "absolute", bottom: 0, left: "150px", width: "140px", height: "140px", borderRadius: "16px", objectFit: "cover", border: "4px solid white", boxShadow: "0 4px 16px rgba(0,0,0,0.12)", zIndex: 2 }} />
          </div>
          <div style={{ width: "50%" }}>
            <h3 className="text-2xl font-black text-black mb-4">Our Mission</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              To make high-quality, hands-on STEM education accessible and
              affordable for every school through curriculum-aligned programs,
              expert training, modern lab setups, and continuous support.
            </p>
          </div>
        </div>

        {/* ── OUR CORE VALUES ── */}
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <h3 className="text-2xl font-black text-black">Our Core Values</h3>
          <p className="text-sm text-gray-500" style={{ maxWidth: "400px" }}>
            The principles that guide every program we design and every school we support.
          </p>
        </div>

        {/* Values grid — using inline grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>

          {/* Innovation */}
          <div style={{ background: "white", borderRadius: "16px", padding: "24px", borderBottom: "4px solid #3b82f6", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <span style={{ fontSize: "18px" }}>💡</span>
              <span style={{ fontWeight: 900, fontSize: "15px", color: "#111" }}>Innovation</span>
            </div>
            <p style={{ fontSize: "13px", color: "#6b7280", lineHeight: 1.7 }}>
              We constantly evolve to deliver modern, relevant, and future-ready learning experiences for every student.
            </p>
          </div>

          {/* Excellence */}
          <div style={{ background: "white", borderRadius: "16px", padding: "24px", borderBottom: "4px solid #fb923c", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <span style={{ fontSize: "18px" }}>⭐</span>
              <span style={{ fontWeight: 900, fontSize: "15px", color: "#111" }}>Excellence</span>
            </div>
            <p style={{ fontSize: "13px", color: "#6b7280", lineHeight: 1.7 }}>
              We hold ourselves to the highest standards in curriculum, training, and outcomes — because quality education should never be compromised.
            </p>
          </div>

          {/* Accessibility */}
          <div style={{ background: "white", borderRadius: "16px", padding: "24px", borderBottom: "4px solid #22c55e", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <span style={{ fontSize: "18px" }}>♾️</span>
              <span style={{ fontWeight: 900, fontSize: "15px", color: "#111" }}>Accessibility</span>
            </div>
            <p style={{ fontSize: "13px", color: "#6b7280", lineHeight: 1.7 }}>
              Quality STEM education should not be limited to a few — we make it accessible to schools of every size, location, and budget.
            </p>
          </div>

          {/* STEM Lab image */}
          <div style={{ borderRadius: "16px", overflow: "hidden", height: "208px" }}>
            <img src="/small5.png" alt="STEM Lab" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>

          {/* Collaboration */}
          <div style={{ background: "white", borderRadius: "16px", padding: "24px", borderBottom: "4px solid #3b82f6", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <span style={{ fontSize: "18px" }}>👥</span>
              <span style={{ fontWeight: 900, fontSize: "15px", color: "#111" }}>Collaboration</span>
            </div>
            <p style={{ fontSize: "13px", color: "#6b7280", lineHeight: 1.7 }}>
              We believe the best learning happens when schools, teachers, parents, and students work together.
            </p>
          </div>

          {/* Student-Centricity */}
          <div style={{ background: "white", borderRadius: "16px", padding: "24px", borderBottom: "4px solid #fb923c", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <span style={{ fontSize: "18px" }}>🎓</span>
              <span style={{ fontWeight: 900, fontSize: "15px", color: "#111" }}>Student-Centricity</span>
            </div>
            <p style={{ fontSize: "13px", color: "#6b7280", lineHeight: 1.7 }}>
              Students are at the center of everything we do. Every program is designed to help them build, think, create, and succeed.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}