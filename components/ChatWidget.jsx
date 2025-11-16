import React, { useEffect, useRef, useState } from "react";

function readFilesAsDataUrls(files) {
  const arr = Array.from(files || []);
  return Promise.all(
    arr.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(file);
        })
    )
  );
}

export default function ChatWidget({ data, onUpdate }) {
  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Let?s build your portfolio. Pick a template to start." },
  ]);
  const [skillInput, setSkillInput] = useState("");
  const [blockTitle, setBlockTitle] = useState("");
  const [blockContent, setBlockContent] = useState("");
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, open]);

  function append(text) {
    setMessages((m) => [...m, { role: "assistant", text }]);
  }

  async function onUploadProfile(e) {
    const files = e.target.files;
    if (!files || !files[0]) return;
    const [img] = await readFilesAsDataUrls([files[0]]);
    onUpdate({ profileImage: img });
    append("Profile image added.");
  }

  async function onUploadGallery(e) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const images = await readFilesAsDataUrls(files);
    onUpdate({ galleryImages: [...data.galleryImages, ...images] });
    append(`${images.length} image(s) added to gallery.`);
  }

  function setField(key) {
    return (e) => onUpdate({ [key]: e.target.value });
  }

  function addSkill() {
    const s = skillInput.trim();
    if (!s) return;
    onUpdate({ skills: [...data.skills, s] });
    setSkillInput("");
    append(`Added skill: ${s}`);
  }

  function removeSkill(i) {
    const next = data.skills.filter((_, idx) => idx !== i);
    onUpdate({ skills: next });
  }

  function addBlock() {
    const t = blockTitle.trim();
    const c = blockContent.trim();
    if (!t || !c) return;
    onUpdate({ customBlocks: [...data.customBlocks, { title: t, content: c }] });
    setBlockTitle("");
    setBlockContent("");
    append(`Added block: ${t}`);
  }

  function removeBlock(idx) {
    const next = data.customBlocks.filter((_, i) => i !== idx);
    onUpdate({ customBlocks: next });
  }

  return (
    <>
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Portfolio builder chat">
          <div className="chat-header">
            <strong>Portfolio Assistant</strong>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn" onClick={() => setOpen(false)}>Close</button>
            </div>
          </div>

          <div className="chat-body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div key={i} className="message">
                <div className="role">{m.role}</div>
                <div className="bubble">{m.text}</div>
              </div>
            ))}

            <div className="message">
              <div className="role">assistant</div>
              <div className="bubble">
                <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
                  {[{id:"minimal",label:"Minimal"},{id:"split",label:"Split"}].map((t) => (
                    <div
                      key={t.id}
                      className={`template-card ${data.template === t.id ? "active" : ""}`}
                      onClick={() => { onUpdate({ template: t.id }); append(`Template set to ${t.label}.`); }}
                    >
                      <div style={{ fontWeight: 600, marginBottom: 4 }}>{t.label}</div>
                      <div style={{ color: "var(--muted)", fontSize: 12 }}>Clean, responsive layout</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="message">
              <div className="role">assistant</div>
              <div className="bubble">
                <div className="grid">
                  <div>
                    <label className="label">Profile image</label>
                    <input className="input" type="file" accept="image/*" onChange={onUploadProfile} />
                  </div>
                  <div>
                    <label className="label">Gallery images</label>
                    <input className="input" type="file" accept="image/*" multiple onChange={onUploadGallery} />
                  </div>
                </div>
              </div>
            </div>

            <div className="message">
              <div className="role">assistant</div>
              <div className="bubble">
                <div className="grid">
                  <div>
                    <label className="label">Name</label>
                    <input className="input" value={data.name} onChange={setField("name")} placeholder="Your name" />
                  </div>
                  <div>
                    <label className="label">Profession</label>
                    <input className="input" value={data.profession} onChange={setField("profession")} placeholder="e.g. Product Designer" />
                  </div>
                  <div>
                    <label className="label">Bio</label>
                    <textarea className="textarea" value={data.bio} onChange={setField("bio")} placeholder="Tell your story" />
                  </div>
                </div>
              </div>
            </div>

            <div className="message">
              <div className="role">assistant</div>
              <div className="bubble">
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                  {data.skills.map((s, i) => (
                    <span key={i} className="badge">
                      <span>{s}</span>
                      <button className="btn" style={{ padding: "2px 8px" }} onClick={() => removeSkill(i)}>?</button>
                    </span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input className="input" placeholder="Add a skill" value={skillInput} onChange={(e)=>setSkillInput(e.target.value)} onKeyDown={(e)=>{ if(e.key==='Enter') addSkill(); }} />
                  <button className="btn" onClick={addSkill}>Add</button>
                </div>
              </div>
            </div>

            <div className="message">
              <div className="role">assistant</div>
              <div className="bubble">
                <div className="grid">
                  <div>
                    <label className="label">Block title</label>
                    <input className="input" value={blockTitle} onChange={(e)=>setBlockTitle(e.target.value)} placeholder="e.g. About, Projects" />
                  </div>
                  <div>
                    <label className="label">Block content</label>
                    <textarea className="textarea" value={blockContent} onChange={(e)=>setBlockContent(e.target.value)} placeholder="Write content..." />
                  </div>
                  <div>
                    <button className="btn" onClick={addBlock}>Add block</button>
                  </div>
                </div>
                {data.customBlocks.length > 0 && (
                  <>
                    <hr className="sep" />
                    <div className="grid">
                      {data.customBlocks.map((b, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                          <div>
                            <div style={{ fontWeight: 600 }}>{b.title}</div>
                            <div style={{ color: 'var(--muted)', fontSize: 12, maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.content}</div>
                          </div>
                          <button className="btn" onClick={() => removeBlock(i)}>Remove</button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="message">
              <div className="role">assistant</div>
              <div className="bubble">
                <div className="color-row">
                  <div>
                    <label className="label">Background</label>
                    <input className="color" type="color" value={data.colors.background} onChange={(e)=>onUpdate({ colors: { ...data.colors, background: e.target.value }})} />
                  </div>
                  <div>
                    <label className="label">Text</label>
                    <input className="color" type="color" value={data.colors.text} onChange={(e)=>onUpdate({ colors: { ...data.colors, text: e.target.value }})} />
                  </div>
                  <div>
                    <label className="label">Accent</label>
                    <input className="color" type="color" value={data.colors.accent} onChange={(e)=>onUpdate({ colors: { ...data.colors, accent: e.target.value }})} />
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="chat-actions" style={{ display: "flex", gap: 8, justifyContent: "space-between" }}>
            <button className="btn" onClick={() => {
              onUpdate({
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
              append("Reset portfolio.");
            }}>Reset</button>
            <span style={{ color: "var(--muted)", fontSize: 12 }}>Changes apply in real time ?</span>
          </div>
        </div>
      )}

      <div className="chat-toggle">
        <button className="btn" onClick={() => setOpen((v) => !v)}>
          {open ? "Hide Assistant" : "Open Assistant"}
        </button>
      </div>
    </>
  );
}
