import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, PointMaterial, Points, Center } from '@react-three/drei';
import * as THREE from 'three';

// 3D Styled Golden Scissors
function GoldenScissors({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      // Gentle self-spin and wobble
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
      meshRef.current.rotation.y = t * 0.4;
      meshRef.current.rotation.z = Math.cos(t * 0.3) * 0.1;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={[0.15, 0.15, 0.15]}>
      {/* Golden metallic material */}
      <mesh castShadow>
        <torusGeometry args={[1.2, 0.2, 16, 100]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} envMapIntensity={1.5} />
      </mesh>
      <mesh castShadow position={[1.8, 0, 0]}>
        <torusGeometry args={[1.2, 0.2, 16, 100]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} envMapIntensity={1.5} />
      </mesh>
      {/* Blade 1 */}
      <mesh castShadow position={[0.4, 3, 0]} rotation={[0, 0, 0.15]}>
        <boxGeometry args={[0.25, 4.5, 0.1]} />
        <meshStandardMaterial color="#E6C76A" metalness={0.92} roughness={0.08} envMapIntensity={1.5} />
      </mesh>
      {/* Blade 2 */}
      <mesh castShadow position={[1.4, 3, -0.05]} rotation={[0, 0, -0.15]}>
        <boxGeometry args={[0.4, 4.5, 0.1]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.92} roughness={0.08} envMapIntensity={1.5} />
      </mesh>
      {/* Connector Pin */}
      <mesh castShadow position={[0.9, 1.2, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.5, 32]} />
        <meshStandardMaterial color="#0C0C0C" metalness={0.5} roughness={0.5} />
      </mesh>
    </group>
  );
}

// 3D Styled Hair Dryer
function GoldenHairDryer({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.x = t * 0.3;
      meshRef.current.rotation.y = Math.cos(t * 0.4) * 0.3;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={[0.16, 0.16, 0.16]}>
      {/* Main Dryer Cylinder Barrel */}
      <mesh castShadow position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1, 0.8, 2.5, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Blow Nozzle Tip */}
      <mesh castShadow position={[0, 1.2, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.9, 1.1, 0.4, 32]} />
        <meshStandardMaterial color="#0C0C0C" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Dryer Handle */}
      <mesh castShadow position={[0, -0.5, -0.4]} rotation={[0.2, 0, 0]}>
        <cylinderGeometry args={[0.35, 0.25, 2.2, 32]} />
        <meshStandardMaterial color="#E6C76A" metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Bottom filter cap */}
      <mesh castShadow position={[0, 1.2, -1.35]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.75, 0.75, 0.2, 32]} />
        <meshStandardMaterial color="#0C0C0C" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

// 3D Styled Cosmetic Elixir / Serum Bottle
function GoldenCosmetics({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.x = Math.cos(t * 0.3) * 0.2;
      meshRef.current.rotation.y = t * 0.25;
      meshRef.current.rotation.z = Math.sin(t * 0.5) * 0.25;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={[0.22, 0.22, 0.22]}>
      {/* Bottle Body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.8, 0.8, 2.4, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.05} opacity={0.9} transparent />
      </mesh>
      {/* Sleek Golden Neck */}
      <mesh castShadow position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.35, 0.45, 0.4, 32]} />
        <meshStandardMaterial color="#F9E8A2" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Dropper Cap */}
      <mesh castShadow position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.4, 32]} />
        <meshStandardMaterial color="#0C0C0C" metalness={0.2} roughness={0.8} />
      </mesh>
      {/* Mini Glass Pipette or branding strip */}
      <mesh castShadow position={[0, 0, 0.82]}>
        <boxGeometry args={[0.5, 1.2, 0.05]} />
        <meshStandardMaterial color="#0C0C0C" roughness={0.3} />
      </mesh>
    </group>
  );
}

// Luxury Particle System moving elegantly like golden dust motes & lotuses
function GoldenParticles({ count = 120 }) {
  const pointsRef = useRef<THREE.Points>(null);
  const { size, viewport } = useThree();

  // Create random position, scale, and velocity vectors
  const positions = React.useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;     // X spread
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12; // Y spread
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;  // Z spread
    }
    return arr;
  }, [count]);

  const velocities = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: (Math.random() - 0.5) * 0.004,
        y: Math.random() * 0.006 + 0.003, // Constantly float upwards
        z: (Math.random() - 0.5) * 0.002
      });
    }
    return arr;
  }, [count]);

  useFrame(() => {
    if (pointsRef.current) {
      const geo = pointsRef.current.geometry;
      const posAttr = geo.attributes.position;
      
      for (let i = 0; i < count; i++) {
        // Apply upward floating velocity
        let y = posAttr.getY(i) + velocities[i].y;
        let x = posAttr.getX(i) + velocities[i].x;
        let z = posAttr.getZ(i) + velocities[i].z;

        // Wrap around limits
        if (y > 6) {
          y = -6;
          x = (Math.random() - 0.5) * 16;
          z = (Math.random() - 0.5) * 8;
        }
        
        posAttr.setXYZ(i, x, y, z);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#E6C76A"
        size={0.065}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// Scene setup & Camera controller taking care of scroll parallax and mouse-drag effect
interface FloatingSceneProps {
  scrollOffsetY: number;
  mouse: { x: number; y: number };
}

function FloatingScene({ scrollOffsetY, mouse }: FloatingSceneProps) {
  const { camera } = useThree();
  const sceneGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    // Parallax target positions
    const targetCameraX = mouse.x * 0.8;
    const targetCameraY = -scrollOffsetY * 0.0015 + mouse.y * 0.6;
    
    // Smooth interpolation (lerping)
    camera.position.x += (targetCameraX - camera.position.x) * 0.05;
    camera.position.y += (targetCameraY - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);

    if (sceneGroupRef.current) {
      // Rotate the entire container based on scroll offset to simulate depth transition
      sceneGroupRef.current.rotation.y = scrollOffsetY * 0.0004;
    }
  });

  return (
    <group ref={sceneGroupRef}>
      {/* Light config centered to model reflective golden highlights */}
      <ambientLight intensity={0.45} />
      
      {/* Luxury Golden Main Point Light */}
      <pointLight position={[6, 8, 4]} color="#FFF1B8" intensity={2.8} castShadow />
      
      {/* Purple-Dark ambient rim light for contrasted luxury vibe */}
      <pointLight position={[-6, -4, -2]} color="#6366F1" intensity={0.8} />
      
      {/* Soft tracking mouse light */}
      <directionalLight 
        position={[mouse.x * 5, mouse.y * 5, 8]} 
        color="#FFF9E6" 
        intensity={1.2} 
        castShadow
      />

      {/* Floating Salon Assets arranged across dimensions to hover around components */}
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.8}>
        <GoldenScissors position={[-4.5, 1.8, -1.8]} />
      </Float>
      
      <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.2}>
        <GoldenHairDryer position={[4.8, -2.5, -2]} />
      </Float>
      
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
        <GoldenCosmetics position={[3.5, 2.2, -1]} />
      </Float>

      <Float speed={3.0} rotationIntensity={1.0} floatIntensity={1.5}>
        <group position={[-3.8, -2, -1.2]} scale={[0.1, 0.1, 0.1]}>
          {/* Golden floating Lotus inspired geometric petal representation */}
          <mesh castShadow>
            <dodecahedronGeometry args={[2]} />
            <meshStandardMaterial color="#E6C76A" metalness={0.9} roughness={0.15} />
          </mesh>
        </group>
      </Float>

      {/* Elegant particles flowing */}
      <GoldenParticles count={150} />
    </group>
  );
}

const checkWebGLSupport = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
};

export default function ThreeCanvas() {
  const [scrollOffsetY, setScrollOffsetY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hasWebGL, setHasWebGL] = useState(() => checkWebGLSupport());

  // Check WebGL support and configure event listeners
  useEffect(() => {
    // Synchronize current check on mount
    setHasWebGL(checkWebGLSupport());

    const handleScroll = () => {
      setScrollOffsetY(window.scrollY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize client coordinates to -1 to 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMouse({ x, y });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  if (!hasWebGL) {
    // Degrading gracefully to flat, interactive CSS luxury particles for slow devices
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden bg-[#0C0C0C] opacity-40">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_75%)] blur-2xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(100,105,241,0.04)_0%,transparent_75%)] blur-2xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.05)_0%,transparent_75%)] blur-3xl" />
        {/* Animated pure CSS particle motes */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-400 opacity-20 filter blur-[1px] animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 2}px`,
              height: `${Math.random() * 3 + 2}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${Math.random() * 6 + 5}s`,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#0C0C0C]">
      {/* Background radial gradient overlaying 3D to create depth and readability */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#0C0C0C_95%)] z-10 pointer-events-none" />
      
      {/* Primary React Three Fiber Canvas */}
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 60 }}
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <FloatingScene scrollOffsetY={scrollOffsetY} mouse={mouse} />
      </Canvas>
    </div>
  );
}
