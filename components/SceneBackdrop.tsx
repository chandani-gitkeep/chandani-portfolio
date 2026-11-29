"use client";

import React from "react";
import dynamic from "next/dynamic";
import { WebGLErrorBoundary, useWebGLSupport } from "./WebGLErrorBoundary";

const FloatingObjectsCanvas = dynamic(
  () => import("./three/FloatingObjectsCanvas"),
  { ssr: false }
);

export function SceneBackdrop() {
  const webglSupported = useWebGLSupport();

  if (!webglSupported) return null;

  return (
    <WebGLErrorBoundary fallback={null}>
      <FloatingObjectsCanvas />
    </WebGLErrorBoundary>
  );
}
