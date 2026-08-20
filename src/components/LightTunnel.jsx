import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import "./LightTunnel.css";

function TunnelLines({
  cableColor = "#A855F7",
  cableCount = 20,
  speed = 0.1,
  flowDirection = "outward",
  thickness = 0.35,
  glow = 1,
  mouseInteraction = true,
  mouseStrength = 0.1,
}) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const direction = flowDirection === "outward" ? 1 : -1;

    groupRef.current.rotation.z += delta * speed * direction;

    if (mouseInteraction) {
      const targetX = state.pointer.y * mouseStrength;
      const targetY = state.pointer.x * mouseStrength;

      groupRef.current.rotation.x +=
        (targetX - groupRef.current.rotation.x) * 0.03;

      groupRef.current.rotation.y +=
        (targetY - groupRef.current.rotation.y) * 0.03;
    }
  });

  const lines = [];

  for (let i = 0; i < cableCount; i++) {
    const angle = (i / cableCount) * Math.PI * 2;

    const radius = 0.5;

    const points = [];

    for (let j = 0; j < 80; j++) {
      const z = (j / 79) * 18 - 9;

      const wave = Math.sin(j * 0.25 + i) * 0.15;

      const x =
        Math.cos(angle) * (radius + wave) * (1 + Math.abs(z) * 0.08);

      const y =
        Math.sin(angle) * (radius + wave) * (1 + Math.abs(z) * 0.08);

      points.push(new THREE.Vector3(x, y, z));
    }

    const curve = new THREE.CatmullRomCurve3(points);

    lines.push(
      <mesh key={i}>
        <tubeGeometry
          args={[curve, 100, thickness * 0.025, 8, false]}
        />

        <meshBasicMaterial
          color={cableColor}
          transparent
          opacity={0.7 * glow}
        />
      </mesh>
    );
  }

  return <group ref={groupRef}>{lines}</group>;
}

function LightTunnel({
  cableColor = "#A855F7",
  pulseColor = "#A855F7",
  tunnelColor = "#5227FF",
  tunnelOpacity = 0,
  speed = 0.1,
  flowDirection = "outward",
  pulseSpeed = 2,
  pulseLength = 0.28,
  pulseBlend = 1,
  pulseWidth = 1,
  cableCount = 20,
  thickness = 0.35,
  rimWidth = 0.15,
  waviness = 0.3,
  sway = 0.5,
  size = 1,
  centerX = 0,
  centerY = 0,
  glow = 1,
  fadeNear = 0.5,
  fadeFar = 2,
  brightness = 1,
  colorVariance = true,
  grain = true,
  grainIntensity = 0.05,
  opacity = 1,
  mouseInteraction = true,
  mouseStrength = 0.1,
}) {
  return (
    <div className="light-tunnel">
      <Canvas
        camera={{
          position: [0, 0, 8],
          fov: 70,
        }}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <color attach="background" args={["#05000d"]} />

        <group
          scale={size}
          position={[centerX, centerY, 0]}
        >
          <TunnelLines
            cableColor={cableColor}
            cableCount={cableCount}
            speed={speed}
            flowDirection={flowDirection}
            thickness={thickness}
            glow={glow * brightness}
            mouseInteraction={mouseInteraction}
            mouseStrength={mouseStrength}
          />
        </group>
      </Canvas>
    </div>
  );
}

export default LightTunnel;