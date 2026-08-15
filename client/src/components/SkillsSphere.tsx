import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const defaultSkills = ['AI', 'Python', 'React', 'Node.js', 'RAG', 'Agent', 'Dify', 'n8n', 'Docker', 'LLM'];

function SkillTag({ text, position, onHover }: { text: string; position: [number, number, number]; onHover: (text: string | null) => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1;
      meshRef.current.scale.setScalar(hovered ? 1.3 : 1);
    }
  });

  const colors = ['#00d4ff', '#a855f7', '#ec4899', '#10b981'];
  const colorIndex = Math.abs(position[0] + position[1] + position[2]) % 4;

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => {
          setHovered(true);
          onHover(text);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial
          color={colors[colorIndex]}
          emissive={colors[colorIndex]}
          emissiveIntensity={hovered ? 0.5 : 0.2}
          transparent
          opacity={hovered ? 0.9 : 0.6}
        />
        <Text
          position={[0, 0, 0.4]}
          fontSize={0.15}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {text}
        </Text>
      </mesh>
    </Float>
  );
}

function RotatingGroup({ skills, onHover }: { skills: string[]; onHover: (text: string | null) => void }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  const positions = skills.map((_, i) => {
    const phi = Math.acos(-1 + (2 * i) / skills.length);
    const theta = Math.sqrt(skills.length * Math.PI) * phi;
    const radius = 2;
    return [
      radius * Math.cos(theta) * Math.sin(phi),
      radius * Math.sin(theta) * Math.sin(phi),
      radius * Math.cos(phi),
    ] as [number, number, number];
  });

  return (
    <group ref={groupRef}>
      {/* Center glow */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.3} />
      </mesh>
      
      {skills.map((skill, i) => (
        <SkillTag key={skill} text={skill} position={positions[i]} onHover={onHover} />
      ))}
    </group>
  );
}

function Scene({ skills, onHover }: { skills: string[]; onHover: (text: string | null) => void }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#a855f7" />
      <RotatingGroup skills={skills} onHover={onHover} />
    </>
  );
}

const SkillsSphere = ({ skills = defaultSkills }: { skills?: string[] }) => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative w-full h-[500px]"
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
        <Scene skills={skills} onHover={setHoveredSkill} />
      </Canvas>
      
      {/* Hover indicator */}
      {hoveredSkill && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-full">
          <span className="gradient-text font-bold text-xl">{hoveredSkill}</span>
        </div>
      )}

      {/* Instructions */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-400 text-sm">
        鼠标悬停查看技能 · 球体自动旋转
      </div>
    </motion.div>
  );
};

export default SkillsSphere;
