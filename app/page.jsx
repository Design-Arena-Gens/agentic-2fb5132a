"use client";
import React, { useMemo, useState } from "react";
import ChatWidget from "../components/ChatWidget";
import PortfolioPreview from "../components/PortfolioPreview";

export default function Page() {
  const [data, setData] = useState({
    template: "minimal",
    profileImage: "",
    name: "",
    profession: "",
    bio: "",
    skills: [],
    customBlocks: [],
    galleryImages: [],
    colors: { background: "#0e0f12", text: "#e8eaf0", accent: "#6c8cff" },
  });

  const onUpdate = (partial) => {
    setData((d) => ({ ...d, ...partial, colors: partial.colors ? partial.colors : d.colors }));
  };

  const frameStyle = useMemo(() => ({
    borderRadius: 16,
    overflow: "hidden",
    border: "1px solid var(--border)",
    background: "var(--card)",
  }), []);

  return (
    <main className="main">
      <div style={{ display: "grid", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ margin: 0 }}>No-Code Portfolio Builder</h2>
          <div style={{ color: "var(--muted)" }}>Customize via the assistant below</div>
        </div>
        <div style={{ ...frameStyle }}>
          <PortfolioPreview data={data} />
        </div>
      </div>

      <ChatWidget data={data} onUpdate={onUpdate} />
    </main>
  );
}
