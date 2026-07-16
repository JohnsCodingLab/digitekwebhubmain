"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

interface SolutionIcon3DProps {
    iconType: string;
}

// A helper component to auto-rotate the shapes slowly
function RotatingShape({ children }: { children: React.ReactNode }) {
    const groupRef = useRef<THREE.Group>(null);
    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.5;
            groupRef.current.rotation.x += delta * 0.2;
        }
    });
    return <group ref={groupRef}>{children}</group>;
}

// The actual geometries for each service
function ShapeModel({ iconType }: { iconType: string }) {
    // We use the brand red for accent lighting and a cool dark metal for the shape
    const brandColor = "#A30005";
    const material = (
        <meshStandardMaterial
            color="#222222"
            roughness={0.1}
            metalness={0.8}
            envMapIntensity={1}
        />
    );

    switch (iconType) {
        case "code":
            // Custom Software - A complex interconnected Torus Knot
            return (
                <mesh>
                    <torusKnotGeometry args={[1.2, 0.4, 128, 16]} />
                    {material}
                </mesh>
            );
        case "cloud":
            // Cloud Solutions - Intersecting spheres
            return (
                <group>
                    <mesh position={[-0.5, 0, 0]}>
                        <sphereGeometry args={[1, 32, 32]} />
                        {material}
                    </mesh>
                    <mesh position={[0.8, 0.2, 0]}>
                        <sphereGeometry args={[0.8, 32, 32]} />
                        {material}
                    </mesh>
                    <mesh position={[0, 0.5, 0]}>
                        <sphereGeometry args={[0.9, 32, 32]} />
                        {material}
                    </mesh>
                </group>
            );
        case "microsoft":
            // Dynamics 365 - 4 floating cubes arranged like the Windows/Microsoft logo
            return (
                <group>
                    <mesh position={[-0.6, 0.6, 0]}>
                        <boxGeometry args={[1, 1, 1]} />
                        {material}
                    </mesh>
                    <mesh position={[0.6, 0.6, 0]}>
                        <boxGeometry args={[1, 1, 1]} />
                        {material}
                    </mesh>
                    <mesh position={[-0.6, -0.6, 0]}>
                        <boxGeometry args={[1, 1, 1]} />
                        {material}
                    </mesh>
                    <mesh position={[0.6, -0.6, 0]}>
                        <boxGeometry args={[1, 1, 1]} />
                        {material}
                    </mesh>
                </group>
            );
        case "palette":
            // Brand & Design - A smooth, artistic Icosahedron
            return (
                <mesh>
                    <icosahedronGeometry args={[1.4, 0]} />
                    <meshStandardMaterial
                        color={brandColor}
                        roughness={0.3}
                        metalness={0.5}
                        wireframe
                    />
                </mesh>
            );
        case "bullhorn":
            // Digital Marketing - A dynamic cone (megaphone abstraction)
            return (
                <mesh rotation={[Math.PI / 4, 0, 0]}>
                    <coneGeometry args={[1, 2, 32]} />
                    {material}
                </mesh>
            );
        case "headset":
            // Customer Support - A sleek ring
            return (
                <mesh>
                    <torusGeometry args={[1.2, 0.3, 16, 50]} />
                    {material}
                </mesh>
            );
        case "ai":
            // AI & Business Automation - a core sphere orbited by small
            // "node" spheres, suggesting a neural / automation network
            return (
                <group>
                    <mesh>
                        <sphereGeometry args={[0.7, 32, 32]} />
                        <meshStandardMaterial color={brandColor} roughness={0.25} metalness={0.6} />
                    </mesh>
                    {[0, 1, 2, 3, 4].map((n) => {
                        const angle = (n / 5) * Math.PI * 2;
                        return (
                            <mesh key={n} position={[Math.cos(angle) * 1.5, Math.sin(angle) * 1.5, 0]}>
                                <sphereGeometry args={[0.22, 16, 16]} />
                                {material}
                            </mesh>
                        );
                    })}
                </group>
            );
        default:
            return (
                <mesh>
                    <boxGeometry args={[1.5, 1.5, 1.5]} />
                    {material}
                </mesh>
            );
    }
}

export function SolutionIcon3D({ iconType }: SolutionIcon3DProps) {
    return (
        // The container needs explicit height/width for the WebGL Canvas
        <div className="w-20 h-20 mb-4 cursor-grab active:cursor-grabbing">
            <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }} dpr={[1, 2]}>
                <ambientLight intensity={0.5} />
                <directionalLight
                    position={[5, 5, 5]}
                    intensity={1}
                    color="#ffffff"
                />
                {/* Brand-colored dramatic light from below */}
                <pointLight
                    position={[-2, -2, -2]}
                    intensity={2}
                    color="#A30005"
                />

                <Float speed={3} rotationIntensity={1.5} floatIntensity={2}>
                    <RotatingShape>
                        <ShapeModel iconType={iconType} />
                    </RotatingShape>
                </Float>

                {/* Environment gives the 3D metals realistic reflections */}
                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
