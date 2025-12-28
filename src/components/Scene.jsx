import React from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import Hotspot from "./Hotspot";
import { tourData } from "../data/store";

const Scene = ({ currentRoomId, onChangeRoom }) => {
  const room = tourData.rooms[currentRoomId];
  const texture = useTexture(room.img);

  texture.wrapS = THREE.RepeatWrapping;
  texture.repeat.x = -1;

  return (
    <group>
      <mesh>
        <sphereGeometry args={[500, 60, 40]} />
        <meshBasicMaterial map={texture} side={THREE.BackSide} />
      </mesh>

      {room.hotspots.map((spot, index) => (
        <Hotspot
          key={index}
          position={spot.position}
          text={spot.text}
          onClick={() => onChangeRoom(spot.to)}
        />
      ))}
    </group>
  );
};

export default Scene;
