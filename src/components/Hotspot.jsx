import React, { useState } from "react";
import { Html } from "@react-three/drei";

const Hotspot = ({ position, text, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
      {/* Asosiy sharcha - YASHIL */}
      <mesh
        onClick={onClick}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "default";
        }}
        scale={hovered ? 1.3 : 1}
      >
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial
          color={hovered ? "#00ff00" : "#00ff88"} // Yashil ranglar
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Tashqi halqa - YASHIL NEON */}
      <mesh scale={[1.5, 1.5, 1.5]}>
        <ringGeometry args={[0.7, 0.85, 32]} />
        <meshBasicMaterial
          color="#00ff88"
          side={2}
          transparent
          opacity={hovered ? 0.8 : 0.6}
        />
      </mesh>

      {/* Pulsatsiya halqasi */}
      {hovered && (
        <mesh scale={[2, 2, 2]}>
          <ringGeometry args={[0.9, 1, 32]} />
          <meshBasicMaterial
            color="#00ff00"
            side={2}
            transparent
            opacity={0.4}
          />
        </mesh>
      )}

      {/* Yozuv */}
      <Html position={[0, 1.5, 0]} center distanceFactor={10}>
        <div
          className="hotspot-label"
          style={{
            opacity: hovered ? 1 : 0,
            transition: "0.3s",
            background: "rgba(0, 255, 136, 0.2)",
            border: "1px solid rgba(0, 255, 136, 0.5)",
            boxShadow: "0 0 15px rgba(0, 255, 136, 0.3)",
          }}
        >
          {text}
        </div>
      </Html>
    </group>
  );
};

export default Hotspot;
