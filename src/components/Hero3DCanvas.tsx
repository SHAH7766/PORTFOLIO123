"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080a0a, 0.04);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    const isMobile = window.innerWidth < 768;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.appendChild(renderer.domElement);

    // ROOT 3D GROUP for responsive cursor parallax
    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    // 1. CHROME & GLASS METALLIC INNER TORUS KNOT / SPHERE
    const coreGeometry = new THREE.TorusKnotGeometry(1.3, 0.42, 128, 32, 2, 3);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1a2420,
      emissive: 0x183018,
      emissiveIntensity: 0.35,
      roughness: 0.12,
      metalness: 0.88,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.95,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    sceneGroup.add(coreMesh);

    // 2. OUTER FLOATING ELECTRIC LIME WIREFRAME ICOSAHEDRON
    const outerGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xc6ff4d,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const outerCage = new THREE.Mesh(outerGeo, outerMat);
    sceneGroup.add(outerCage);

    // 3. SECONDARY DELICATE GEOMETRIC ORBITAL RING
    const ringGeo = new THREE.TorusGeometry(3.0, 0.015, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc6ff4d,
      transparent: true,
      opacity: 0.45,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI / 3;
    orbitalRing.rotation.y = Math.PI / 6;
    sceneGroup.add(orbitalRing);

    const ringGeo2 = new THREE.TorusGeometry(3.4, 0.008, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x929b96,
      transparent: true,
      opacity: 0.25,
    });
    const orbitalRing2 = new THREE.Mesh(ringGeo2, ringMat2);
    orbitalRing2.rotation.x = -Math.PI / 4;
    sceneGroup.add(orbitalRing2);

    // 4. FLOATING PARTICLES (ELECTRIC LIME + CYAN/WHITE)
    const particleCount = isMobile ? 350 : 800;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    const limeColor = new THREE.Color(0xc6ff4d);
    const dimColor = new THREE.Color(0x2a3832);
    const whiteColor = new THREE.Color(0xf5f7f2);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Spread in a spherical space around center
      const radius = 3.5 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi) - 1.0;

      scales[i] = Math.random() * 2.5 + 0.5;

      const pick = Math.random();
      const c = pick > 0.5 ? limeColor : pick > 0.2 ? dimColor : whiteColor;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Particle texture generator (soft round dot)
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.3, "rgba(198,255,77,0.8)");
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 32, 32);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    sceneGroup.add(particles);

    // 5. LIGHTING
    const ambientLight = new THREE.AmbientLight(0x0e1412, 1.8);
    scene.add(ambientLight);

    const limePointLight = new THREE.PointLight(0xc6ff4d, 3.5, 14);
    limePointLight.position.set(2.5, 3, 2.5);
    scene.add(limePointLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 2.0);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const secondaryGlow = new THREE.PointLight(0x356635, 2.0, 10);
    secondaryGlow.position.set(-3, -2, 2);
    scene.add(secondaryGlow);

    // INTERACTION / PARALLAX
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      mouseX = (e.clientX - halfW) / halfW;
      mouseY = (e.clientY - halfH) / halfH;
    };

    if (!isMobile && !prefersReducedMotion) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    // RESIZE LISTENER
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // ANIMATION LOOP
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow
      targetX += (mouseX - targetX) * 0.045;
      targetY += (mouseY - targetY) * 0.045;

      if (!prefersReducedMotion) {
        // Core rotation
        coreMesh.rotation.x = elapsedTime * 0.22 + targetY * 0.4;
        coreMesh.rotation.y = elapsedTime * 0.35 + targetX * 0.5;

        // Outer cage rotation (counter-phase)
        outerCage.rotation.x = -elapsedTime * 0.12 - targetY * 0.25;
        outerCage.rotation.y = -elapsedTime * 0.18 - targetX * 0.35;

        // Rings rotation
        orbitalRing.rotation.z = elapsedTime * 0.15;
        orbitalRing2.rotation.z = -elapsedTime * 0.1;

        // Subtle group parallax
        sceneGroup.rotation.y = targetX * 0.25;
        sceneGroup.rotation.x = -targetY * 0.25;

        // Oscillate lime light
        limePointLight.position.x = Math.sin(elapsedTime * 0.7) * 3 + targetX * 1.5;
        limePointLight.position.y = Math.cos(elapsedTime * 0.8) * 3 - targetY * 1.5;

        // Particle subtle drift
        particles.rotation.y = elapsedTime * 0.035;
      }

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);

      coreGeometry.dispose();
      coreMaterial.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();
      renderer.dispose();

      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
