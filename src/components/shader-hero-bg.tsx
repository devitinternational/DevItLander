"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import InteractiveGradient from "@/components/interactive-gradient";

/**
 * Signature hero background — a dependency-free WebGL fragment shader that
 * renders a slow, flowing amber "aurora" over near-black, with a warm glow that
 * drifts toward the pointer. The centre is vignetted dark so the yellow hero
 * headline stays legible.
 *
 * Cross-device by design:
 *  · No WebGL context (old/locked-down browsers) → falls back to the CSS
 *    `InteractiveGradient` (radial blobs, no GPU shader).
 *  · `prefers-reduced-motion` → same CSS fallback, no continuous animation.
 *  · Mobile / low-power → device-pixel-ratio capped at 1.5, render loop paused
 *    whenever the hero scrolls out of view (IntersectionObserver) and while the
 *    tab is hidden, so it never drains battery or jank the page.
 */

const FRAG = `
precision mediump float;
uniform vec2  u_res;
uniform float u_time;
uniform vec2  u_mouse;   // 0..1, smoothed pointer
uniform float u_amp;     // pointer influence (0 on touch/idle)

// -- value noise + fbm -------------------------------------------------
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
             mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = uv; p.x *= aspect;

  float t = u_time * 0.05;
  // domain-warped flow field
  vec2 q = vec2(fbm(p * 1.6 + vec2(0.0, t)), fbm(p * 1.6 + vec2(5.2, -t)));
  float f = fbm(p * 2.2 + q * 1.8 + vec2(t * 0.6, t * 0.4));

  // brand amber palette
  vec3 black = vec3(0.02, 0.02, 0.025);
  vec3 amber = vec3(0.988, 0.741, 0.110);   // #fcbd1c
  vec3 deep  = vec3(0.35, 0.22, 0.02);      // muted ember

  float flow = smoothstep(0.45, 0.95, f);
  vec3 col = mix(black, deep, flow);
  col = mix(col, amber, smoothstep(0.7, 1.05, f) * 0.55);

  // pointer glow (disabled when u_amp = 0)
  vec2 m = vec2(u_mouse.x * aspect, u_mouse.y);
  float d = distance(p, m);
  col += amber * (0.18 * u_amp) * smoothstep(0.5, 0.0, d);

  // centre vignette keeps headline legible; darkens middle, lifts edges
  float vig = smoothstep(0.15, 0.95, distance(uv, vec2(0.5)));
  col *= mix(0.55, 1.15, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

const VERT = `
attribute vec2 a_pos;
void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export default function ShaderHeroBg({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Start by assuming WebGL works; flip to fallback if init fails / reduced motion.
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setFallback(true);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = (canvas.getContext("webgl", { antialias: false, alpha: false }) ||
      canvas.getContext("experimental-webgl", { antialias: false, alpha: false })) as
      | WebGLRenderingContext
      | null;
    if (!gl) {
      setFallback(true);
      return;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) {
      setFallback(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(prog);

    // fullscreen triangle pair
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uAmp = gl.getUniformLocation(prog, "u_amp");

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    // smoothed pointer; amp ramps to 0 when idle / on touch so the glow is subtle
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, amp: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
      mouse.amp = e.pointerType === "touch" ? 0 : 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // pause when offscreen or tab hidden — saves battery on mobile
    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) loop();
      },
      { threshold: 0 }
    );
    io.observe(canvas);
    const onVis = () => {
      if (!document.hidden && visible) loop();
    };
    document.addEventListener("visibilitychange", onVis);

    let raf = 0;
    const start = performance.now();
    let running = false;
    const frame = () => {
      if (!visible || document.hidden) {
        running = false;
        return;
      }
      running = true;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (performance.now() - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uAmp, mouse.amp);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };
    const loop = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, []);

  if (fallback) {
    return (
      <InteractiveGradient
        className={className}
        blur={90}
        color1="rgba(252,189,28,0.30)"
        color2="rgba(180,120,10,0.22)"
        color3="rgba(252,189,28,0.16)"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full ${className}`}
      style={{ display: "block" }}
    />
  );
}
