import { useState } from "react";
import Scene from "./components/Scene";
import SidePanel from "./components/SidePanel";
import { modules } from "./data/modules";

export default function App() {
  const [cardsVisible, setCardsVisible] = useState(false);
  const [activeId, setActiveId] = useState(null);

  const activeModule = modules.find((m) => m.id === activeId) || null;
  const panelOpen = !!activeModule;

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        background: "radial-gradient(circle at center, #070b14 0%, #020202 78%)",
        overflow: "hidden",
      }}
    >
      <div style={{ flex: 1, minWidth: 0, height: "100vh" }}>
        <Scene
          cardsVisible={cardsVisible}
          activeId={activeId}
          setActiveId={setActiveId}
          setCardsVisible={setCardsVisible}
          panelOpen={panelOpen}
        />
      </div>

      {panelOpen && <SidePanel module={activeModule} onClose={() => setActiveId(null)} />}
    </div>
  );
}
