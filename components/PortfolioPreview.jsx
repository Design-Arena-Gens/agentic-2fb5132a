import React from "react";

function skillIconFor(skill) {
  const s = (skill || "").toLowerCase();
  if (s.includes("react")) return "??";
  if (s.includes("js")) return "??";
  if (s.includes("ts")) return "??";
  if (s.includes("node")) return "??";
  if (s.includes("python")) return "??";
  if (s.includes("design")) return "??";
  if (s.includes("figma")) return "???";
  if (s.includes("css")) return "??";
  if (s.includes("aws")) return "??";
  return "?";
}

export default function PortfolioPreview({ data }) {
  const {
    template,
    profileImage,
    name,
    profession,
    bio,
    skills,
    customBlocks,
    galleryImages,
    colors,
  } = data;

  const themeStyle = {
    background: colors.background,
    color: colors.text,
  };

  const accentStyle = { color: colors.accent };

  return (
    <div className="preview-card" style={themeStyle}>
      {template === "split" ? (
        <div className="template-split">
          <aside style={{ padding: 24, borderRight: "1px solid var(--border)" }}>
            <div style={{ display: "grid", gap: 16, placeItems: "center" }}>
              {profileImage ? (
                <img className="avatar" src={profileImage} alt="profile" />
              ) : (
                <div className="avatar" />
              )}
              <div style={{ textAlign: "center" }}>
                <h1 style={{ margin: 0, fontSize: 28 }}>{name || "Your Name"}</h1>
                <p style={{ margin: 0, color: "var(--muted)" }}>
                  {profession || "Profession"}
                </p>
              </div>
              <p style={{ color: "var(--muted)", textAlign: "center" }}>
                {bio || "Short bio goes here."}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                {(skills && skills.length ? skills : ["React", "Design", "JavaScript"]).map((sk, i) => (
                  <span key={i} className="badge">
                    <span>{skillIconFor(sk)}</span>
                    <span>{sk}</span>
                  </span>
                ))}
              </div>
            </div>
          </aside>
          <main style={{ padding: 24 }}>
            <section style={{ display: "grid", gap: 16 }}>
              {(customBlocks && customBlocks.length ? customBlocks : [
                { title: "About", content: "Write about yourself and your philosophy." },
              ]).map((b, i) => (
                <div key={i} style={{ background: "#0c0d10", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}>
                  <h3 style={{ marginTop: 0, marginBottom: 6, ...accentStyle }}>{b.title}</h3>
                  <p style={{ margin: 0, color: "var(--muted)" }}>{b.content}</p>
                </div>
              ))}
            </section>
            <hr className="sep" />
            <section>
              <h3 style={{ marginTop: 0, ...accentStyle }}>Gallery</h3>
              <div className="gallery">
                {(galleryImages && galleryImages.length ? galleryImages : []).map((src, i) => (
                  <img key={i} src={src} alt={`gallery-${i}`} />
                ))}
                {galleryImages.length === 0 && (
                  <div style={{ color: "var(--muted)" }}>Add images from the chat widget.</div>
                )}
              </div>
            </section>
          </main>
        </div>
      ) : (
        <div className="template-minimal" style={{ padding: 24 }}>
          <header style={{ display: "grid", gap: 12, placeItems: "center" }}>
            {profileImage ? (
              <img className="avatar" src={profileImage} alt="profile" />
            ) : (
              <div className="avatar" />
            )}
            <h1 style={{ margin: 0, fontSize: 32 }}>{name || "Your Name"}</h1>
            <p style={{ margin: 0, color: "var(--muted)" }}>{profession || "Profession"}</p>
            <p style={{ maxWidth: 720, textAlign: "center", color: "var(--muted)", marginTop: 6 }}>
              {bio || "Tell visitors who you are and what you do."}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              {(skills && skills.length ? skills : ["React", "Design", "JavaScript"]).map((sk, i) => (
                <span key={i} className="badge">
                  <span>{skillIconFor(sk)}</span>
                  <span>{sk}</span>
                </span>
              ))}
            </div>
          </header>
          <section style={{ marginTop: 24 }}>
            <div className="gallery">
              {(galleryImages && galleryImages.length ? galleryImages : []).map((src, i) => (
                <img key={i} src={src} alt={`gallery-${i}`} />
              ))}
              {galleryImages.length === 0 && (
                <div style={{ color: "var(--muted)" }}>Your gallery will appear here.</div>
              )}
            </div>
          </section>
          <section style={{ marginTop: 24, display: "grid", gap: 16 }}>
            {(customBlocks && customBlocks.length ? customBlocks : []).map((b, i) => (
              <div key={i} style={{ background: "#0c0d10", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}>
                <h3 style={{ marginTop: 0, marginBottom: 6, ...accentStyle }}>{b.title}</h3>
                <p style={{ margin: 0, color: "var(--muted)" }}>{b.content}</p>
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}
