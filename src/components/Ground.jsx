import { MeshReflectorMaterial } from "@react-three/drei";

export default function Ground() {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}>
      <planeGeometry args={[50, 50]} />
      <MeshReflectorMaterial
        blur={[400, 100]}
        resolution={2048}
        mixBlur={1}
        mixStrength={30}
        roughness={0.2}
        depthScale={1}
        color="#050505"
        metalness={1}
      />
    </mesh>
  );
}
