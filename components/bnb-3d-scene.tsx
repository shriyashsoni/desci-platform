"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import {
  OrbitControls,
  Environment,
  Float,
  Sphere,
  MeshDistortMaterial,
  Torus,
  Box,
  useTexture,
} from "@react-three/drei"
import { useRef } from "react"
import type * as THREE from "three"

function BNBLogo() {
  const groupRef = useRef<THREE.Group>(null)
  const texture = useTexture(
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/png-transparent-bnb-cryptocurrencies-icon-9XxOsqtyma6cvFLgzmHNIY7KIlMr2H.png",
  )

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={groupRef}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[2.5, 2.5]} />
          <meshStandardMaterial map={texture} transparent alphaTest={0.5} metalness={0.3} roughness={0.4} />
        </mesh>

        {/* Decorative rings */}
        <Torus args={[2, 0.1, 16, 100]} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#F0B90B" metalness={0.8} roughness={0.2} />
        </Torus>

        <Torus args={[2.5, 0.08, 16, 100]} position={[0, 0, 0]} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <meshStandardMaterial color="#F0B90B" metalness={0.6} roughness={0.3} transparent opacity={0.6} />
        </Torus>
      </group>
    </Float>
  )
}

function ParticleField() {
  const particlesRef = useRef<THREE.Points>(null)

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  const particleCount = 150
  const positions = new Float32Array(particleCount * 3)

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 15
    positions[i * 3 + 1] = (Math.random() - 0.5) * 15
    positions[i * 3 + 2] = (Math.random() - 0.5) * 15
  }

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#F0B90B" transparent opacity={0.6} />
    </points>
  )
}

function AnimatedSphere() {
  const sphereRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = state.clock.elapsedTime * 0.2
      sphereRef.current.rotation.z = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <Sphere ref={sphereRef} args={[2.5, 64, 64]} position={[0, 0, -4]}>
      <MeshDistortMaterial color="#1a1a1a" attach="material" distort={0.4} speed={2} roughness={0.4} metalness={0.8} />
    </Sphere>
  )
}

function FloatingCubes() {
  const cubes = [
    { position: [-3, 2, -2], scale: 0.3, speed: 1 },
    { position: [3, -2, -1], scale: 0.4, speed: 1.5 },
    { position: [-2, -3, 1], scale: 0.25, speed: 0.8 },
    { position: [2, 3, 0], scale: 0.35, speed: 1.2 },
  ]

  return (
    <>
      {cubes.map((cube, i) => (
        <Float key={i} speed={cube.speed} rotationIntensity={1} floatIntensity={2}>
          <Box args={[cube.scale, cube.scale, cube.scale]} position={cube.position as [number, number, number]}>
            <meshStandardMaterial color="#F0B90B" metalness={0.9} roughness={0.1} />
          </Box>
        </Float>
      ))}
    </>
  )
}

export function BNB3DScene() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <color attach="background" args={["#000000"]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#F0B90B" />
        <pointLight position={[10, -10, 5]} intensity={0.5} color="#F0B90B" />

        <BNBLogo />
        <AnimatedSphere />
        <ParticleField />
        <FloatingCubes />

        <Environment preset="night" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  )
}
