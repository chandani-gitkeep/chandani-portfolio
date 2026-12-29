"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, createPortal, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface FloatingSpec {
  id: string;
  shape: "torus" | "cube" | "octa" | "capsule";
  color: string;
  position: [number, number, number];
  scale: number;
  speed: number;
  parallax: number;
  rotSpeed: [number, number, number];
}

// Original free-floating 3D objects, colors, sizes, density, and parallax trajectories
const ITEMS: FloatingSpec[] = [
  { id: "c-torus-1", shape: "torus", color: "#1d2bff", position: [-6.6, -2.5, -1.6], scale: 0.46, speed: 0.8, parallax: 3.6, rotSpeed: [0.35, 0.55, 0.2] },
  { id: "w-cube-1", shape: "cube", color: "#fbf9f4", position: [-2.8, -3.4, -1.4], scale: 0.44, speed: 0.65, parallax: 2.8, rotSpeed: [0.3, 0.4, 0.15] },
  { id: "w-octa-1", shape: "octa", color: "#e9e4d8", position: [-0.2, -1.4, -1.8], scale: 0.25, speed: 1.0, parallax: 4.1, rotSpeed: [0.5, 0.35, 0.4] },
  { id: "o-torus-2", shape: "torus", color: "#ff5a1f", position: [-5.8, 3.1, -2.0], scale: 0.36, speed: 0.7, parallax: 5.2, rotSpeed: [0.4, 0.2, 0.35] },
  { id: "c-cap-1", shape: "capsule", color: "#1d2bff", position: [0.8, 3.3, -1.8], scale: 0.3, speed: 0.9, parallax: 6.1, rotSpeed: [0.25, 0.5, 0.3] },
  { id: "o-cube-2", shape: "cube", color: "#ff5a1f", position: [6.2, -2.9, -1.8], scale: 0.38, speed: 0.75, parallax: 5.5, rotSpeed: [0.45, 0.3, 0.2] },
  { id: "c-octa-2", shape: "octa", color: "#1d2bff", position: [-6.4, 1.1, -1.6], scale: 0.36, speed: 0.6, parallax: 6.8, rotSpeed: [0.35, 0.45, 0.15] },
  { id: "o-cap-2", shape: "capsule", color: "#ff5a1f", position: [5.9, 2.5, -1.8], scale: 0.32, speed: 0.85, parallax: 4.7, rotSpeed: [0.3, 0.25, 0.45] },
  { id: "w-torus-3", shape: "torus", color: "#fbf9f4", position: [2.6, -3.5, -2.0], scale: 0.4, speed: 0.6, parallax: 4.9, rotSpeed: [0.2, 0.4, 0.3] },
  { id: "c-cube-3", shape: "cube", color: "#1d2bff", position: [-0.9, 3.7, -2.4], scale: 0.34, speed: 0.7, parallax: 7.4, rotSpeed: [0.3, 0.5, 0.2] },
  { id: "o-octa-3", shape: "octa", color: "#ff5a1f", position: [6.6, 0.4, -1.8], scale: 0.32, speed: 0.95, parallax: 6.2, rotSpeed: [0.4, 0.3, 0.5] },
  { id: "w-cap-3", shape: "capsule", color: "#fbf9f4", position: [-3.9, -0.8, -2.2], scale: 0.28, speed: 0.8, parallax: 5.8, rotSpeed: [0.2, 0.35, 0.4] },
];

const MAX_RECTS = 32;

const QUAD_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// 9-tap separable Gaussian blur operating on premultiplied RGBA
const BLUR_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform sampler2D uTexture;
  uniform vec2 uTexelStep;
  varying vec2 vUv;

  void main() {
    vec4 sum = texture2D(uTexture, vUv) * 0.16332;
    sum += texture2D(uTexture, vUv + uTexelStep * 1.0) * 0.15312;
    sum += texture2D(uTexture, vUv - uTexelStep * 1.0) * 0.15312;
    sum += texture2D(uTexture, vUv + uTexelStep * 2.0) * 0.12604;
    sum += texture2D(uTexture, vUv - uTexelStep * 2.0) * 0.12604;
    sum += texture2D(uTexture, vUv + uTexelStep * 3.0) * 0.09106;
    sum += texture2D(uTexture, vUv - uTexelStep * 3.0) * 0.09106;
    sum += texture2D(uTexture, vUv + uTexelStep * 4.0) * 0.04812;
    sum += texture2D(uTexture, vUv - uTexelStep * 4.0) * 0.04812;
    gl_FragColor = sum;
  }
`;

// Localized SDF-feathered compositor: blurs & dims only fragments behind/near content rects
const COMPOSITE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform sampler2D uSharpTex;
  uniform sampler2D uBlurTex;
  uniform vec2 uResolution;
  uniform vec4 uRects[${MAX_RECTS}];
  uniform int uRectCount;
  varying vec2 vUv;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    vec2 fragPx = vUv * uResolution;
    float minDist = 1e5;

    for (int i = 0; i < ${MAX_RECTS}; i++) {
      if (i >= uRectCount) break;
      vec4 rect = uRects[i];
      float radius = min(16.0, min(rect.z, rect.w));
      float d = sdRoundedBox(fragPx - rect.xy, rect.zw, radius);
      minDist = min(minDist, d);
    }

    // Smooth feather between inside/near content (-8px) and open space (+36px)
    float blurFactor = uRectCount > 0 ? (1.0 - smoothstep(-8.0, 36.0, minDist)) : 0.0;

    vec4 sharp = texture2D(uSharpTex, vUv);
    vec4 mixed = sharp;

    if (blurFactor > 0.005) {
      vec4 blurred = texture2D(uBlurTex, vUv);
      mixed = mix(sharp, blurred, blurFactor);
    }

    float opacityScale = mix(1.0, 0.24, blurFactor);
    float outAlpha = mixed.a * opacityScale;
    if (outAlpha < 0.002) discard;

    vec3 straightRgb = mixed.rgb / max(mixed.a, 0.0001);
    gl_FragColor = vec4(straightRgb, outAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function FloatingMesh({
  spec,
  reducedMotion,
}: {
  spec: FloatingSpec;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const scrollProg = window.scrollY / maxScroll;

    const offsetY = ((scrollProg * spec.parallax) % 8.5) - (spec.parallax > 4 ? 1.5 : 0);
    const wrappedY = ((spec.position[1] + offsetY + 4.8) % 9.6) - 4.8;

    if (reducedMotion) {
      ref.current.position.set(spec.position[0], spec.position[1], spec.position[2]);
      return;
    }

    ref.current.position.set(
      spec.position[0] + Math.sin(t * 0.4 * spec.speed + spec.position[0]) * 0.14,
      wrappedY + Math.cos(t * 0.55 * spec.speed + spec.position[1]) * 0.14,
      spec.position[2]
    );
    ref.current.rotation.x = t * spec.rotSpeed[0] + scrollProg * 3.2;
    ref.current.rotation.y = t * spec.rotSpeed[1] + scrollProg * 4.5;
    ref.current.rotation.z = t * spec.rotSpeed[2];
  });

  return (
    <group ref={ref} scale={spec.scale}>
      {spec.shape === "torus" && (
        <mesh>
          <torusGeometry args={[0.72, 0.28, 20, 42]} />
          <meshStandardMaterial color={spec.color} roughness={0.35} metalness={0.08} />
        </mesh>
      )}
      {spec.shape === "cube" && (
        <RoundedBox args={[1, 1, 1]} radius={0.18} smoothness={4}>
          <meshStandardMaterial color={spec.color} roughness={0.38} metalness={0.06} />
        </RoundedBox>
      )}
      {spec.shape === "octa" && (
        <mesh>
          <octahedronGeometry args={[0.78, 0]} />
          <meshStandardMaterial color={spec.color} roughness={0.3} metalness={0.12} />
        </mesh>
      )}
      {spec.shape === "capsule" && (
        <mesh>
          <capsuleGeometry args={[0.32, 0.85, 10, 20]} />
          <meshStandardMaterial color={spec.color} roughness={0.35} metalness={0.06} />
        </mesh>
      )}
    </group>
  );
}

function AmbientParticles({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(42 * 3);
    for (let i = 0; i < 42; i++) {
      const seed = (i + 1) * 9301 + 49297;
      arr[i * 3] = (((seed % 233) / 233) - 0.5) * 16;
      arr[i * 3 + 1] = ((((seed * 7) % 233) / 233) - 0.5) * 10;
      arr[i * 3 + 2] = -2.5 - ((i % 5) * 0.4);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.025;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} color="#1d2bff" transparent opacity={0.32} sizeAttenuation />
    </points>
  );
}

function measureProtectedRects(outUniform: THREE.Vector4[]): number {
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  if (vh <= 0 || vw <= 0) return 0;

  let count = 0;
  const range = document.createRange();

  const pushRect = (left: number, top: number, right: number, bottom: number, padPx: number) => {
    if (count >= MAX_RECTS) return;
    const width = right - left;
    const height = bottom - top;
    if (width <= 0 || height <= 0) return;
    if (bottom + padPx < -40 || top - padPx > vh + 40) return;
    if (right + padPx < 0 || left - padPx > vw) return;

    const glBottom = vh - bottom;
    const glTop = vh - top;
    const cx = 0.5 * (left + right);
    const cy = 0.5 * (glBottom + glTop);
    const hw = 0.5 * width + padPx;
    const hh = 0.5 * height + padPx;

    outUniform[count].set(cx, cy, hw, hh);
    count++;
  };

  // 1. Fixed top navigation bar
  const navNodes = document.querySelectorAll("header nav");
  for (let i = 0; i < navNodes.length && count < MAX_RECTS; i++) {
    const r = navNodes[i].getBoundingClientRect();
    pushRect(r.left, r.top, r.right, r.bottom, 10);
  }

  // 2. Tight text blocks (headings, paragraphs, eyebrow tags) outside opaque cards
  const textNodes = document.querySelectorAll(
    "main h1, main h2, main h3, main p, main .eyebrow-tag"
  );
  for (let i = 0; i < textNodes.length && count < MAX_RECTS; i++) {
    const el = textNodes[i];
    if (el.closest(".paper-card")) continue;
    const box = el.getBoundingClientRect();
    if (box.width <= 0 || box.height <= 0 || box.bottom < -40 || box.top > vh + 40) {
      continue;
    }
    range.selectNodeContents(el);
    const glyphRect = range.getBoundingClientRect();
    if (glyphRect.width > 0 && glyphRect.height > 0) {
      pushRect(glyphRect.left, glyphRect.top, glyphRect.right, glyphRect.bottom, 12);
    } else {
      pushRect(box.left, box.top, box.right, box.bottom, 12);
    }
  }

  // 3. Opaque paper cards, terminal, buttons, interactive pills, and 3D stage zones
  const boxNodes = document.querySelectorAll(
    "main .paper-card, [data-blur-zone]"
  );
  for (let i = 0; i < boxNodes.length && count < MAX_RECTS; i++) {
    const r = boxNodes[i].getBoundingClientRect();
    pushRect(r.left, r.top, r.right, r.bottom, 10);
  }

  return count;
}

function LocalizedBlurScene({ reducedMotion }: { reducedMotion: boolean }) {
  const { gl, camera, size } = useThree();

  const contentScene = useMemo(() => new THREE.Scene(), []);
  const postScene = useMemo(() => new THREE.Scene(), []);
  const postCamera = useMemo(
    () => new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1),
    []
  );

  const rectUniforms = useMemo(
    () => Array.from({ length: MAX_RECTS }, () => new THREE.Vector4(0, 0, 0, 0)),
    []
  );
  const rectCountRef = useRef(0);

  const blurHMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTexture: { value: null },
          uTexelStep: { value: new THREE.Vector2(1 / 512, 0) },
        },
        vertexShader: QUAD_VERTEX_SHADER,
        fragmentShader: BLUR_FRAGMENT_SHADER,
        depthTest: false,
        depthWrite: false,
      }),
    []
  );

  const blurVMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTexture: { value: null },
          uTexelStep: { value: new THREE.Vector2(0, 1 / 512) },
        },
        vertexShader: QUAD_VERTEX_SHADER,
        fragmentShader: BLUR_FRAGMENT_SHADER,
        depthTest: false,
        depthWrite: false,
      }),
    []
  );

  const compositeMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uSharpTex: { value: null },
          uBlurTex: { value: null },
          uResolution: { value: new THREE.Vector2(1440, 900) },
          uRects: { value: rectUniforms },
          uRectCount: { value: 0 },
        },
        vertexShader: QUAD_VERTEX_SHADER,
        fragmentShader: COMPOSITE_FRAGMENT_SHADER,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      }),
    [rectUniforms]
  );

  const postMesh = useMemo(() => {
    const geom = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geom, compositeMat);
    mesh.frustumCulled = false;
    postScene.add(mesh);
    return mesh;
  }, [compositeMat, postScene]);

  const targetsRef = useRef<{
    sharp: THREE.WebGLRenderTarget;
    temp: THREE.WebGLRenderTarget;
    blurred: THREE.WebGLRenderTarget;
    w: number;
    h: number;
  } | null>(null);

  useEffect(() => {
    const dpr = gl.getPixelRatio();
    const w = Math.max(1, Math.floor(size.width * dpr));
    const h = Math.max(1, Math.floor(size.height * dpr));
    const halfW = Math.max(1, Math.floor(w * 0.5));
    const halfH = Math.max(1, Math.floor(h * 0.5));
    const texType = gl.capabilities.isWebGL2
      ? THREE.HalfFloatType
      : THREE.UnsignedByteType;

    const prev = targetsRef.current;
    if (prev && prev.w === w && prev.h === h) return;
    prev?.sharp.dispose();
    prev?.temp.dispose();
    prev?.blurred.dispose();

    const sharp = new THREE.WebGLRenderTarget(w, h, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: texType,
      samples: gl.capabilities.isWebGL2 ? 4 : 0,
    });
    const temp = new THREE.WebGLRenderTarget(halfW, halfH, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: texType,
      depthBuffer: false,
    });
    const blurred = new THREE.WebGLRenderTarget(halfW, halfH, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: texType,
      depthBuffer: false,
    });

    targetsRef.current = { sharp, temp, blurred, w, h };

    blurHMat.uniforms.uTexture.value = sharp.texture;
    blurHMat.uniforms.uTexelStep.value.set(1.8 / halfW, 0);
    blurVMat.uniforms.uTexture.value = temp.texture;
    blurVMat.uniforms.uTexelStep.value.set(0, 1.8 / halfH);
    compositeMat.uniforms.uSharpTex.value = sharp.texture;
    compositeMat.uniforms.uBlurTex.value = blurred.texture;
    compositeMat.uniforms.uResolution.value.set(size.width, size.height);
  }, [gl, size.width, size.height, blurHMat, blurVMat, compositeMat]);

  useEffect(() => {
    return () => {
      targetsRef.current?.sharp.dispose();
      targetsRef.current?.temp.dispose();
      targetsRef.current?.blurred.dispose();
      postMesh.geometry.dispose();
      blurHMat.dispose();
      blurVMat.dispose();
      compositeMat.dispose();
    };
  }, [postMesh, blurHMat, blurVMat, compositeMat]);

  useEffect(() => {
    let rafId = 0;

    const refreshRects = () => {
      rafId = 0;
      rectCountRef.current = measureProtectedRects(rectUniforms);
      compositeMat.uniforms.uRectCount.value = rectCountRef.current;
    };

    const scheduleRefresh = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(refreshRects);
    };

    refreshRects();
    window.addEventListener("scroll", scheduleRefresh, { passive: true });
    window.addEventListener("resize", scheduleRefresh, { passive: true });

    const observer = new MutationObserver(scheduleRefresh);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: false,
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleRefresh);
      window.removeEventListener("resize", scheduleRefresh);
      observer.disconnect();
    };
  }, [rectUniforms, compositeMat]);

  useFrame(() => {
    const targets = targetsRef.current;
    if (!targets) return;

    const prevAutoClear = gl.autoClear;
    gl.autoClear = false;

    // 1. Render sharp floating 3D scene into offscreen MSAA render target
    gl.setRenderTarget(targets.sharp);
    gl.setClearColor(0x000000, 0);
    gl.clear();
    gl.render(contentScene, camera);

    // 2. Separable 2-pass half-res Gaussian blur (skipped if no rects are visible)
    if (rectCountRef.current > 0) {
      postMesh.material = blurHMat;
      gl.setRenderTarget(targets.temp);
      gl.clear();
      gl.render(postScene, postCamera);

      postMesh.material = blurVMat;
      gl.setRenderTarget(targets.blurred);
      gl.clear();
      gl.render(postScene, postCamera);
    }

    // 3. Composite sharp + localized SDF-feathered blur onto default canvas framebuffer
    postMesh.material = compositeMat;
    gl.setRenderTarget(null);
    gl.clear();
    gl.render(postScene, postCamera);

    gl.autoClear = prevAutoClear;
  }, 1);

  return createPortal(
    <>
      <ambientLight intensity={1.35} color="#fffdf8" />
      <directionalLight position={[6, 8, 9]} intensity={1.55} color="#fffaf0" />
      <directionalLight position={[-6, -3, 5]} intensity={0.65} color="#1d2bff" />

      {ITEMS.map((spec) => (
        <FloatingMesh key={spec.id} spec={spec} reducedMotion={reducedMotion} />
      ))}
      <AmbientParticles reducedMotion={reducedMotion} />
    </>,
    contentScene
  );
}

export default function FloatingObjectsCanvas() {
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] hidden lg:block"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 12.5], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <LocalizedBlurScene reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
