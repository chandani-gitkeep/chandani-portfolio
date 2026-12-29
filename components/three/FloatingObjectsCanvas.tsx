"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface SafeRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface FloatingSpec {
  id: string;
  shape: "torus" | "cube" | "octa" | "capsule";
  color: string;
  side: -1 | 1;
  gutterFraction: number;
  baseY: number;
  z: number;
  scale: number;
  baseOpacity: number;
  speed: number;
  parallax: number;
  rotSpeed: [number, number, number];
}

// Keep decorative geometry smaller, translucent, and anchored to outer viewport gutters.
const ITEMS: FloatingSpec[] = [
  {
    id: "c-torus-l1",
    shape: "torus",
    color: "#1d2bff",
    side: -1,
    gutterFraction: 0.91,
    baseY: -2.4,
    z: -2.0,
    scale: 0.24,
    baseOpacity: 0.44,
    speed: 0.72,
    parallax: 3.4,
    rotSpeed: [0.3, 0.45, 0.18],
  },
  {
    id: "o-torus-l2",
    shape: "torus",
    color: "#ff5a1f",
    side: -1,
    gutterFraction: 0.89,
    baseY: 2.3,
    z: -2.2,
    scale: 0.22,
    baseOpacity: 0.44,
    speed: 0.68,
    parallax: 4.8,
    rotSpeed: [0.35, 0.2, 0.3],
  },
  {
    id: "w-cube-l3",
    shape: "cube",
    color: "#fbf9f4",
    side: -1,
    gutterFraction: 0.92,
    baseY: 0.1,
    z: -2.1,
    scale: 0.24,
    baseOpacity: 0.68,
    speed: 0.6,
    parallax: 5.6,
    rotSpeed: [0.25, 0.35, 0.15],
  },
  {
    id: "c-octa-l4",
    shape: "octa",
    color: "#1d2bff",
    side: -1,
    gutterFraction: 0.9,
    baseY: 3.7,
    z: -2.4,
    scale: 0.2,
    baseOpacity: 0.4,
    speed: 0.8,
    parallax: 6.2,
    rotSpeed: [0.3, 0.4, 0.2],
  },
  {
    id: "o-cube-r1",
    shape: "cube",
    color: "#ff5a1f",
    side: 1,
    gutterFraction: 0.91,
    baseY: -2.6,
    z: -2.0,
    scale: 0.23,
    baseOpacity: 0.42,
    speed: 0.7,
    parallax: 4.4,
    rotSpeed: [0.38, 0.28, 0.2],
  },
  {
    id: "o-cap-r2",
    shape: "capsule",
    color: "#ff5a1f",
    side: 1,
    gutterFraction: 0.9,
    baseY: 2.1,
    z: -2.1,
    scale: 0.2,
    baseOpacity: 0.42,
    speed: 0.78,
    parallax: 5.2,
    rotSpeed: [0.26, 0.24, 0.38],
  },
  {
    id: "w-torus-r3",
    shape: "torus",
    color: "#fbf9f4",
    side: 1,
    gutterFraction: 0.92,
    baseY: -0.3,
    z: -2.3,
    scale: 0.24,
    baseOpacity: 0.65,
    speed: 0.62,
    parallax: 5.9,
    rotSpeed: [0.2, 0.35, 0.25],
  },
  {
    id: "c-cap-r4",
    shape: "capsule",
    color: "#1d2bff",
    side: 1,
    gutterFraction: 0.89,
    baseY: 3.6,
    z: -2.2,
    scale: 0.19,
    baseOpacity: 0.4,
    speed: 0.82,
    parallax: 6.4,
    rotSpeed: [0.24, 0.42, 0.28],
  },
];

const SAFE_ZONE_PADDING_PX = 24;
const NAVBAR_CLEARANCE_PX = 84;
const TAN_HALF_FOV = Math.tan(THREE.MathUtils.degToRad(36 / 2));

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function minClearanceToSafeRects(
  px: number,
  py: number,
  radiusPx: number,
  rects: SafeRect[]
): { clearance: number; pushDirX: number } {
  let minDist = Infinity;
  let pushDirX = 0;

  // Keep below the fixed top navigation bar
  const navDist = py - radiusPx - NAVBAR_CLEARANCE_PX;
  if (navDist < minDist) {
    minDist = navDist;
  }

  for (let i = 0; i < rects.length; i++) {
    const r = rects[i];
    const left = r.left - SAFE_ZONE_PADDING_PX;
    const right = r.right + SAFE_ZONE_PADDING_PX;
    const top = r.top - SAFE_ZONE_PADDING_PX;
    const bottom = r.bottom + SAFE_ZONE_PADDING_PX;

    const clampedX = Math.max(left, Math.min(px, right));
    const clampedY = Math.max(top, Math.min(py, bottom));
    const dx = px - clampedX;
    const dy = py - clampedY;
    const outsideDist = Math.hypot(dx, dy);

    let signedDist: number;
    if (outsideDist > 0) {
      signedDist = outsideDist - radiusPx;
    } else {
      // Inside expanded safe rect: compute negative penetration depth
      const penLeft = px - left;
      const penRight = right - px;
      const penTop = py - top;
      const penBottom = bottom - py;
      signedDist = -Math.min(penLeft, penRight, penTop, penBottom) - radiusPx;
    }

    if (signedDist < minDist) {
      minDist = signedDist;
      const rectCenterX = (left + right) * 0.5;
      pushDirX = px >= rectCenterX ? 1 : -1;
    }
  }

  return { clearance: minDist, pushDirX };
}

function FloatingMesh({
  spec,
  reducedMotion,
  safeRectsRef,
}: {
  spec: FloatingSpec;
  reducedMotion: boolean;
  safeRectsRef: React.MutableRefObject<SafeRect[]>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const currentOffsetX = useRef(0);
  const currentOpacity = useRef(0);
  const { camera } = useThree();

  useFrame(({ clock }, delta) => {
    const group = groupRef.current;
    const mat = materialRef.current;
    if (!group || !mat) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const aspect = vw / Math.max(1, vh);
    const camZ = (camera as THREE.PerspectiveCamera).position.z;
    const halfH = (camZ - spec.z) * TAN_HALF_FOV;
    const halfW = halfH * aspect;

    const t = clock.getElapsedTime();
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const scrollProg = window.scrollY / maxScroll;

    const anchorX = spec.side * halfW * spec.gutterFraction;
    const driftX = reducedMotion
      ? 0
      : Math.sin(t * 0.35 * spec.speed + spec.baseY) * 0.08;
    const driftY = reducedMotion
      ? 0
      : Math.cos(t * 0.45 * spec.speed + spec.gutterFraction * 5) * 0.1;

    const offsetY = ((scrollProg * spec.parallax) % 8.4) - (spec.parallax > 4.5 ? 1.4 : 0);
    const wrappedY = ((spec.baseY + offsetY + 4.5) % 9.0) - 4.5;
    const targetY = wrappedY + driftY;

    const pxPerWorldX = vw / (2 * halfW);
    const pxPerWorldY = vh / (2 * halfH);
    const radiusPx = spec.scale * 1.15 * pxPerWorldY;

    const basePx = (0.5 + (anchorX + driftX) / (2 * halfW)) * vw;
    const basePy = (0.5 - targetY / (2 * halfH)) * vh;

    const { clearance, pushDirX } = minClearanceToSafeRects(
      basePx,
      basePy,
      radiusPx,
      safeRectsRef.current
    );

    // Gently steer outward into empty margin if approaching a content zone
    let targetPushX = 0;
    if (clearance < 28) {
      const steerDir = pushDirX !== 0 ? pushDirX : spec.side;
      const neededPx = Math.min(48, 28 - clearance);
      targetPushX = (steerDir * neededPx) / pxPerWorldX;
    }

    const dt = Math.min(delta, 0.05);
    currentOffsetX.current = THREE.MathUtils.damp(
      currentOffsetX.current,
      targetPushX,
      6,
      dt
    );

    const maxBoundX = Math.max(0.2, halfW - spec.scale * 1.35);
    const finalX = THREE.MathUtils.clamp(
      anchorX + driftX + currentOffsetX.current,
      -maxBoundX,
      maxBoundX
    );

    const finalPx = (0.5 + finalX / (2 * halfW)) * vw;
    const finalCheck = minClearanceToSafeRects(
      finalPx,
      basePy,
      radiusPx,
      safeRectsRef.current
    );

    // Fade smoothly to 0 whenever no unobstructed whitespace is available
    const visibilityFactor = smoothstep(2, 26, finalCheck.clearance);
    const targetOpacity = spec.baseOpacity * visibilityFactor;
    currentOpacity.current = THREE.MathUtils.damp(
      currentOpacity.current,
      targetOpacity,
      8,
      dt
    );

    group.visible = currentOpacity.current > 0.015;
    mat.opacity = currentOpacity.current;

    if (!group.visible) return;

    group.position.set(finalX, targetY, spec.z);
    if (!reducedMotion) {
      group.rotation.x = t * spec.rotSpeed[0] + scrollProg * 2.2;
      group.rotation.y = t * spec.rotSpeed[1] + scrollProg * 3.0;
      group.rotation.z = t * spec.rotSpeed[2];
    }
  });

  return (
    <group ref={groupRef} scale={spec.scale}>
      {spec.shape === "torus" && (
        <mesh>
          <torusGeometry args={[0.72, 0.28, 18, 36]} />
          <meshStandardMaterial
            ref={materialRef}
            color={spec.color}
            roughness={0.4}
            metalness={0.05}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      )}
      {spec.shape === "cube" && (
        <RoundedBox args={[1, 1, 1]} radius={0.18} smoothness={4}>
          <meshStandardMaterial
            ref={materialRef}
            color={spec.color}
            roughness={0.42}
            metalness={0.04}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </RoundedBox>
      )}
      {spec.shape === "octa" && (
        <mesh>
          <octahedronGeometry args={[0.78, 0]} />
          <meshStandardMaterial
            ref={materialRef}
            color={spec.color}
            roughness={0.36}
            metalness={0.08}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      )}
      {spec.shape === "capsule" && (
        <mesh>
          <capsuleGeometry args={[0.32, 0.85, 10, 18]} />
          <meshStandardMaterial
            ref={materialRef}
            color={spec.color}
            roughness={0.4}
            metalness={0.04}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}

function AmbientParticles({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  // Confine subtle dots to outer left/right edges so they never drift across body copy
  const positions = useMemo(() => {
    const count = 24;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const seed = (i + 1) * 9301 + 49297;
      const side = i % 2 === 0 ? -1 : 1;
      const gutterSpread = ((seed % 100) / 100) * 1.6;
      arr[i * 3] = side * (6.7 + gutterSpread);
      arr[i * 3 + 1] = ((((seed * 7) % 233) / 233) - 0.5) * 8.4;
      arr[i * 3 + 2] = -2.6 - ((i % 4) * 0.35);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.25) * 0.15;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.042} color="#1d2bff" transparent opacity={0.16} sizeAttenuation />
    </points>
  );
}

export default function FloatingObjectsCanvas() {
  const safeRectsRef = useRef<SafeRect[]>([]);
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    let rafId = 0;

    const measureSafeZones = () => {
      rafId = 0;
      const nodes = document.querySelectorAll("[data-safe-zone]");
      const rects: SafeRect[] = [];
      const vh = window.innerHeight;
      for (let i = 0; i < nodes.length; i++) {
        const r = nodes[i].getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        if (r.bottom < -60 || r.top > vh + 60) continue;
        rects.push({
          left: r.left,
          top: r.top,
          right: r.right,
          bottom: r.bottom,
        });
      }
      safeRectsRef.current = rects;
    };

    const scheduleMeasure = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measureSafeZones);
    };

    measureSafeZones();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });

    const observer = new MutationObserver(scheduleMeasure);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: false,
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] hidden xl:block"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 12.5], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.35} color="#fffdf8" />
        <directionalLight position={[6, 8, 9]} intensity={1.45} color="#fffaf0" />
        <directionalLight position={[-6, -3, 5]} intensity={0.55} color="#1d2bff" />

        {ITEMS.map((spec) => (
          <FloatingMesh
            key={spec.id}
            spec={spec}
            reducedMotion={reducedMotion}
            safeRectsRef={safeRectsRef}
          />
        ))}
        <AmbientParticles reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
