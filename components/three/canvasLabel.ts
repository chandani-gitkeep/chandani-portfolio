import * as THREE from "three";

const textureCache = new Map<string, THREE.CanvasTexture>();

export function getKeycapTexture(
  label: string,
  active = false
): THREE.CanvasTexture {
  const key = `keycap:${label}:${active ? "1" : "0"}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = active ? "#1d2bff" : "#fbf9f4";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle inner highlight border
    ctx.strokeStyle = active ? "rgba(255,255,255,0.28)" : "rgba(18,18,16,0.08)";
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

    ctx.fillStyle = active ? "#ffffff" : "#121210";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Handle multi-word labels neatly on 2 lines if needed
    const words = label.split(" ");
    if (label.length > 12 && words.length >= 2) {
      const mid = Math.ceil(words.length / 2);
      const line1 = words.slice(0, mid).join(" ");
      const line2 = words.slice(mid).join(" ");
      ctx.font = "700 42px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(line1, canvas.width / 2, canvas.height / 2 - 26, 460);
      ctx.font = "600 34px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = active ? "#dfe2ff" : "#4a4841";
      ctx.fillText(line2, canvas.width / 2, canvas.height / 2 + 26, 460);
    } else {
      ctx.font = "700 48px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(label, canvas.width / 2, canvas.height / 2, 460);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  textureCache.set(key, texture);
  return texture;
}

export function getSlabLabelTexture(
  label: string,
  active = false
): THREE.CanvasTexture {
  const key = `slab:${label}:${active ? "1" : "0"}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = active ? "#f5f4ff" : "#fbf9f4";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = active ? "#1d2bff" : "#121210";
    ctx.font = "700 50px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 42, canvas.height / 2, canvas.width - 84);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  textureCache.set(key, texture);
  return texture;
}
