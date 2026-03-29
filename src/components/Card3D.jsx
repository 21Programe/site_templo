import { Html, Float } from "@react-three/drei";
import { useState, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Icon({ type }) {
  const baseStyle = {
    width: 20,
    height: 20,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#ffd76a",
    flex: "0 0 20px",
    marginTop: 1,
  };

  switch (type) {
    case "python":
      return (
        <span style={baseStyle}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <path d="M12 3c-4.2 0-4 1.8-4 1.8v2h4v.6H6.5S3 7 3 12c0 5 3 4.8 3 4.8h1.8V14s-.1-3 3-3h5c2.8 0 2.7-2.4 2.7-2.4V4.8S18.7 3 14 3h-2Z" fill="#3776AB"/>
            <circle cx="9.3" cy="5.4" r="1" fill="#fff"/>
            <path d="M12 21c4.2 0 4-1.8 4-1.8v-2h-4v-.6h5.5S21 17 21 12c0-5-3-4.8-3-4.8h-1.8V10s.1 3-3 3h-5C5.6 13 5.7 15.4 5.7 15.4v3.8S5.3 21 10 21h2Z" fill="#FFD43B"/>
            <circle cx="14.7" cy="18.6" r="1" fill="#6b5500"/>
          </svg>
        </span>
      );
    case "github":
      return (
        <span style={baseStyle}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#ffffff">
            <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.31 6.84 9.66.5.1.66-.22.66-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.67.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.74 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.36 1.9-1.33 2.74-1.05 2.74-1.05.55 1.43.2 2.48.1 2.74.64.72 1.03 1.64 1.03 2.76 0 3.95-2.35 4.82-4.58 5.07.36.32.68.95.68 1.92 0 1.38-.01 2.49-.01 2.83 0 .27.18.6.67.49A10.23 10.23 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z"/>
          </svg>
        </span>
      );
    case "react":
      return <span style={baseStyle}>⚛</span>;
    case "shield":
      return <span style={baseStyle}>🛡</span>;
    case "globe":
      return <span style={baseStyle}>🌐</span>;
    case "cpu":
      return <span style={baseStyle}>🧠</span>;
    case "layers":
      return <span style={baseStyle}>🧱</span>;
    case "bot":
      return <span style={baseStyle}>🤖</span>;
    case "code":
      return <span style={baseStyle}>💻</span>;
    case "terminal":
      return <span style={baseStyle}>⌨</span>;
    case "alert":
      return <span style={baseStyle}>⚠</span>;
    case "crosshair":
      return <span style={baseStyle}>🎯</span>;
    case "spark":
      return <span style={baseStyle}>✦</span>;
    case "orb":
      return <span style={baseStyle}>🜂</span>;
    case "brain":
      return <span style={baseStyle}>◉</span>;
    case "stars":
      return <span style={baseStyle}>✨</span>;
    case "briefcase":
      return <span style={baseStyle}>💼</span>;
    case "folder":
      return <span style={baseStyle}>📁</span>;
    case "contact":
      return <span style={baseStyle}>📨</span>;
    default:
      return <span style={baseStyle}>•</span>;
  }
}

export default function Card3D({ module, position, isActive, onSelect, visible }) {
  const [hovered, setHovered] = useState(false);
  const innerGroupRef = useRef();

  // Física 3D: Puxa o card suavemente na direção da câmera (+Z) quando passa o mouse
  useFrame((state, delta) => {
    if (innerGroupRef.current) {
      const targetZ = hovered ? 0.6 : 0; // Vem para frente
      const targetY = hovered ? 0.15 : 0; // Levanta um pouquinho
      const targetScale = hovered ? 1.04 : 1; // Expande levemente no ambiente 3D

      innerGroupRef.current.position.z = THREE.MathUtils.lerp(innerGroupRef.current.position.z, targetZ, 0.12);
      innerGroupRef.current.position.y = THREE.MathUtils.lerp(innerGroupRef.current.position.y, targetY, 0.12);
      innerGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(innerGroupRef.current.scale.x, targetScale, 0.12));
    }
  });

  if (!visible) return null;

  return (
    <group position={position}>
      <Float
        speed={isActive ? 1.8 : 1.05}
        rotationIntensity={isActive ? 0.08 : 0.03}
        floatIntensity={isActive ? 0.16 : 0.08}
      >
        <group ref={innerGroupRef}>
          <Html transform distanceFactor={1.46} occlude={false}>
            <div
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onClick={onSelect}
              style={{
                width: isActive ? "260px" : "240px",
                height: isActive ? "360px" : "330px",
                borderRadius: "22px",
                border: (isActive || hovered)
                  ? "2.5px solid rgba(255,215,0,1)"
                  : "1.8px solid rgba(255,215,0,0.82)",
                background: (isActive || hovered)
                  ? "linear-gradient(180deg, rgba(24,17,12,0.97), rgba(6,8,12,0.98))"
                  : "linear-gradient(180deg, rgba(13,17,23,0.96), rgba(6,8,12,0.97))",
                boxShadow: hovered
                  ? "0 0 24px rgba(255,215,0,0.7), 0 0 50px rgba(255,160,60,0.3), inset 0 0 30px rgba(255,215,0,0.15)"
                  : isActive
                  ? "0 0 18px rgba(255,215,0,0.58), 0 0 40px rgba(255,160,60,0.20), inset 0 0 26px rgba(255,215,0,0.07)"
                  : "0 0 12px rgba(255,215,0,0.35), inset 0 0 18px rgba(255,215,0,0.04)",
                backdropFilter: "blur(12px)",
                color: "#f8f8fb",
                cursor: "pointer",
                userSelect: "none",
                transition: "all 220ms ease",
                overflow: "hidden",
                transform: isActive ? "scale(1.035)" : "scale(1)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "24px 20px",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: "6px",
                  borderRadius: "18px",
                  border: (isActive || hovered)
                    ? "1px solid rgba(255,215,0,0.34)"
                    : "1px solid rgba(255,215,0,0.20)",
                  pointerEvents: "none",
                  transition: "all 220ms ease",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 18,
                  right: 18,
                  height: 3,
                  background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.85), transparent)",
                  boxShadow: "0 0 12px rgba(255,215,0,0.45)",
                }}
              />

              <div>
                <div
                  style={{
                    fontSize: isActive ? "30px" : "28px",
                    lineHeight: 1.05,
                    fontWeight: 900,
                    textTransform: "uppercase",
                    whiteSpace: "pre-line",
                    marginBottom: "14px",
                    color: "#ffffff",
                    textShadow: "0 2px 12px rgba(0,0,0,0.6)",
                    letterSpacing: "0.5px",
                  }}
                >
                  {module.title}
                </div>

                <div
                  style={{
                    fontSize: "12px",
                    letterSpacing: "1.8px",
                    color: "#ffe08a",
                    marginBottom: "20px",
                    textTransform: "uppercase",
                    fontWeight: 800,
                  }}
                >
                  | STATUS: {module.status} |
                </div>

                <div style={{ display: "grid", gap: "12px" }}>
                  {module.bullets.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "20px 1fr",
                        gap: "10px",
                        alignItems: "center",
                        fontSize: isActive ? "14.5px" : "13.5px",
                        color: "#f2f5fb",
                        lineHeight: 1.3,
                        fontWeight: 650,
                        textShadow: "0 1px 6px rgba(0,0,0,0.45)",
                      }}
                    >
                      <Icon type={item.icon} />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  marginTop: "20px",
                  fontSize: "11px",
                  letterSpacing: "1.5px",
                  color: (isActive || hovered) ? "#ffd700" : "#ffe7a6",
                  textTransform: "uppercase",
                  fontWeight: 800,
                }}
              >
                SYS // {module.id}
              </div>
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}
