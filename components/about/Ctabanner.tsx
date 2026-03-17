"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { MdPhone, MdEmail, MdLocationOn } from "react-icons/md";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "STEM Lab Setup", href: "/stem-lab-setup" },
  { label: "Contact", href: "/contact" },
];

const programs = [
  { label: "Robotics & AI", href: "/programs/robotics-ai" },
  { label: "IoT & Arduino", href: "/programs/iot-arduino" },
  { label: "After-School Programs", href: "/programs/after-school" },
  { label: "STEM Lab Setup", href: "/programs/stem-lab" },
];

export default function Ctabanner() {
  return (
    <>
      <section style={{ background: "linear-gradient(135deg, #fff7ed 0%, #eff6ff 100%)", padding: "60px 40px", textAlign: "center" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "32px", fontWeight: 900, color: "#111", marginBottom: "12px" }}>
            Start Your School&apos;s Innovation Journey
          </h2>
          <p style={{ fontSize: "15px", color: "#6b7280", marginBottom: "32px" }}>
            Book a demo and see how hands-on STEM learning can transform your classroom.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            <a href="#" style={{ backgroundColor: "#f97316", color: "#fff", padding: "12px 28px", borderRadius: "6px", fontWeight: 700, fontSize: "14px", textDecoration: "none" }}>
              BOOK A DEMO
            </a>
            <a href="#" style={{ backgroundColor: "transparent", color: "#111", padding: "12px 28px", borderRadius: "6px", fontWeight: 700, fontSize: "14px", textDecoration: "none", border: "2px solid #111" }}>
              EXPLORE OUR PROGRAMMES
            </a>
          </div>
          <p style={{ marginTop: "20px", fontSize: "13px", color: "#6b7280" }}>
            Call Us:{" "}
            <a href="tel:+919876543210" style={{ color: "#f97316", textDecoration: "none" }}>
              +91 98765 43210
            </a>
          </p>
        </div>
      </section>

      <footer style={{ backgroundColor: "#1a1a1a", color: "#d1d5db", padding: "60px 40px 0", width: "100%", boxSizing: "border-box" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1.3fr", gap: "48px", paddingBottom: "48px" }}>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <Link href="/">
                <Image src="/logo.png" alt="Bharat Smart STEM" width={140} height={60} style={{ objectFit: "contain" }} />
              </Link>
              <p style={{ fontSize: "13.5px", color: "#9ca3af", lineHeight: 1.65, margin: 0 }}>
                Empowering India&apos;s future through STEM
              </p>
              <div style={{ display: "flex", gap: "10px" }}>
                <a href="#" aria-label="Facebook" style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#3b5998", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", textDecoration: "none" }}>
                  <FaFacebookF size={13} />
                </a>
                <a href="#" aria-label="Twitter" style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#1da1f2", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", textDecoration: "none" }}>
                  <FaTwitter size={13} />
                </a>
                <a href="#" aria-label="LinkedIn" style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#0077b5", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", textDecoration: "none" }}>
                  <FaLinkedinIn size={13} />
                </a>
                <a href="#" aria-label="Instagram" style={{ width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", textDecoration: "none" }}>
                  <FaInstagram size={13} />
                </a>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <h4 style={{ color: "#ffffff", fontSize: "14px", fontWeight: 600, margin: "0 0 20px" }}>Quick Links</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} style={{ color: "#9ca3af", fontSize: "13.5px", textDecoration: "none" }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <h4 style={{ color: "#ffffff", fontSize: "14px", fontWeight: 600, margin: "0 0 20px" }}>Our Programs</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {programs.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} style={{ color: "#9ca3af", fontSize: "13.5px", textDecoration: "none" }}>
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <h4 style={{ color: "#ffffff", fontSize: "14px", fontWeight: 600, margin: "0 0 20px" }}>Contact Info</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1px solid #374151", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", flexShrink: 0 }}>
                    <MdPhone size={15} />
                  </div>
                  <span style={{ fontSize: "13.5px", color: "#9ca3af" }}>+91 98765 43210</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1px solid #374151", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", flexShrink: 0 }}>
                    <MdEmail size={15} />
                  </div>
                  <span style={{ fontSize: "13.5px", color: "#9ca3af" }}>info@bharatsmartstem.com</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1px solid #374151", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", flexShrink: 0 }}>
                    <MdLocationOn size={15} />
                  </div>
                  <span style={{ fontSize: "13.5px", color: "#9ca3af" }}>Mumbai, Maharashtra, India</span>
                </div>
              </div>
            </div>

          </div>

          <div style={{ borderTop: "1px solid #374151", padding: "20px 0 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>
              © 2024 Bharat Smart STEM. All rights reserved.
            </p>
            <div style={{ display: "flex", gap: "24px" }}>
              <Link href="/privacy-policy" style={{ fontSize: "13px", color: "#6b7280", textDecoration: "none" }}>Privacy Policy</Link>
              <Link href="/terms-of-service" style={{ fontSize: "13px", color: "#6b7280", textDecoration: "none" }}>Terms of Service</Link>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
}