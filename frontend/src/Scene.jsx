import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Transformer from "./Transformer";

export default function Scene({ status }) {
  return (
    <Canvas camera={{ position: [0, 3, 8], fov: 50 }}>
      <color attach="background" args={["#e0e0e0"]} /> {/* light background */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} />
      <Suspense fallback={null}>
        <Transformer status={status} position={[0, 0, 0]} />
      </Suspense>
      <OrbitControls />
    </Canvas>
  );
}
