import { MeshReflectorMaterial, PerformanceMonitor } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { seeded } from '../kit';
import { facade, shopfront, softDot, walker } from './textures';

export type Tier = 'low' | 'medium' | 'high';
const TIER = {
  low: { dpr: 1, rain: 500, cars: 10, depth: 9, mirror: 0, bloom: false },
  medium: { dpr: 1.35, rain: 1300, cars: 18, depth: 13, mirror: 512, bloom: true },
  high: { dpr: 1.75, rain: 2600, cars: 26, depth: 17, mirror: 1024, bloom: true },
} as const;

const ROAD = 9;
const WALK = 4.4;
const FOG = '#0b0e16';

/** One block of flats with its facade texture scaled in metres. */
function block(x: number, z: number, w: number, d: number, h: number, offset: number) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv as THREE.BufferAttribute;
  const size: [number, number][] = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) {
    const k = f * 4 + i;
    // Roofs sample a dark spot, so no windows appear on top.
    if (f === 2 || f === 3) uv.setXY(k, 0.005, 0.005);
    else uv.setXY(k, (uv.getX(k) * Math.max(1, Math.round(size[f]![0] / 1.15))) / 8 + offset / 8, (uv.getY(k) * Math.max(1, Math.round(h / 1.5))) / 16 + offset / 16);
  }
  g.translate(x, h / 2, z);
  return g;
}

function Buildings({ depth }: { depth: number }) {
  const sets = useMemo(() => {
    const r = seeded(20);
    const groups: THREE.BufferGeometry[][] = [[], [], []];
    for (let i = 0; i < depth; i++) for (const side of [-1, 1]) for (const row of [0, 1]) {
      const w = 7 + r() * 5;
      const d = 7.5 + r() * 2.5;
      const h = row ? 22 + r() * 40 : 9 + r() * 20;
      const x = side * (ROAD / 2 + WALK + w / 2 + row * 12 + r() * 0.8);
      groups[Math.floor(r() * 3)]!.push(block(x, -i * 11 + 6 - r() * 1.5, w, d, h, Math.floor(r() * 8)));
    }
    // Towers that close the view at the end of the street
    for (let i = 0; i < 16; i++) groups[i % 3]!.push(block((i - 7.5) * 9 + r() * 4, -depth * 11 - 14 - r() * 22, 8 + r() * 4, 8, 34 + r() * 62, i % 8));
    return groups.map((g) => mergeGeometries(g)!);
  }, [depth]);
  const maps = useMemo(() => [facade(3, 0.85, 0.4), facade(8, 0.62, 0.3), facade(15, 0.94, 0.5)], []);
  useEffect(() => () => { sets.forEach((g) => g.dispose()); maps.forEach((m) => m.dispose()); }, [sets, maps]);
  return sets.map((g, i) => (
    <mesh key={i} geometry={g}>
      <meshStandardMaterial color="#0e121b" roughness={0.9} emissive="#ffffff" emissiveMap={maps[i]!} emissiveIntensity={1.25} />
    </mesh>
  ));
}

/** Long smears of light on the wet street, so even the lightest tier looks rained on. */
function Streaks({ depth, dot }: { depth: number; dot: THREE.Texture }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const n = depth * 3;
  useEffect(() => {
    const r = seeded(9);
    const m = new THREE.Object3D();
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const lampRow = i < depth;
      const side = i % 2 ? 1 : -1;
      if (lampRow) { m.position.set(side * (ROAD / 2 - 0.75), 0.15, 5.5 - i * 9.5); m.scale.set(0.95, 17, 1); c.set('#ffab5e').multiplyScalar(0.42); }
      else {
        m.position.set(side * (ROAD / 2 + 1.4 - r() * 3.4), 0.15, 8 - ((i - depth) / 2) * 11 + r() * 4);
        m.scale.set(0.6 + r() * 1.1, 8 + r() * 10, 1);
        c.set(['#ffb765', '#ff8d48', '#e8574a', '#6fa9cc', '#ffd9a2'][Math.floor(r() * 5)]!).multiplyScalar(0.2 + r() * 0.3);
      }
      m.rotation.x = -Math.PI / 2;
      m.updateMatrix();
      ref.current!.setMatrixAt(i, m.matrix);
      ref.current!.setColorAt(i, c);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
    ref.current!.instanceColor!.needsUpdate = true;
  }, [n, depth]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, n]} frustumCulled={false}>
      <planeGeometry />
      <meshBasicMaterial map={dot} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  );
}

/** Lit shop fronts on the ground floor: the light that colours the wet pavement. */
function Shops({ depth }: { depth: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const map = useMemo(shopfront, []);
  const n = depth * 2;
  useEffect(() => {
    const r = seeded(5);
    const m = new THREE.Object3D();
    const c = new THREE.Color();
    const palette = ['#ffb765', '#ff9d52', '#ffd9a2', '#e8574a', '#7fb7d8', '#ffb765'];
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1;
      m.position.set(side * (ROAD / 2 + WALK - 0.03), 1.55, -Math.floor(i / 2) * 11 + 5 + r() * 2);
      m.rotation.y = (-side * Math.PI) / 2;
      m.scale.set(3 + r() * 2.6, 1.7 + r() * 0.5, 1);
      m.updateMatrix();
      ref.current!.setMatrixAt(i, m.matrix);
      ref.current!.setColorAt(i, c.set(palette[Math.floor(r() * palette.length)]!).multiplyScalar(r() < 0.25 ? 0.12 : 0.9 + r() * 0.9));
    }
    ref.current!.instanceMatrix.needsUpdate = true;
    ref.current!.instanceColor!.needsUpdate = true;
  }, [n]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, n]} frustumCulled={false}>
      <planeGeometry />
      <meshBasicMaterial map={map} toneMapped={false} />
    </instancedMesh>
  );
}

function Lamps({ depth, dot }: { depth: number; dot: THREE.Texture }) {
  const posts = useMemo(() => Array.from({ length: depth }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (ROAD / 2 + 0.7), z: 2 - i * 9.5, s: i % 2 ? -1 : 1 })), [depth]);
  const geo = useMemo(() => {
    const parts = posts.flatMap((p) => {
      const post = new THREE.CylinderGeometry(0.055, 0.085, 6.2, 6);
      post.translate(p.x, 3.1, p.z);
      const arm = new THREE.BoxGeometry(1.5, 0.07, 0.07);
      arm.translate(p.x + p.s * 0.72, 6.2, p.z);
      return [post.toNonIndexed(), arm.toNonIndexed()];
    });
    return mergeGeometries(parts)!;
  }, [posts]);
  const halo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(posts.flatMap((p) => [p.x + p.s * 1.4, 6.05, p.z]), 3));
    return g;
  }, [posts]);
  return (
    <>
      <mesh geometry={geo}><meshStandardMaterial color="#0b0c10" roughness={0.6} metalness={0.4} /></mesh>
      {posts.map((p, i) => (
        <mesh key={i} position={[p.x + p.s * 1.4, 6.12, p.z]}>
          <boxGeometry args={[0.52, 0.06, 0.2]} />
          <meshBasicMaterial color={[3.2, 2.1, 1.15]} toneMapped={false} />
        </mesh>
      ))}
      <points geometry={halo} frustumCulled={false}>
        <pointsMaterial map={dot} size={5.2} color="#ffb066" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
      </points>
      {posts.slice(0, 4).map((p, i) => <pointLight key={i} position={[p.x + p.s * 1.4, 5.7, p.z]} color="#ffab5e" intensity={60} distance={19} decay={1.9} />)}
    </>
  );
}

function Traffic({ count, depth, dot, still }: { count: number; depth: number; dot: THREE.Texture; still: boolean }) {
  const len = depth * 11 + 16;
  const cars = useMemo(() => {
    const r = seeded(11);
    return Array.from({ length: count }, (_, i) => ({ away: i % 2 === 0, z: r() * len, v: 5.5 + r() * 4.5, lane: 1.15 + r() * 1.9 }));
  }, [count, len]);
  const bodies = useRef<THREE.InstancedMesh>(null);
  const lights = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(count * 6), 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(cars.flatMap((c) => { const k = c.away ? [1.5, 0.13, 0.08] : [1.5, 1.3, 1]; return [...k, ...k]; }), 3));
    return g;
  }, [cars, count]);
  const shape = useMemo(() => {
    const low = new THREE.BoxGeometry(1.74, 0.52, 4.1);
    const cab = new THREE.CylinderGeometry(0.86, 1.2, 0.5, 4, 1);
    cab.rotateY(Math.PI / 4);
    cab.scale(1, 1, 1.5);
    cab.translate(0, 0.5, -0.1);
    return mergeGeometries([low, cab])!;
  }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  const time = useRef(0);
  useFrame((_, dt) => {
    time.current += still ? 0 : Math.min(dt, 0.05);
    const p = lights.attributes.position as THREE.BufferAttribute;
    cars.forEach((c, i) => {
      const d = (c.z + time.current * c.v) % len;
      const z = c.away ? 10 - d : 10 - len + d;
      const x = c.away ? c.lane : -c.lane;
      o.position.set(x, 0.62, z);
      o.updateMatrix();
      bodies.current?.setMatrixAt(i, o.matrix);
      const face = z + 2.12;
      p.setXYZ(i * 2, x - 0.62, 0.68, face);
      p.setXYZ(i * 2 + 1, x + 0.62, 0.68, face);
    });
    p.needsUpdate = true;
    if (bodies.current) bodies.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={bodies} args={[shape, undefined, count]} frustumCulled={false}>
        <meshStandardMaterial color="#07080b" roughness={0.25} metalness={0.7} />
      </instancedMesh>
      <points geometry={lights} frustumCulled={false}>
        <pointsMaterial map={dot} vertexColors size={1.9} transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation toneMapped={false} />
      </points>
    </>
  );
}

function Rain({ count, still }: { count: number; still: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geo = useMemo(() => {
    const r = seeded(77);
    const pos = new Float32Array(count * 6);
    const end = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const x = (r() - 0.5) * 26;
      const y = r() * 20;
      const z = 9 - r() * 42;
      pos.set([x, y, z, x, y, z], i * 6);
      end[i * 2 + 1] = 1;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('tail', new THREE.BufferAttribute(end, 1));
    return g;
  }, [count]);
  useFrame((_, dt) => { if (!still && mat.current) mat.current.uniforms.t!.value += Math.min(dt, 0.05); });
  return (
    <lineSegments geometry={geo} frustumCulled={false}>
      <shaderMaterial
        ref={mat} transparent depthWrite={false} blending={THREE.AdditiveBlending} uniforms={useMemo(() => ({ t: { value: 1 } }), [])}
        vertexShader="attribute float tail; uniform float t; varying float a; void main(){ vec3 p=position; p.y=mod(p.y - t*17.0, 20.0) + tail*0.46; p.x += tail*0.045; a = 1.0 - tail; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0); }"
        fragmentShader="varying float a; void main(){ gl_FragColor = vec4(0.62,0.72,0.86, 0.11*a + 0.01); }"
      />
    </lineSegments>
  );
}

function Ground({ mirror, depth }: { mirror: number; depth: number }) {
  const len = depth * 11 + 60;
  const size: [number, number] = [ROAD + WALK * 2 + 50, len];
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 14 - len / 2]}>
        <planeGeometry args={size} />
        {mirror ? (
          <MeshReflectorMaterial resolution={mirror} blur={[380, 90]} mixBlur={1} mixStrength={26} mixContrast={1.1} depthScale={0} mirror={0.7} color="#14171f" metalness={0.5} roughness={0.72} />
        ) : (
          <meshStandardMaterial color="#10131a" roughness={0.34} metalness={0.55} />
        )}
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (ROAD / 2 + WALK / 2), 0.06, 14 - len / 2]}>
          <boxGeometry args={[WALK, 0.13, len]} />
          <meshStandardMaterial color="#12151b" roughness={0.45} metalness={0.35} transparent opacity={mirror ? 0.62 : 1} />
        </mesh>
      ))}
      <Dashes len={len} />
    </>
  );
}

function Dashes({ len }: { len: number }) {
  const geo = useMemo(() => mergeGeometries(Array.from({ length: Math.floor(len / 5) }, (_, i) => {
    const g = new THREE.PlaneGeometry(0.11, 1.9);
    g.rotateX(-Math.PI / 2);
    g.translate(0, 0.012, 10 - i * 5);
    return g;
  }))!, [len]);
  return <mesh geometry={geo}><meshBasicMaterial color="#8d8878" transparent opacity={0.28} /></mesh>;
}

function Walker({ still }: { still: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const map = useMemo(walker, []);
  useFrame(({ clock }) => {
    if (!ref.current || still) return;
    const t = clock.elapsedTime;
    ref.current.position.z = -1.5 - ((t * 0.42) % 34);
    ref.current.position.y = 1.16 + Math.abs(Math.sin(t * 2.5)) * 0.035;
    ref.current.rotation.z = Math.sin(t * 2.5) * 0.012;
  });
  return (
    <mesh ref={ref} position={[ROAD / 2 + 1.9, 1.16, -5]}>
      <planeGeometry args={[1.4, 2.1]} />
      <meshBasicMaterial map={map} transparent alphaTest={0.05} />
    </mesh>
  );
}

function Drift({ still }: { still: boolean }) {
  const { camera, size } = useThree();
  const aim = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => { aim.current = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 }; };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, []);
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    // A narrow phone needs a wider lens to keep the street in frame.
    cam.fov = size.width / size.height < 0.8 ? 66 : 48;
    cam.updateProjectionMatrix();
  }, [camera, size]);
  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }, dt) => {
    const t = still ? 8 : clock.elapsedTime;
    const portrait = size.width / size.height < 0.8;
    const k = 1 - Math.exp(-Math.min(dt, 0.1) * 1.6);
    const tx = (portrait ? 1.1 : 1.7) + Math.sin(t * 0.07) * 1.1 + (still ? 0 : aim.current.x * 1.3);
    const ty = 2.7 + Math.sin(t * 0.05) * 0.5 - (still ? 0 : aim.current.y * 0.7);
    camera.position.x += (tx - camera.position.x) * (still ? 1 : k);
    camera.position.y += (ty - camera.position.y) * (still ? 1 : k);
    camera.position.z = 11.5 - Math.sin(t * 0.04) * 2.2;
    camera.lookAt(look.set(portrait ? 0.6 : -0.9, portrait ? 4.3 : 4.5, -24));
  });
  return null;
}

export default function City({ tier: initial, auto, still, onReady, onFail }: { tier: Tier; auto: boolean; still: boolean; onReady: () => void; onFail: () => void }) {
  const [tier, setTier] = useState<Tier>(initial);
  useEffect(() => setTier(initial), [initial]);
  const q = TIER[tier];
  const dot = useMemo(softDot, []);
  const [shown, setShown] = useState(!document.hidden);
  useEffect(() => {
    const f = () => setShown(!document.hidden);
    document.addEventListener('visibilitychange', f);
    return () => document.removeEventListener('visibilitychange', f);
  }, []);
  return (
    <Canvas
      dpr={[1, q.dpr]}
      frameloop={!shown ? 'never' : still ? 'demand' : 'always'}
      camera={{ position: [1.7, 2.7, 11.5], fov: 48, near: 0.1, far: 260 }}
      gl={{ antialias: tier !== 'high', powerPreference: 'high-performance', alpha: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
        gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onFail(); });
        requestAnimationFrame(onReady);
      }}
    >
      <color attach="background" args={[FOG]} />
      <fogExp2 attach="fog" args={[FOG, 0.0165]} />
      <ambientLight intensity={0.35} color="#8fa6cf" />
      <hemisphereLight args={['#2b3a5c', '#1a1410', 0.9]} />
      <Buildings depth={q.depth} />
      <Shops depth={q.depth} />
      <Lamps depth={q.depth} dot={dot} />
      <Streaks depth={q.depth} dot={dot} />
      {/* The glow of the rest of the city at the end of the street */}
      <mesh position={[0, 16, -q.depth * 11 - 6]}>
        <planeGeometry args={[150, 74]} />
        <meshBasicMaterial map={dot} color="#8a5a3c" transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
      </mesh>
      <Traffic count={q.cars} depth={q.depth} dot={dot} still={still} />
      <Ground mirror={q.mirror} depth={q.depth} />
      <Walker still={still} />
      <Rain count={q.rain} still={still} />
      <Drift still={still} />
      {q.bloom && (
        <EffectComposer multisampling={tier === 'high' ? 4 : 0}>
          <Bloom intensity={0.85} luminanceThreshold={0.55} luminanceSmoothing={0.35} mipmapBlur radius={0.72} />
          <Vignette eskil={false} offset={0.22} darkness={0.72} />
        </EffectComposer>
      )}
      {auto && !still && <PerformanceMonitor onDecline={() => setTier((t) => (t === 'high' ? 'medium' : 'low'))} flipflops={2} />}
    </Canvas>
  );
}
