import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import FloatingBloodDrop from '../common/FloatingBloodDrop';

/**
 * BloodDrop3D - Interactive, realistic 3D blood droplet rendered via Three.js.
 * Features:
 * - Mathematical organic teardrop profile using LatheGeometry
 * - Realistic liquid glass/blood material with clearcoat, specular highlight, and transmission
 * - Medical heartbeat pulse rhythm + undulating float
 * - Interactive mouse tracking with smooth lerp
 * - Floating ambient red-cell/platelet micro-particles
 * - Off-screen pause via IntersectionObserver (zero GPU waste)
 * - Automatic fallback to high-fidelity SVG FloatingBloodDrop if WebGL is unavailable or fails
 * - Full prefers-reduced-motion compliance
 */
const BloodDrop3D = ({
  size = 280,
  bloodGroup = '',
  interactive = true,
  showParticles = true,
  className = '',
  style = {}
}) => {
  const mountRef = useRef(null);
  const [webGLSupported, setWebGLSupported] = useState(true);
  const mousePos = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setWebGLSupported(false);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    // Test WebGL support safely
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGLSupported(false);
        return;
      }
    } catch {
      setWebGLSupported(false);
      return;
    }

    let animationFrameId;
    let isVisible = true;

    // 1. Scene setup
    const scene = new THREE.Scene();

    const width = container.clientWidth || size;
    const height = container.clientHeight || size;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.2;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('WebGL initialization failed, falling back:', e);
      setWebGLSupported(false);
      return;
    }

    // 2. Teardrop Geometry
    // Smooth parametric teardrop profile: t from 0 (top tip) to 1 (bottom rounded bulb)
    const points = [];
    const segments = 40;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      // y from +1.4 (top tip) to -1.3 (bottom rounded base)
      const y = (0.5 - t) * 2.65;
      // organic teardrop radius: starts sharp at 0, blooms to bulbous base, rounds off at bottom
      const r = Math.sin(t * Math.PI) * Math.pow(t, 0.42) * 1.18;
      points.push(new THREE.Vector2(Math.max(0, r), y));
    }
    const dropGeometry = new THREE.LatheGeometry(points, 52);
    dropGeometry.computeVertexNormals();

    // 3. Realistic Liquid Blood Physical Material
    const dropMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#C62828'), // Deep medical red
      emissive: new THREE.Color('#450505'),
      roughness: 0.12,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transmission: 0.28, // slight liquid light penetration
      ior: 1.35, // refractive index of blood/water
      reflectivity: 0.85
    });

    const dropMesh = new THREE.Mesh(dropGeometry, dropMaterial);
    scene.add(dropMesh);

    // 4. Subtle Inner Specular Core (gives luminous depth to the blood volume)
    const coreGeometry = new THREE.LatheGeometry(
      points.map((p) => new THREE.Vector2(p.x * 0.75, p.y * 0.75)),
      32
    );
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#E53935'),
      transparent: true,
      opacity: 0.4
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    dropMesh.add(coreMesh);

    // 5. Orbiting Micro-Platelet Particles
    let particleSystem = null;
    let particleGeo = null;
    let particleMat = null;

    if (showParticles) {
      const particleCount = 28;
      particleGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const speeds = new Float32Array(particleCount);
      const angles = new Float32Array(particleCount);
      const radii = new Float32Array(particleCount);

      for (let i = 0; i < particleCount; i++) {
        const radius = 1.4 + Math.random() * 1.2;
        const angle = Math.random() * Math.PI * 2;
        const y = (Math.random() - 0.5) * 2.8;

        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = Math.sin(angle) * radius;

        speeds[i] = 0.4 + Math.random() * 0.6;
        angles[i] = angle;
        radii[i] = radius;
      }

      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      // Circular canvas texture for smooth soft particle dots
      const dotCanvas = document.createElement('canvas');
      dotCanvas.width = 32;
      dotCanvas.height = 32;
      const dotCtx = dotCanvas.getContext('2d');
      const grad = dotCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255, 100, 100, 0.95)');
      grad.addColorStop(0.5, 'rgba(229, 57, 53, 0.6)');
      grad.addColorStop(1, 'rgba(198, 40, 40, 0)');
      dotCtx.fillStyle = grad;
      dotCtx.fillRect(0, 0, 32, 32);

      const dotTexture = new THREE.CanvasTexture(dotCanvas);

      particleMat = new THREE.PointsMaterial({
        size: 0.16,
        map: dotTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      particleSystem = new THREE.Points(particleGeo, particleMat);
      particleSystem.userData = { speeds, angles, radii };
      scene.add(particleSystem);
    }

    // 6. Medical Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    // Key front-top light for liquid specular highlight
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(2.5, 4, 3.5);
    scene.add(keyLight);

    // Back rim light for radiant edge glow
    const rimLight = new THREE.PointLight(0xff6b6b, 2.8, 10);
    rimLight.position.set(-3, -1.5, -2);
    scene.add(rimLight);

    // Subtle bottom bounce light
    const bounceLight = new THREE.PointLight(0xffcdd2, 1.2, 8);
    bounceLight.position.set(0, -3.5, 2);
    scene.add(bounceLight);

    // 7. Mouse Interaction Handlers
    const handlePointerMove = (e) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mousePos.current.targetX = x * 0.45;
      mousePos.current.targetY = y * 0.35;
    };

    const handlePointerLeave = () => {
      mousePos.current.targetX = 0;
      mousePos.current.targetY = 0;
    };

    if (interactive) {
      container.addEventListener('pointermove', handlePointerMove);
      container.addEventListener('pointerleave', handlePointerLeave);
    }

    // 8. Visibility Observer (Pause when off-screen to preserve battery & CPU)
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { threshold: 0.05 });
    observer.observe(container);

    // 9. Resize Handling
    const handleResize = () => {
      if (!container || !renderer) return;
      const newWidth = container.clientWidth || size;
      const newHeight = container.clientHeight || size;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // 10. Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerping
      mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.08;
      mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.08;

      // Base rotation + mouse tilt
      dropMesh.rotation.y = elapsedTime * 0.65 + mousePos.current.x;
      dropMesh.rotation.x = Math.sin(elapsedTime * 0.8) * 0.08 + mousePos.current.y;
      dropMesh.rotation.z = Math.cos(elapsedTime * 0.6) * 0.05;

      // Gentle vertical float
      dropMesh.position.y = Math.sin(elapsedTime * 1.6) * 0.12;

      // Biological Heartbeat Pulse rhythm:
      // Double pulse beat: 'lub-dub'
      const beatCycle = (elapsedTime * 1.1) % 1;
      let pulse = 0;
      if (beatCycle < 0.12) {
        pulse = Math.sin((beatCycle / 0.12) * Math.PI) * 0.06;
      } else if (beatCycle > 0.18 && beatCycle < 0.32) {
        pulse = Math.sin(((beatCycle - 0.18) / 0.14) * Math.PI) * 0.04;
      }

      const currentScale = 1 + pulse;
      dropMesh.scale.set(currentScale, currentScale + pulse * 0.4, currentScale);

      // Animate orbiting platelets
      if (particleSystem && particleGeo) {
        const posAttr = particleGeo.attributes.position;
        const { speeds, angles, radii } = particleSystem.userData;
        for (let i = 0; i < speeds.length; i++) {
          angles[i] += speeds[i] * 0.015;
          const x = Math.cos(angles[i]) * radii[i];
          const z = Math.sin(angles[i]) * radii[i];
          posAttr.setX(i, x);
          posAttr.setZ(i, z);
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 11. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      resizeObserver.disconnect();

      if (interactive) {
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerleave', handlePointerLeave);
      }

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      }

      dropGeometry.dispose();
      dropMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      if (particleGeo) particleGeo.dispose();
      if (particleMat) particleMat.dispose();
    };
  }, [size, interactive, showParticles]);

  if (!webGLSupported) {
    return (
      <FloatingBloodDrop
        size={size}
        bloodGroup={bloodGroup}
        showPulse={true}
        className={className}
        style={style}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      className={`position-relative d-inline-flex align-items-center justify-content-center ${className}`}
      style={{
        width: typeof size === 'number' ? `${size}px` : size,
        height: typeof size === 'number' ? `${size}px` : size,
        touchAction: 'none',
        ...style
      }}
    >
      {bloodGroup && (
        <div
          className="position-absolute text-white fw-extrabold user-select-none pointer-events-none"
          style={{
            zIndex: 4,
            fontSize: typeof size === 'number' ? `${Math.round(size * 0.16)}px` : '1.4rem',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.65), 0 0 16px rgba(198, 40, 40, 0.8)',
            letterSpacing: '0.04em',
            transform: 'translateY(12%)'
          }}
        >
          {bloodGroup}
        </div>
      )}
    </div>
  );
};

export default BloodDrop3D;

