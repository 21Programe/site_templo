export default function SidePanel({ module, onClose }) {
  if (!module) return null;

  return (
    <aside
      style={{
        width: "390px",
        minWidth: "390px",
        height: "100vh",
        background: "linear-gradient(180deg, rgba(7,10,18,0.98), rgba(3,4,9,0.99))",
        borderLeft: "1px solid rgba(255,215,0,0.18)",
        boxShadow: "-14px 0 50px rgba(0,0,0,0.42)",
        color: "#f3f4fa",
        overflowY: "auto",
      }}
    >
      <div style={{ padding: "18px 16px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start", marginBottom: 18 }}>
          <div>
            <div style={{ color: "#ffd700", fontSize: 11, fontWeight: 700, letterSpacing: 2, marginBottom: 6, textTransform: "uppercase" }}>
              Painel Lateral
            </div>
            <h2 style={{ margin: 0, fontSize: 26, lineHeight: 1.05 }}>{module.panel.heading}</h2>
            <div style={{ marginTop: 8, fontSize: 13, color: "#c5cada", lineHeight: 1.45 }}>{module.panel.subtitle}</div>
          </div>
          <button
            onClick={onClose}
            style={{
              padding: "9px 14px",
              borderRadius: 14,
              border: "1px solid rgba(255,215,0,0.25)",
              background: "rgba(255,255,255,0.03)",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Fechar
          </button>
        </div>

        <div style={{ display: "grid", gap: 16 }}>
          {module.panel.sections.map((section) => (
            <section
              key={section.title}
              style={{
                borderRadius: 18,
                padding: 14,
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div style={{ color: "#ffd700", fontWeight: 800, fontSize: 15, marginBottom: 12 }}>{section.title}</div>
              <div style={{ display: "grid", gap: 10 }}>
                {section.items.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "10px 12px",
                      borderRadius: 14,
                      background: "rgba(255,215,0,0.035)",
                      border: "1px solid rgba(255,215,0,0.08)",
                      color: "#ececf6",
                      fontSize: 13,
                      lineHeight: 1.45,
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </aside>
  );
}
