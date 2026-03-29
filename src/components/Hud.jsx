export default function Hud({ module, onClose }) {
  if (!module) return null;

  return (
    <div className="hud-container">
      <div className="hud-scanline" />
      <button className="hud-close" onClick={onClose}>[ FECHAR CONEXÃO ]</button>
      
      <div className="hud-header">
        <span className="hud-tag" style={{ color: module.color }}>VOX CORE // {module.shortLabel}</span>
      </div>

      <div className="hud-content">
        <h1 className="hud-title" style={{ textShadow: `0 0 10px ${module.color}` }}>
          {module.title}
        </h1>
        <p className="hud-desc">{module.description}</p>

        <div className="hud-list">
          {module.details.map((item, i) => (
            <div className="hud-item" key={i}>
              <span className="hud-dot" style={{ backgroundColor: module.color }} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
