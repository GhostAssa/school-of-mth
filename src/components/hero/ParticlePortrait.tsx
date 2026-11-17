"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  GLYPHS,
  HALF_H,
  createGlyphAtlas,
  dissolveAt,
  figureOffset,
  isDesktopCanvas,
  type Particle,
} from "./particles";

type Props = {
  particles: Particle[];
  figureAspect: number;
  active: boolean;
  getScroll: () => number;
  onContextLost: () => void;
};

const vertexShader = /* glsl */ `
  attribute vec3 aBase;
  attribute float aLum;
  attribute float aEdge;
  attribute float aSeed;
  attribute float aGlyph;

  uniform float uTime;
  uniform float uDissolve;
  uniform float uPixelRatio;
  uniform float uScale;
  uniform vec2 uMouse;
  uniform float uMouseOn;

  varying float vDis;
  varying float vGlyph;
  varying float vSeed;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  vec3 curl(vec3 p, float t) {
    return vec3(
      sin(p.y * 3.1 + t * 0.3) + cos(p.z * 2.3 + t * 0.2),
      sin(p.z * 2.7 + t * 0.25) + cos(p.x * 3.3),
      sin(p.x * 2.9) + cos(p.y * 2.1 + t * 0.2)
    );
  }

  void main() {
    vec3 p = aBase;
    // gentle idle wobble
    p.xy += sin(uTime * 0.6 + aSeed * 6.2831) * 0.004;

    // dissolve: edges first, biased to the right shoulder and the top of the head
    float edgeness = 1.0 - smoothstep(0.0, 0.35, aEdge);
    float rightBias = smoothstep(-0.2, 0.9, aBase.x) * 0.35;
    float topBias = smoothstep(0.1, 1.0, aBase.y) * 0.3;
    float noise = (hash(aSeed * 91.7) - 0.5) * 0.24;
    float key = edgeness * 0.6 + rightBias + topBias + noise;
    float threshold = 1.0 - (uDissolve - 0.35) * 1.77;
    float amount = smoothstep(threshold - 0.25, threshold, key);

    // drift outward along a curl field, slightly up and to the right, up to ~0.6 units
    vec3 dir = normalize(vec3(0.7, 0.55, 0.0) + 0.8 * curl(aBase * 1.7 + aSeed, uTime * 0.35));
    p += dir * amount * 0.6 * (0.4 + 0.6 * hash(aSeed * 13.1));

    // cursor repel within radius 0.18
    vec2 d = p.xy - uMouse;
    float dist = length(d);
    float f = (1.0 - smoothstep(0.0, 0.18, dist)) * uMouseOn;
    p.xy += (d / max(dist, 1e-4)) * f * f * 0.12;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float size = mix(1.6, 2.6, aLum) * uPixelRatio * uScale * (1.0 - 0.45 * amount);
    gl_PointSize = aGlyph > 0.5 ? size * 4.0 : size;

    vDis = amount;
    vGlyph = aGlyph;
    vSeed = aSeed;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uBlue;
  uniform sampler2D uAtlas;
  uniform float uCells;

  varying float vDis;
  varying float vGlyph;
  varying float vSeed;

  void main() {
    vec2 uv = gl_PointCoord;
    float alpha;
    if (vGlyph > 0.5) {
      float cell = floor(fract(vSeed * 7.31) * uCells);
      alpha = texture2D(uAtlas, vec2((cell + uv.x) / uCells, 1.0 - uv.y)).a;
    } else {
      float d = length(uv - 0.5);
      if (d > 0.5) discard;
      alpha = 1.0 - smoothstep(0.32, 0.5, d);
    }
    vec3 col = mix(uInk, uBlue, smoothstep(0.0, 0.55, vDis));
    alpha *= 1.0 - smoothstep(0.75, 1.0, vDis);
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

function Points({ particles, figureAspect, getScroll }: Omit<Props, "active" | "onContextLost">) {
  const { size, camera, gl } = useThree();
  const group = useRef<THREE.Group>(null);
  const mouseTarget = useRef({ x: 0, y: 0, on: 0, nx: 0, ny: 0 });

  const geometry = useMemo(() => {
    const n = particles.length;
    const base = new Float32Array(n * 3);
    const lum = new Float32Array(n);
    const edge = new Float32Array(n);
    const seed = new Float32Array(n);
    const glyph = new Float32Array(n);
    particles.forEach((p, i) => {
      base[i * 3] = p.x;
      base[i * 3 + 1] = p.y;
      base[i * 3 + 2] = p.z;
      lum[i] = p.ink;
      edge[i] = p.edge;
      seed[i] = p.seed;
      glyph[i] = p.glyph;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(base, 3));
    g.setAttribute("aBase", new THREE.BufferAttribute(base, 3));
    g.setAttribute("aLum", new THREE.BufferAttribute(lum, 1));
    g.setAttribute("aEdge", new THREE.BufferAttribute(edge, 1));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    g.setAttribute("aGlyph", new THREE.BufferAttribute(glyph, 1));
    // Dissolved particles drift ~0.6 units; keep them from being frustum-culled.
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3);
    return g;
  }, [particles]);

  const material = useMemo(() => {
    const atlas = new THREE.CanvasTexture(createGlyphAtlas());
    atlas.minFilter = THREE.LinearFilter;
    atlas.generateMipmaps = false;
    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uTime: { value: 0 },
        uDissolve: { value: 0.35 },
        uPixelRatio: { value: 1 },
        uScale: { value: 1 },
        uMouse: { value: new THREE.Vector2(9, 9) },
        uMouseOn: { value: 0 },
        uInk: { value: new THREE.Color("#05070D") },
        uBlue: { value: new THREE.Color("#2F7BFF") },
        uAtlas: { value: atlas },
        uCells: { value: GLYPHS.length },
      },
    });
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      (material.uniforms.uAtlas.value as THREE.Texture).dispose();
      material.dispose();
    },
    [geometry, material],
  );

  // Fit the figure to the canvas height; keep the camera in world units.
  const offset = figureOffset(size.width / size.height, isDesktopCanvas(), figureAspect);
  useEffect(() => {
    const cam = camera as THREE.OrthographicCamera;
    cam.zoom = size.height / (HALF_H * 2);
    cam.updateProjectionMatrix();
    material.uniforms.uPixelRatio.value = gl.getPixelRatio();
    material.uniforms.uScale.value = Math.max(0.8, Math.min(1.8, size.height / 560));
  }, [size, camera, gl, material]);

  useEffect(() => {
    const el = gl.domElement;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      const m = mouseTarget.current;
      m.nx = Math.max(-1, Math.min(1, nx));
      m.ny = Math.max(-1, Math.min(1, ny));
      m.on = Math.abs(nx) <= 1.1 && Math.abs(ny) <= 1.1 ? 1 : 0;
      // to world, then into the group's local space
      m.x = (nx * HALF_H * (r.width / r.height) - offset.x) / offset.s;
      m.y = (ny * HALF_H - offset.y) / offset.s;
    };
    const onLeave = () => (mouseTarget.current.on = 0);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [gl, offset.x, offset.y, offset.s]);

  useFrame((state) => {
    const u = material.uniforms;
    const t = state.clock.elapsedTime;
    const m = mouseTarget.current;
    u.uTime.value = t;
    u.uDissolve.value = dissolveAt(t, getScroll());
    const mouse = u.uMouse.value as THREE.Vector2;
    if (u.uMouseOn.value < 0.01 && m.on) mouse.set(m.x, m.y);
    mouse.x += (m.x - mouse.x) * 0.08;
    mouse.y += (m.y - mouse.y) * 0.08;
    u.uMouseOn.value += (m.on - u.uMouseOn.value) * 0.08;
    // slight 3D parallax: tilt ±4° following the cursor
    const g = group.current;
    if (g) {
      const max = (4 * Math.PI) / 180;
      g.rotation.y += (m.nx * max - g.rotation.y) * 0.05;
      g.rotation.x += (-m.ny * max - g.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={group} position={[offset.x, offset.y, 0]} scale={offset.s}>
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  );
}

export default function ParticlePortrait({ active, onContextLost, ...rest }: Props) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 10], near: 0.1, far: 100, zoom: 300 }}
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "demand"}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onContextLost();
        });
      }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <Points {...rest} />
    </Canvas>
  );
}
