import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type CameraPreset = "isometric" | "satellite" | "shore";

interface UseCycloneThreeSceneOptions {
  isPlaying: boolean;
  speedMultiplier: number;
  simulatedWindSpeed: number;
  surgeHeightMeters: number;
  showOceanWireframe: boolean;
}

function getAdaptiveParticleCount(): number {
  if (typeof window === "undefined") return 8000;
  const isSmallScreen = window.innerWidth < 768;
  const lowCores = typeof navigator !== "undefined" && (navigator.hardwareConcurrency || 4) <= 4;
  if (isSmallScreen || lowCores) return 5500;
  return 11000;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useCycloneThreeScene({
  isPlaying,
  speedMultiplier,
  simulatedWindSpeed,
  surgeHeightMeters,
  showOceanWireframe,
}: UseCycloneThreeSceneOptions) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const oceanMeshRef = useRef<THREE.Mesh | null>(null);
  const [particleCount] = useState<number>(getAdaptiveParticleCount);

  // Live simulation parameters stored in refs so WebGL context is never torn down on slider drags
  const paramsRef = useRef({
    isPlaying,
    speedMultiplier,
    simulatedWindSpeed,
    surgeHeightMeters,
  });

  useEffect(() => {
    paramsRef.current = {
      isPlaying,
      speedMultiplier,
      simulatedWindSpeed,
      surgeHeightMeters,
    };
  }, [isPlaying, speedMultiplier, simulatedWindSpeed, surgeHeightMeters]);

  const isDraggingRef = useRef<boolean>(false);
  const previousMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const cameraRotationRef = useRef<{ theta: number; phi: number; radius: number }>({
    theta: Math.PI / 4,
    phi: Math.PI / 3.2,
    radius: 75,
  });

  const updateCameraPosition = useCallback(() => {
    const camera = cameraRef.current;
    if (!camera) return;
    const { theta, phi, radius } = cameraRotationRef.current;
    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);
    camera.position.set(x, Math.max(8, y), z);
    camera.lookAt(0, 3, 0);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e8f2fa");
    scene.fog = new THREE.FogExp2("#e8f2fa", 0.007);

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 550;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.5, 500);
    cameraRef.current = camera;
    updateCameraPosition();

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.replaceChildren(renderer.domElement);

    let animFrameId: number | null = null;
    let isTabVisible = typeof document === "undefined" || !document.hidden;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      if (animFrameId !== null) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      }
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost, false);

    // Studio lighting
    scene.add(new THREE.AmbientLight("#bfe0f8", 1.2));
    const sunLight = new THREE.DirectionalLight("#fff7ed", 2.2);
    sunLight.position.set(40, 60, 30);
    sunLight.castShadow = true;
    scene.add(sunLight);
    const rimLight = new THREE.DirectionalLight("#38bdf8", 1.4);
    rimLight.position.set(-40, 25, -40);
    scene.add(rimLight);

    // Ocean mesh
    const oceanGeometry = new THREE.PlaneGeometry(130, 130, 56, 56);
    oceanGeometry.rotateX(-Math.PI / 2);
    const basePositions = oceanGeometry.attributes.position.array.slice();
    const oceanMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0284c7"),
      roughness: 0.25,
      metalness: 0.15,
      wireframe: false,
      transparent: true,
      opacity: 0.88,
      flatShading: true,
    });
    const oceanMesh = new THREE.Mesh(oceanGeometry, oceanMaterial);
    oceanMesh.position.y = -2;
    scene.add(oceanMesh);
    oceanMeshRef.current = oceanMesh;

    // Coastline & beach
    const coastGeo = new THREE.BoxGeometry(45, 4, 130);
    const coastMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#86efac"),
      roughness: 0.8,
      metalness: 0.05,
    });
    const coastMesh = new THREE.Mesh(coastGeo, coastMat);
    coastMesh.position.set(50, -1, 0);
    scene.add(coastMesh);

    const sandGeo = new THREE.BoxGeometry(8, 3.8, 130);
    const sandMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#fde68a"),
      roughness: 0.9,
    });
    const sandMesh = new THREE.Mesh(sandGeo, sandMat);
    sandMesh.position.set(24, -1, 0);
    scene.add(sandMesh);

    // Spiral vortex particles (reusing a single scratch Color to avoid allocations)
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    const particleRadii = new Float32Array(particleCount);
    const particleAngles = new Float32Array(particleCount);

    const spiralArms = 4;
    const colorCore = new THREE.Color("#06b6d4");
    const colorEyewall = new THREE.Color("#f97316");
    const colorOuter = new THREE.Color("#0284c7");
    const colorCloud = new THREE.Color("#ffffff");
    const scratchColor = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const arm = i % spiralArms;
      const armOffset = (arm * 2 * Math.PI) / spiralArms;
      const r = 1.5 + Math.pow(Math.random(), 1.8) * 36;
      particleRadii[i] = r;

      const angle = armOffset + Math.log(r + 0.1) * 2.8 + (Math.random() - 0.5) * 0.45;
      particleAngles[i] = angle;

      let y = 1.5 + Math.random() * 4.5;
      if (r < 7) {
        y = 2 + (1 - r / 7) * 9 + Math.random() * 3.5;
      } else if (r < 18) {
        y = 2 + (1 - r / 18) * 4.5 + Math.random() * 2.5;
      }

      particlePositions[i * 3] = r * Math.cos(angle);
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = r * Math.sin(angle);

      if (r < 6) {
        scratchColor.lerpColors(colorCore, colorEyewall, r / 6);
      } else if (r < 18) {
        scratchColor.lerpColors(colorEyewall, colorOuter, (r - 6) / 12);
      } else {
        scratchColor.lerpColors(colorOuter, colorCloud, Math.min(1, (r - 18) / 20));
      }
      scratchColor.offsetHSL(0, 0, (Math.random() - 0.5) * 0.1);

      particleColors[i * 3] = scratchColor.r;
      particleColors[i * 3 + 1] = scratchColor.g;
      particleColors[i * 3 + 2] = scratchColor.b;
      particleSpeeds[i] = (1 / Math.sqrt(Math.max(1.2, r))) * 1.8;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.4, "rgba(255,255,255,0.85)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);
    const particleMaterial = new THREE.PointsMaterial({
      size: 1.4,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const cycloneParticles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(cycloneParticles);

    const eyeRingGeo = new THREE.RingGeometry(1.2, 2.0, 32);
    eyeRingGeo.rotateX(-Math.PI / 2);
    const eyeRingMat = new THREE.MeshBasicMaterial({
      color: "#06b6d4",
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const eyeRingMesh = new THREE.Mesh(eyeRingGeo, eyeRingMat);
    eyeRingMesh.position.set(0, 0.5, 0);
    scene.add(eyeRingMesh);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        if (newW > 0 && newH > 0) {
          camera.aspect = newW / newH;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
        }
      }
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    const reduceMotion = prefersReducedMotion();

    const animate = () => {
      if (!isTabVisible) {
        animFrameId = null;
        return;
      }
      animFrameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsedTime = clock.getElapsedTime();
      const { isPlaying: playing, speedMultiplier: mult, simulatedWindSpeed: wind, surgeHeightMeters: surge } =
        paramsRef.current;

      const activeMotion = playing && !reduceMotion;
      const animSpeed = activeMotion ? (wind / 140) * mult : 0;

      if (activeMotion) {
        const posAttr = particleGeometry.attributes.position as THREE.BufferAttribute;
        const positions = posAttr.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const r = particleRadii[i];
          particleAngles[i] += particleSpeeds[i] * animSpeed * delta * 2.2;
          const newAngle = particleAngles[i];
          positions[i * 3] = r * Math.cos(newAngle);
          positions[i * 3 + 2] = r * Math.sin(newAngle);
          positions[i * 3 + 1] += Math.sin(elapsedTime * 2 + r) * 0.015 * animSpeed;
        }
        posAttr.needsUpdate = true;

        const oceanPosAttr = oceanGeometry.attributes.position as THREE.BufferAttribute;
        const oceanPos = oceanPosAttr.array as Float32Array;
        const surgeFactor = (surge || 3.5) / 3.0;

        for (let i = 0; i < oceanPos.length; i += 3) {
          const x = basePositions[i];
          const z = basePositions[i + 2];
          const distToEye = Math.sqrt(x * x + z * z);
          const wavePhase = elapsedTime * 1.8 - distToEye * 0.18;
          const waveHeight =
            Math.sin(wavePhase) * 1.1 * surgeFactor +
            Math.cos(x * 0.25 + elapsedTime * 1.2) * 0.6 +
            Math.sin(z * 0.2 + elapsedTime * 0.9) * 0.4;
          const surgeMound = Math.max(0, 1 - distToEye / 30) * 2.8 * surgeFactor;
          oceanPos[i + 1] = waveHeight + surgeMound;
        }
        oceanPosAttr.needsUpdate = true;
        oceanGeometry.computeVertexNormals();
        eyeRingMesh.rotation.y += delta * 0.8;
      }

      renderer.render(scene, camera);
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && animFrameId === null) {
        clock.getDelta();
        animate();
      } else if (!isTabVisible && animFrameId !== null) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    animate();

    return () => {
      if (animFrameId !== null) cancelAnimationFrame(animFrameId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      particleGeometry.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();
      oceanGeometry.dispose();
      oceanMaterial.dispose();
      coastGeo.dispose();
      coastMat.dispose();
      sandGeo.dispose();
      sandMat.dispose();
      eyeRingGeo.dispose();
      eyeRingMat.dispose();
      renderer.dispose();
      oceanMeshRef.current = null;
      cameraRef.current = null;
    };
  }, [particleCount, updateCameraPosition]);

  useEffect(() => {
    if (oceanMeshRef.current) {
      const mat = oceanMeshRef.current.material as THREE.MeshStandardMaterial;
      mat.wireframe = showOceanWireframe;
      mat.needsUpdate = true;
    }
  }, [showOceanWireframe]);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    previousMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - previousMouseRef.current.x;
    const deltaY = e.clientY - previousMouseRef.current.y;
    cameraRotationRef.current.theta -= deltaX * 0.007;
    cameraRotationRef.current.phi = Math.max(
      0.15,
      Math.min(Math.PI / 2.05, cameraRotationRef.current.phi - deltaY * 0.007)
    );
    previousMouseRef.current = { x: e.clientX, y: e.clientY };
    updateCameraPosition();
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    cameraRotationRef.current.radius = Math.max(
      35,
      Math.min(130, cameraRotationRef.current.radius + e.deltaY * 0.05)
    );
    updateCameraPosition();
  };

  const applyPresetView = useCallback(
    (preset: CameraPreset) => {
      if (preset === "satellite") {
        cameraRotationRef.current = { theta: 0, phi: 0.15, radius: 82 };
      } else if (preset === "shore") {
        cameraRotationRef.current = { theta: 0.05, phi: Math.PI / 2.3, radius: 52 };
      } else {
        cameraRotationRef.current = { theta: Math.PI / 4, phi: Math.PI / 3.2, radius: 75 };
      }
      updateCameraPosition();
    },
    [updateCameraPosition]
  );

  const nudgeCamera = useCallback(
    (dTheta: number, dPhi: number, dRadius = 0) => {
      cameraRotationRef.current.theta += dTheta;
      cameraRotationRef.current.phi = Math.max(
        0.15,
        Math.min(Math.PI / 2.05, cameraRotationRef.current.phi + dPhi)
      );
      cameraRotationRef.current.radius = Math.max(
        35,
        Math.min(130, cameraRotationRef.current.radius + dRadius)
      );
      updateCameraPosition();
    },
    [updateCameraPosition]
  );

  return {
    containerRef,
    particleCount,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleWheel,
    applyPresetView,
    nudgeCamera,
  };
}
