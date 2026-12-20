import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { sceneState } from './scrollState';

interface DigitalUniverseProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

/**
 * Spatial 3D camera waypoints synced continuously to scroll progress [0..1].
 * Interpolated smoothly via CatmullRomCurve3 so camera travel curves naturally
 * through the digital world AND reverses seamlessly when scrolling upward.
 */
const CAMERA_WAYPOINTS = [
  new THREE.Vector3(0, 0.35, 8.6),    // 0.00 Hero — monumental centerpiece
  new THREE.Vector3(2.9, 0.7, 6.1),   // 0.14 About — intimate banking right
  new THREE.Vector3(0, 2.35, 9.8),    // 0.30 Projects — elevated orbital sweep
  new THREE.Vector3(-0.3, 0.15, 6.9), // 0.48 Skills — close neural core orbit
  new THREE.Vector3(-3.1, 1.0, 7.6),  // 0.64 Experience — left chronometer view
  new THREE.Vector3(2.2, 1.85, 6.6),  // 0.78 Education — ascending geometric angle
  new THREE.Vector3(0, 0.35, 7.8),    // 0.88 Resume — calm centered framing
  new THREE.Vector3(0, 1.65, 12.6),   // 1.00 Contact — cinematic finale pullback
];

const LOOKAT_WAYPOINTS = [
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(-0.9, 0.1, 0),
  new THREE.Vector3(0, -0.35, 0),
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(0.5, -0.2, 0),
  new THREE.Vector3(-0.3, 0.15, 0),
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(0, 0.1, 0),
];

const ORBITAL_NODE_COUNT = 10;

export function DigitalUniverse({
  isMobile,
  reducedMotion,
}: DigitalUniverseProps) {
  const { camera } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const latticeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const projectRingRef = useRef<THREE.Group>(null);
  const crystalGroupRef = useRef<THREE.Group>(null);
  const limeLightRef = useRef<THREE.PointLight>(null);

  const cameraCurve = useMemo(
    () => new THREE.CatmullRomCurve3(CAMERA_WAYPOINTS, false, 'centripetal'),
    []
  );
  const lookAtCurve = useMemo(
    () => new THREE.CatmullRomCurve3(LOOKAT_WAYPOINTS, false, 'centripetal'),
    []
  );

  // Reusable vectors (zero per-frame allocations)
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);
  const currentLook = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  // Custom circular particle constellation field
  const starGeometry = useMemo(() => {
    const count = isMobile ? 420 : 1200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const lime = new THREE.Color('#B8FF2C');
    const offwhite = new THREE.Color('#E8EAE2');

    for (let i = 0; i < count; i++) {
      const r = 5.5 + Math.random() * 19;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi);

      const mix = Math.random() > 0.78 ? lime : offwhite;
      colors[i * 3] = mix.r;
      colors[i * 3 + 1] = mix.g;
      colors[i * 3 + 2] = mix.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [isMobile]);

  // Clean up GPU geometry buffers on unmount / mobile resize
  useEffect(() => {
    return () => {
      starGeometry.dispose();
    };
  }, [starGeometry]);

  // Orbital plaque positions representing the 10 verified GitHub repos
  const orbitalPlaques = useMemo(() => {
    const radius = isMobile ? 3.5 : 4.6;
    return Array.from({ length: ORBITAL_NODE_COUNT }, (_, i) => {
      const angle = (i / ORBITAL_NODE_COUNT) * Math.PI * 2;
      return {
        index: i,
        position: [
          Math.cos(angle) * radius,
          Math.sin(angle * 2) * 0.32,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        rotationY: -angle + Math.PI / 2,
      };
    });
  }, [isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    // Smoothly interpolate scroll progress (100% bidirectional)
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-5.8 * dt);
    sceneState.smoothScroll = THREE.MathUtils.lerp(
      sceneState.smoothScroll,
      sceneState.scrollProgress,
      lerpFactor
    );
    const p = sceneState.smoothScroll;

    // Move real 3D camera along curved spatial journey
    cameraCurve.getPoint(p, targetPos);
    lookAtCurve.getPoint(p, targetLook);

    // Subtle pointer-driven depth parallax (desktop)
    const parallaxScale = isMobile || reducedMotion ? 0 : 0.42;
    targetPos.x += sceneState.pointerX * parallaxScale;
    targetPos.y += sceneState.pointerY * parallaxScale * 0.7;

    camera.position.lerp(targetPos, reducedMotion ? 1 : 1 - Math.exp(-6.5 * dt));
    currentLook.lerp(targetLook, reducedMotion ? 1 : 1 - Math.exp(-6.5 * dt));
    camera.lookAt(currentLook);

    // Core obsidian-chrome sphere rotation + scroll-linked spin
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.18 + p * Math.PI * 2.2;
      coreRef.current.rotation.x = Math.sin(t * 0.25) * 0.12 + p * 0.8;
      const coreScale = 1 + Math.sin(p * Math.PI) * 0.16;
      coreRef.current.scale.setScalar(coreScale);
    }

    // Outer geodesic wireframe lattice counter-rotation
    if (latticeRef.current) {
      latticeRef.current.rotation.y = -t * 0.11 - p * Math.PI * 1.6;
      latticeRef.current.rotation.z = t * 0.07 + p * Math.PI * 0.7;
    }

    // Three independent precision orbital rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI * 0.38 + p * 1.4;
      ring1Ref.current.rotation.z = t * 0.22 + p * Math.PI * 1.8;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -Math.PI * 0.26 - p * 1.2;
      ring2Ref.current.rotation.y = t * 0.18 - p * Math.PI * 2.1;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = -t * 0.12 + p * Math.PI * 1.5;
      ring3Ref.current.rotation.z = Math.PI * 0.18 + p * 0.9;
    }

    // Circular project plaque orbital ring rotates smoothly with scroll progress
    if (projectRingRef.current) {
      const targetAngle =
        p * Math.PI * 2.6 +
        (sceneState.activeProjectIndex / ORBITAL_NODE_COUNT) * Math.PI * 2;
      projectRingRef.current.rotation.y = THREE.MathUtils.lerp(
        projectRingRef.current.rotation.y,
        -targetAngle + t * 0.04,
        1 - Math.exp(-4.5 * dt)
      );
      // Scale up & bring into crisp view during the Projects section band (~0.20–0.44)
      const projectFocus =
        THREE.MathUtils.smoothstep(p, 0.16, 0.28) *
        (1 - THREE.MathUtils.smoothstep(p, 0.42, 0.56));
      const finaleFocus = THREE.MathUtils.smoothstep(p, 0.86, 1.0);
      const scaleVal = 0.72 + projectFocus * 0.38 + finaleFocus * 0.18;
      projectRingRef.current.scale.setScalar(scaleVal);
    }

    // Floating geometric satellites (Education / Finale depth)
    if (crystalGroupRef.current) {
      crystalGroupRef.current.rotation.y = t * 0.09 + p * Math.PI * 1.1;
      crystalGroupRef.current.rotation.x = Math.sin(p * Math.PI * 2) * 0.22;
    }

    // Electric lime point light orbits the scene dynamically
    if (limeLightRef.current) {
      limeLightRef.current.position.set(
        Math.cos(t * 0.45 + p * Math.PI * 3) * 5.2,
        Math.sin(t * 0.35 + p * Math.PI * 2) * 2.6,
        Math.sin(t * 0.45 + p * Math.PI * 3) * 4.2 + 2
      );
    }
  });

  return (
    <group ref={rootRef}>
      {/* Deep obsidian fog for atmospheric depth */}
      <color attach="background" args={['#080808']} />
      <fogExp2 attach="fog" args={['#080808', 0.048]} />

      {/* Studio-grade cinematic lighting */}
      <ambientLight intensity={0.28} color="#d8ded0" />
      <directionalLight position={[6, 8, 6]} intensity={1.15} color="#f5f6ee" />
      <directionalLight position={[-6, -4, -5]} intensity={0.45} color="#6d8078" />
      <pointLight
        ref={limeLightRef}
        position={[4, 2, 4]}
        intensity={18}
        distance={18}
        decay={2}
        color="#b8ff2c"
      />
      <pointLight
        position={[-4, -3, -2]}
        intensity={7}
        distance={15}
        decay={2}
        color="#5ce0b8"
      />

      {/* Starfield constellation */}
      <points geometry={starGeometry}>
        <pointsMaterial
          size={isMobile ? 0.048 : 0.055}
          vertexColors
          transparent
          opacity={0.72}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Subtle lime ambient sparkle dust */}
      {!reducedMotion && (
        <Sparkles
          count={isMobile ? 35 : 85}
          scale={[14, 9, 14]}
          size={1.6}
          speed={0.22}
          opacity={0.35}
          color="#b8ff2c"
        />
      )}

      {/* Central Metallic Obsidian Core Sphere */}
      <Float
        speed={reducedMotion ? 0 : 1.1}
        rotationIntensity={0.1}
        floatIntensity={0.28}
      >
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.42, isMobile ? 2 : 4]} />
          <meshStandardMaterial
            color="#141614"
            metalness={0.92}
            roughness={0.18}
            envMapIntensity={1.2}
            emissive="#1e2a0c"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Surrounding Wireframe Geodesic Lattice */}
        <mesh ref={latticeRef} scale={1.72}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#b8ff2c"
            wireframe
            transparent
            opacity={0.17}
          />
        </mesh>
      </Float>

      {/* Inner Precision Orbital Ring */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.35, 0.014, 12, isMobile ? 64 : 128]} />
        <meshStandardMaterial
          color="#b8ff2c"
          emissive="#b8ff2c"
          emissiveIntensity={0.75}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Mid Metallic Ring */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[3.05, 0.018, 12, isMobile ? 64 : 128]} />
        <meshStandardMaterial
          color="#d8dad2"
          metalness={0.9}
          roughness={0.25}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Outer Chronometer Horizon Ring */}
      <mesh ref={ring3Ref}>
        <torusGeometry args={[4.15, 0.008, 10, isMobile ? 64 : 128]} />
        <meshBasicMaterial color="#f2f2ee" transparent opacity={0.18} />
      </mesh>

      {/* 3D Orbital Project Plaques Ring (10 verified GitHub repos in perspective!) */}
      <group ref={projectRingRef}>
        {orbitalPlaques.map((plaque) => (
          <group
            key={plaque.index}
            position={plaque.position}
            rotation={[0, plaque.rotationY, 0]}
          >
            <mesh>
              <boxGeometry args={[0.92, 0.56, 0.028]} />
              <meshPhysicalMaterial
                color="#141614"
                metalness={0.75}
                roughness={0.22}
                transparent
                opacity={0.58}
                emissive={
                  plaque.index === sceneState.activeProjectIndex
                    ? '#b8ff2c'
                    : '#0c100a'
                }
                emissiveIntensity={
                  plaque.index === sceneState.activeProjectIndex ? 0.45 : 0.08
                }
              />
            </mesh>
            {/* Thin glowing edge marker */}
            <mesh position={[0, 0.285, 0.018]}>
              <boxGeometry args={[0.92, 0.018, 0.01]} />
              <meshBasicMaterial
                color={plaque.index % 2 === 0 ? '#b8ff2c' : '#f2f2ee'}
                transparent
                opacity={0.62}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Outer Floating Octahedral Geometry Satellites */}
      <group ref={crystalGroupRef}>
        {[
          [-5.6, 2.2, -3.5, 0.28],
          [5.8, -1.8, -2.8, 0.34],
          [-4.2, -2.6, 2.4, 0.2],
          [4.6, 2.8, 1.8, 0.24],
        ].map(([x, y, z, s], i) => (
          <mesh key={i} position={[x, y, z]} scale={s}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#b8ff2c' : '#e4e5de'}
              metalness={0.85}
              roughness={0.2}
              wireframe={i % 2 === 1}
              emissive={i % 2 === 0 ? '#b8ff2c' : '#000000'}
              emissiveIntensity={i % 2 === 0 ? 0.35 : 0}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
