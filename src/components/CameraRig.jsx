import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const target = new THREE.Vector3();
const lookTarget = new THREE.Vector3(0, 2.4, 0);

export default function CameraRig({ cardsVisible, panelOpen }) {
  useFrame((state) => {
    const mx = state.mouse.x;
    const my = state.mouse.y;

    // Aumentado para o mouse conseguir "virar o rosto" e alcançar as pontas
    const desiredX = mx * (panelOpen ? 1.5 : 2.8);
    const desiredY = 3.5 + my * 0.5;
    
    // Distância ideal: Afasta a câmera o suficiente para caber todos, sem ficar pequeno
    const desiredZ = cardsVisible ? 7.8 : 8.5;

    target.set(desiredX, desiredY, desiredZ);
    state.camera.position.lerp(target, 0.055);
    state.camera.lookAt(lookTarget);
  });

  return null;
}
