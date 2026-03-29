import { useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ── 3D Animated Ocean ── */
function Ocean() {
  const meshRef = useRef();
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(60, 60, 128, 128);
    return geo;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pos = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(
        i,
        Math.sin(x * 0.3 + t * 0.6) * 0.6 +
        Math.sin(y * 0.2 + t * 0.4) * 0.4 +
        Math.sin((x + y) * 0.15 + t * 0.3) * 0.3
      );
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[-Math.PI / 2.8, 0, 0]} position={[0, -2.5, 0]}>
      <meshStandardMaterial
        color="#1a3a4a"
        wireframe={false}
        transparent
        opacity={0.7}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

function Particles() {
  const ref = useRef();
  const count = 200;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 40;
      arr[i * 3 + 1] = Math.random() * 20 - 2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#c8a84e" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 3, 12], fov: 55 }} className="!absolute inset-0">
      <fog attach="fog" args={['#0a0c10', 8, 35]} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 10, 5]} intensity={0.6} color="#8aadcc" />
      <pointLight position={[-5, 5, -5]} intensity={0.4} color="#c8a84e" />
      <Ocean />
      <Particles />
    </Canvas>
  );
}

/* ── Hero Section ── */
const letterVariants = {
  hidden: { opacity: 0, y: 80 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.5 + i * 0.06, ease: [0.25, 1, 0.5, 1] },
  }),
};

export default function Hero() {
  const title = 'VINLAND';

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-viking-950">
      {/* 3D Background */}
      <Scene3D />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-viking-950/60 via-transparent to-viking-950 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-viking-950/40 via-transparent to-viking-950/40 z-[1]" />

      {/* Vignette */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(10,12,16,0.8) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Subtitle above */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0em' }}
          animate={{ opacity: 1, letterSpacing: '0.5em' }}
          transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
          className="text-xs text-gold-500/80 uppercase tracking-[0.5em] mb-6"
        >
          A Viking Saga Experience
        </motion.p>

        {/* Main title — letter by letter */}
        <div className="flex justify-center gap-1 sm:gap-3 overflow-hidden">
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={letterVariants}
              className="font-cinzel text-6xl sm:text-8xl lg:text-[10rem] font-bold text-transparent leading-none"
              style={{
                WebkitTextStroke: '1px rgba(200, 168, 78, 0.4)',
                textShadow: '0 0 80px rgba(200, 168, 78, 0.15)',
              }}
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: 'easeOut' }}
          className="mt-6 text-sm sm:text-base text-viking-400 max-w-md mx-auto leading-relaxed"
        >
          Sail beyond the edge of the world. A journey of warriors, honor, and
          the search for a land without war.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-16 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-viking-500">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-10 bg-gradient-to-b from-gold-500/60 to-transparent"
          />
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-viking-950 to-transparent z-[2]" />
    </section>
  );
}
