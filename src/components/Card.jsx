import { Html, Float } from "@react-three/drei";

export default function Card({ module, position, isActive, onSelect, isAwake }) {
  return (
    <Float
      speed={isActive ? 2.2 : 1.2}
      rotationIntensity={isActive ? 0.22 : 0.08}
      floatIntensity={isActive ? 0.35 : 0.18}
    >
      <group position={position} onClick={onSelect}>
        <Html transform distanceFactor={1.4} occlude={false}>
          <div
            onClick={onSelect}
            style={{
              width: isActive ? "240px" : "190px",
              minHeight: isActive ? "145px" : "118px",
              padding: "16px",
              borderRadius: "20px",
              border: isActive ? "2px solid #ffd700" : "1px solid rgba(255,215,0,0.45)",
              background: isActive
                ? "linear-gradient(180deg, rgba(20,20,26,0.96), rgba(8,8,12,0.98))"
                : "linear-gradient(180deg, rgba(16,16,20,0.82), rgba(6,6,10,0.9))",
              boxShadow: isActive
                ? "0 0 32px rgba(255,215,0,0.38), 0 0 70px rgba(255,140,0,0.18)"
                : "0 0 16px rgba(255,215,0,0.12)",
              color: "#f8f8f8",
              backdropFilter: "blur(8px)",
              cursor: "pointer",
              userSelect: "none",
              transform: isActive ? "scale(1.06)" : "scale(1)",
              transition: "all 220ms ease",
              opacity: isAwake ? 1 : 0.92,
            }}
          >
            <div
              style={{
                fontSize: isActive ? "18px" : "16px",
                fontWeight: 800,
                marginBottom: "8px",
                color: "#ffd700",
                letterSpacing: "0.5px",
              }}
            >
              {module.title}
            </div>

            <div
              style={{
                fontSize: "13px",
                lineHeight: 1.45,
                color: "#d7d7df",
                marginBottom: "10px",
              }}
            >
              {module.description}
            </div>

            <div
              style={{
                display: "inline-block",
                fontSize: "11px",
                padding: "6px 10px",
                borderRadius: "999px",
                background: isActive ? "rgba(255,215,0,0.16)" : "rgba(255,255,255,0.06)",
                color: isActive ? "#ffe082" : "#cfcfe6",
                border: "1px solid rgba(255,215,0,0.22)",
              }}
            >
              {isActive ? "Selecionado" : "Clique para abrir"}
            </div>
          </div>
        </Html>
      </group>
    </Float>
  );
}
