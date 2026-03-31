"use client";

import { useEffect, useState } from "react";

const links = [
  {
    icon: "🌐",
    title: "Portfolio",
    desc: "Lihat project-project saya",
    url: "https://yourportfolio.com",
  },
  {
    icon: "🐙",
    title: "GitHub",
    desc: "Cek kode saya di sini",
    url: "https://github.com/yourusername",
  },
  {
    icon: "🐦",
    title: "Twitter / X",
    desc: "Ngobrol seputar tech & AI",
    url: "https://twitter.com/yourusername",
  },
  {
    icon: "▶️",
    title: "YouTube",
    desc: "Tutorial coding & vibe coding",
    url: "https://youtube.com/@yourusername",
  },
  {
    icon: "✉️",
    title: "Email",
    desc: "Hubungi saya langsung",
    url: "mailto:you@email.com",
  },
];

export default function Home() {
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePress = (index: number) => {
    setPressed(index);
    setTimeout(() => setPressed(null), 200);
  };

  return (
    <main
      className="min-h-screen text-white flex flex-col items-center justify-start px-4 py-12"
      style={{
        background: "linear-gradient(135deg, #0a0a0a 0%, #0f1a0f 50%, #0a0a0a 100%)",
      }}
    >
      {/* Profile Section */}
      <div
        className={`flex flex-col items-center transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Avatar */}
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-4xl mb-4"
          style={{
            background: "linear-gradient(135deg, #E5F914, #a8b800)",
            boxShadow: "0 0 30px rgba(229, 249, 20, 0.4)",
          }}
        >
          🧑‍💻
        </div>

        {/* Nama */}
        <h1 className="text-2xl font-bold tracking-tight">Your Name</h1>

        {/* Bio */}
        <p className="text-gray-400 text-sm mt-1 text-center max-w-xs">
          Vibe Coder ✨ | Building cool stuff with AI
        </p>
      </div>

      {/* Links Section */}
      <div className="w-full max-w-sm mt-8 flex flex-col gap-4">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseDown={() => handlePress(index)}
            className={`flex flex-col rounded-2xl px-5 py-4 border transition-all duration-300 ease-out cursor-pointer select-none
              ${pressed === index
                ? "scale-[0.96] shadow-none"
                : "scale-100 hover:scale-[1.03]"
              }
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{
              background: "linear-gradient(135deg, #141414, #1a1f14)",
              borderColor: pressed === index ? "rgba(229,249,20,0.3)" : "rgba(255,255,255,0.08)",
              boxShadow: pressed === index ? "none" : undefined,
              transitionDelay: `${index * 100 + 300}ms`,
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(229,249,20,0.2)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(229,249,20,0.7)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
            }}
          >
            {/* Baris utama */}
            <div className="flex items-center gap-4">
              <span className="text-2xl">{link.icon}</span>
              <div className="flex flex-col flex-1">
                <span className="font-semibold text-white text-sm">{link.title}</span>
                <span className="text-gray-500 text-xs">{link.desc}</span>
              </div>
              <span className="text-lg" style={{ color: "#E5F914" }}>→</span>
            </div>

            {/* Badge */}
            <div className="mt-3">
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(229,249,20,0.1)",
                  color: "#E5F914",
                  border: "1px solid rgba(229,249,20,0.2)",
                }}
              >
                🔥 100+ clicks
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Footer */}
      <footer
        className={`mt-12 text-gray-600 text-xs transition-all duration-700 delay-[900ms] ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        Made with ❤️ and vibes
      </footer>
    </main>
  );
}