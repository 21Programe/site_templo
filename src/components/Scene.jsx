import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, Stars, Environment, Sparkles } from "@react-three/drei";
import CameraRig from "./CameraRig";
import GrandTemple from "./GrandTemple";
import Card3D from "./Card3D";
import { modules } from "../data/modules";

export default function Scene({ cardsVisible, activeId, setActiveId, setCardsVisible, panelOpen }) {
  // Arco mais fechado no eixo X para caber perfeitamente no monitor
  const layout = {
    core: [-4.0, 2.5, 1.8],
    code: [-2.0, 2.5, 2.4],
    pentest: [0, 2.5, 2.6],
    aurora: [2.0, 2.5, 2.4],
    contact: [4.0, 2.5, 1.8],
  };

  return (
    <Canvas dpr={[1, 2]} shadows gl={{ antialias: true }}>
      <color attach="background" args={["#010103"]} />
      <fog attach="fog" args={["#010103", 6, 26]} />

      <PerspectiveCamera makeDefault position={[0, 3.55, 8.5]} fov={65} />

      <ambientLight intensity={0.9} />
      <hemisphereLight intensity={1.0} groundColor="#111111" color="#dbe7ff" />
      <directionalLight position={[6, 12, 6]} intensity={2.1} castShadow />
      <pointLight position={[0, 5, 0]} intensity={cardsVisible ? 95 : 36} color="#ffffff" />
      <pointLight position={[0, 2, 4]} intensity={24} color="#ffd700" />
      <pointLight position={[0, 3, -4]} intensity={14} color="#ffcc66" />

      <Stars radius={50} count={1800} factor={4} fade />
      <Sparkles count={cardsVisible ? 160 : 38} scale={[12, 8, 12]} size={2} speed={0.4} position={[0, 4, 0]} />
      <Environment preset="night" />

      <GrandTemple
        onToggleCards={() => {
          setCardsVisible((v) => !v);
          if (cardsVisible) setActiveId(null);
        }}
        cardsVisible={cardsVisible}
      />

      {modules.map((module) => (
        <Card3D
          key={module.id}
          module={module}
          position={layout[module.id]}
          visible={cardsVisible}
          isActive={activeId === module.id}
          onSelect={() => setActiveId(module.id)}
        />
      ))}

      <CameraRig cardsVisible={cardsVisible} panelOpen={panelOpen} />
    </Canvas>
  );
}
