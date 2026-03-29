import { useMemo, useRef, useState, useEffect } from "react";
import { MeshReflectorMaterial, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const GOLD = "#ffd700";
const WALL_RADIUS = 11.45;
const TEMPLE_RADIUS = 11;
const GRAPHITE = "#11141a";

function Pillar({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.9, 1.1, 0.7, 32]} />
        <meshStandardMaterial color="#8d93a1" metalness={0.4} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.04, 16, 64]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.08} />
      </mesh>
      <mesh position={[0, 4.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.5, 0.6, 8, 32]} />
        <meshStandardMaterial color="#dfe5ee" metalness={0.65} roughness={0.14} />
      </mesh>
      <mesh position={[0, 8.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.7, 0.04, 16, 64]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.08} />
      </mesh>
    </group>
  );
}

function FramedPainting({ position, rotation, textureUrl, fallbackColor }) {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const loader = new THREE.TextureLoader();
    
    loader.load(
      textureUrl,
      (tex) => {
        if (isMounted) {
          tex.colorSpace = THREE.SRGBColorSpace;
          setTexture(tex);
        }
      },
      undefined,
      (err) => console.log("Aguardando imagem: ", textureUrl)
    );

    return () => {
      isMounted = false;
    };
  }, [textureUrl]);

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, -0.03]} castShadow>
        <boxGeometry args={[2.65, 3.85, 0.08]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.08} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[2.28, 3.48]} />
        {/* Renderiza a pintura se carregada, senão fica a cor sólida de fundo */}
        {texture ? (
          <meshBasicMaterial map={texture} toneMapped={false} />
        ) : (
          <meshBasicMaterial color={fallbackColor} />
        )}
      </mesh>
    </group>
  );
}

function EnergyCore({ onToggleCards, cardsVisible }) {
  const coreRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y += cardsVisible ? 0.045 : 0.012;
      coreRef.current.position.y = 1.15 + Math.sin(t * 2) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * (cardsVisible ? 1.8 : 0.7);
    }
  });

  return (
    <group>
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[3.6, 4.1, 0.2, 64]} />
        <meshStandardMaterial color="#050505" metalness={1} roughness={0.08} />
      </mesh>
      <mesh position={[0, 0.3, 0]} receiveShadow>
        <cylinderGeometry args={[2.25, 2.7, 0.18, 64]} />
        <meshStandardMaterial color="#0a0a0a" metalness={1} roughness={0.06} />
      </mesh>
      <mesh ref={ringRef} position={[0, 0.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.28, 0.04, 16, 80]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.08} emissive={GOLD} emissiveIntensity={cardsVisible ? 0.35 : 0.1} />
      </mesh>
      <Float speed={2} rotationIntensity={0.45} floatIntensity={0.32}>
        <mesh
          ref={coreRef}
          position={[0, 1.15, 0]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            onToggleCards?.();
          }}
        >
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial color={GOLD} emissive={cardsVisible ? "#ff2a2a" : GOLD} emissiveIntensity={cardsVisible ? 1.8 : 0.55} metalness={1} roughness={0.04} />
        </mesh>
      </Float>
    </group>
  );
}

export default function GrandTemple({ onToggleCards, cardsVisible }) {
  const pillarPositions = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => {
      const angle = (i / 10) * Math.PI * 2;
      return [Math.cos(angle) * TEMPLE_RADIUS, 0, Math.sin(angle) * TEMPLE_RADIUS, angle];
    }).filter(([, , , angle]) => {
      const entranceCenter = 0;
      const entranceWidth = 0.56;
      const normalized = Math.atan2(Math.sin(angle - entranceCenter), Math.cos(angle - entranceCenter));
      return Math.abs(normalized) > entranceWidth;
    });
  }, []);

  const frames = useMemo(() => {
    const urls = [
      "/frames/buda.jpg",
      "/frames/jesus.jpg",
      "/frames/shiva.jpg",
      "/frames/jesus.jpg",
      "/frames/buda.jpg"
    ];
    const fallbacks = ["#6b4e12", "#444444", "#6b4e12", "#444444", "#6b4e12"];

    return [0, 1, 2, 3, 4].map((i) => {
      const angle = ((i + 1.5) / 6) * Math.PI * 2;
      const x = Math.cos(angle) * (WALL_RADIUS - 0.2);
      const z = Math.sin(angle) * (WALL_RADIUS - 0.2);
      return {
        position: [x, 4.2, z],
        rotation: [0, -angle + Math.PI / 2, 0],
        textureUrl: urls[i],
        fallbackColor: fallbacks[i]
      };
    });
  }, []);

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[160, 160]} />
        <MeshReflectorMaterial resolution={1024} mirror={1} mixStrength={30} color="#050505" metalness={1} roughness={0} />
      </mesh>

      <EnergyCore onToggleCards={onToggleCards} cardsVisible={cardsVisible} />

      {pillarPositions.map(([x, y, z], i) => (
        <Pillar key={i} position={[x, y, z]} />
      ))}

      <mesh position={[0, 4.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[WALL_RADIUS, WALL_RADIUS, 8.8, 72, 1, true, Math.PI / 4, Math.PI * 1.5]} />
        <meshStandardMaterial color={GRAPHITE} side={THREE.DoubleSide} metalness={0.82} roughness={0.18} />
      </mesh>

      {frames.map((frame, i) => (
        <FramedPainting key={i} {...frame} />
      ))}

      <group position={[0, 8.3, 0]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <sphereGeometry args={[11, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#b28a00" metalness={1} roughness={0.1} side={THREE.BackSide} />
        </mesh>
        <mesh rotation-x={Math.PI / 2}>
          <torusGeometry args={[11, 0.52, 18, 100]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.08} emissive={GOLD} emissiveIntensity={0.08} />
        </mesh>
      </group>
    </group>
  );
}
