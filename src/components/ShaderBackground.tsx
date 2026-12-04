"use client";
import { useEffect, useRef } from "react";

// Full-screen animated WebGL background: slow, flowing "liquid light" built
// from layered domain-warped noise. Reacts to cursor and scroll. Falls back
// to a static CSS gradient when WebGL or motion is unavailable.

const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), u.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = r * p * 2.0 + 3.1; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes.xy) / min(uRes.x, uRes.y);
  float t = uTime * 0.06;

  vec2 m = (uMouse - 0.5) * vec2(1.0, -1.0);
  p += m * 0.15;
  p.y += uScroll * 0.6;

  vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 - t + 5.2));
  vec2 r = vec2(fbm(p * 1.8 + 3.0 * q + vec2(1.7, 9.2) + t * 1.5), fbm(p * 1.8 + 3.0 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.6 + 3.5 * r);

  vec3 ink    = vec3(0.039, 0.039, 0.045);
  vec3 ember  = vec3(1.0, 0.416, 0.239);
  vec3 violet = vec3(0.36, 0.22, 0.78);
  vec3 teal   = vec3(0.10, 0.55, 0.62);

  vec3 col = ink;
  col = mix(col, violet * 0.55, smoothstep(0.35, 0.9, length(q)) * 0.65);
  col = mix(col, teal * 0.45, smoothstep(0.5, 1.0, r.x) * 0.45);
  col = mix(col, ember, pow(smoothstep(0.55, 0.95, f), 2.2) * 0.9);

  // light ribbons
  float rib = abs(sin((p.x * 1.2 + f * 3.0 + t * 4.0)));
  col += ember * pow(1.0 - rib, 18.0) * 0.18 * smoothstep(0.4, 0.8, f);

  // cursor glow
  float d = length(uv - vec2(uMouse.x, 1.0 - uMouse.y));
  col += ember * 0.10 * exp(-d * 6.0);

  // vignette + dim
  col *= 0.55 + 0.45 * smoothstep(1.25, 0.2, length(uv - 0.5) * 1.6);
  col *= 0.85;

  // film grain
  col += (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.035;

  gl_FragColor = vec4(col, 1.0);
}
`;

export function ShaderBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uScroll = gl.getUniformLocation(prog, "uScroll");

    // Render at reduced resolution: it's a soft image, and this keeps it cheap.
    const scale = 0.5;
    const resize = () => {
      canvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove);

    let raf = 0;
    let visible = true;
    const onVis = () => {
      visible = document.visibilityState === "visible";
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVis);

    const start = performance.now();
    function frame(now: number) {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      const max = document.documentElement.scrollHeight - window.innerHeight || 1;
      gl!.uniform1f(uTime, reduce ? 12 : (now - start) / 1000);
      gl!.uniform2f(uMouse, mouse.x, mouse.y);
      gl!.uniform1f(uScroll, window.scrollY / max);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    canvas.style.opacity = "1";

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_20%,#2a1810,#0a0a0b_60%)]">
      <canvas ref={ref} className="size-full opacity-0 transition-opacity duration-[1500ms]" />
    </div>
  );
}
