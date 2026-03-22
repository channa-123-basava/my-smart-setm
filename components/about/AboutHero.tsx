import Image from "next/image";

export default function About() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero Section */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: "656px" }}
      >

        {/* Background gradient blurs */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: 0, top: 0,
            width: "100%", height: "96px",
            background: "rgba(246,132,31,0.50)",
            filter: "blur(127px)",
            zIndex: 0,
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            left: 0, top: "305px",
            width: "97%", height: "96px",
            background: "rgba(25,111,172,0.50)",
            filter: "blur(127px)",
            zIndex: 0,
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            left: 0, top: "580px",
            width: "99%", height: "96px",
            background: "rgba(22,154,76,0.50)",
            filter: "blur(127px)",
            zIndex: 0,
          }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            zIndex: 1,
          }}
        />

        {/* Main content row */}
        <div
          className="absolute inset-0 flex flex-row justify-between items-center"
          style={{ zIndex: 2, padding: "0 80px" }}
        >

          {/* LEFT: text block */}
          <div
            style={{
              width: "560px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >

            {/* ABOUT US pill */}
            <div
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                backgroundColor: "#169A4C",
                borderRadius: "8px",
                padding: "6px 14px",
              }}
            >
              <span
                style={{
                  color: "#FFFFFF",
                  fontSize: "16px",
                  fontWeight: 600,
                  fontFamily: "Inter, sans-serif",
                  textTransform: "uppercase",
                  lineHeight: "16px",
                  letterSpacing: "0.05em",
                }}
              >
                ABOUT US
              </span>
            </div>

            {/* Heading */}
            <h1
              style={{
                color: "#2C2B2B",
                fontSize: "60px",
                fontWeight: 600,
                fontFamily: "Inter, sans-serif",
                lineHeight: "56px",
                margin: 0,
              }}
            >
              Building India&apos;s Innovation Generation
            </h1>

            {/* Body text */}
            <p
              style={{
                color: "#2C2B2B",
                fontSize: "20px",
                fontWeight: 400,
                fontFamily: "Inter, sans-serif",
                lineHeight: "24px",
                margin: 0,
                maxWidth: "520px",
              }}
            >
              We design, install, and manage fully equipped STEM labs with
              robotics, electronics, coding, curriculum, and a trained teacher
              everything included.
            </p>

          </div>

          {/* RIGHT: image card */}
          <div
            style={{
              width: "452px",
              height: "384px",
              borderRadius: "20px",
              overflow: "hidden",
              flexShrink: 0,
              background: "rgba(0,0,0,0.15)",
            }}
          >
            <Image
              src="/about-hero.jpg"
              alt="Students working on STEM projects"
              width={452}
              height={384}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

        </div>

      </section>

    </main>
  );
}