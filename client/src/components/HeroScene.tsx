import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.3;
      meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    }
    if (glowRef.current) {
      glowRef.current.rotation.y = -t * 0.2;
      const scale = 1 + Math.sin(t * 1.5) * 0.05;
      glowRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.4}
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.2}
          transparent
          opacity={0.3}
        />
      </mesh>

      <mesh ref={glowRef}>
        <icosahedronGeometry args={[1.8, 0]} />
        <meshBasicMaterial
          color="#ec4899"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

function OrbitRing({ radius, speed, color, tilt = 0 }: { radius: number; speed: number; color: string; tilt?: number }) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.008, 8, 48]} />
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </mesh>
  );
}

function OrbitingParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const positions = useMemo(() => {
    const count = 60;
    const pos = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = 2.2 + Math.random() * 0.8;
      const yOffset = (Math.random() - 0.5) * 0.8;
      
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = yOffset;
      pos[i * 3 + 2] = Math.sin(angle) * r;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00d4ff"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function DataFlow() {
  const groupRef = useRef<THREE.Group>(null);
  
  const particles = useMemo(() => {
    const count = 8;
    const data: { angle: number; radius: number; speed: number; yOffset: number; color: string }[] = [];
    const colors = ['#00d4ff', '#a855f7', '#ec4899'];
    for (let i = 0; i < count; i++) {
      data.push({
        angle: (i / count) * Math.PI * 2,
        radius: 2.2 + Math.random() * 0.4,
        speed: 0.3 + Math.random() * 0.3,
        yOffset: (Math.random() - 0.5) * 0.5,
        color: colors[i % 3],
      });
    }
    return data;
  }, []);

  const particlesRef = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
    }
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const mesh = particlesRef.current[i];
      if (mesh) {
        const progress = (t * p.speed + p.angle) % (Math.PI * 2);
        mesh.position.x = Math.cos(progress) * p.radius;
        mesh.position.z = Math.sin(progress) * p.radius;
        mesh.position.y = p.yOffset + Math.sin(t * 2 + i) * 0.15;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh
          key={i}
          ref={(el) => { particlesRef.current[i] = el; }}
        >
          <sphereGeometry args={[0.035, 4, 4]} />
          <meshBasicMaterial color={p.color} />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    }
  });

  return (
    <group ref={groupRef} scale={0.7}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#00d4ff" />
      <pointLight position={[-5, -5, -5]} intensity={0.4} color="#a855f7" />

      <CoreSphere />

      <OrbitRing radius={2.2} speed={0.5} color="#00d4ff" tilt={0.3} />
      <OrbitRing radius={2.5} speed={-0.4} color="#a855f7" tilt={-0.5} />
      <OrbitRing radius={2.8} speed={0.3} color="#ec4899" tilt={0.8} />

      <OrbitingParticles />
      <DataFlow />
    </group>
  );
}

const HeroScene = () => {
  return (
    <div className="absolute inset-0 -m-20 overflow-visible">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent', outline: 'none', border: 'none' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default HeroScene;
