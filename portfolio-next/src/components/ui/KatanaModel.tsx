"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Skill } from "@/types";
import { MODEL_URL } from "@/lib/assetPreloader";

interface KatanaModelProps {
  skill: Skill;
  index: number;
  smoothedOffsetRef: React.MutableRefObject<number>;
  isHovered: boolean;
  isCenter: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onClick: () => void;
  tiltAngle?: number;
}

// ── Mathematical constants for authentic Katana circular arc ──
const ARC_RADIUS = 3.880;
const ARC_YC = -3.856;
const ARC_ZC = -0.362;
// Subtle unsheathe: exposes golden habaki and forged blade bevel without over-extending
const MAX_DRAW = 0.29;

let cachedGoldMat: THREE.MeshStandardMaterial | null = null;
let cachedSamegawaMat: THREE.MeshStandardMaterial | null = null;
let cachedMatteBlackMat: THREE.MeshStandardMaterial | null = null;
let cachedBladeMat: THREE.MeshStandardMaterial | null = null;
const creasedBladeCache = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>();
const bladeProfileCache = new WeakMap<
  THREE.BufferGeometry,
  { minR: number; maxR: number; edgeSide: number }
>();

function analyzeBladeProfile(geo: THREE.BufferGeometry) {
  const cached = bladeProfileCache.get(geo);
  if (cached) return cached;

  const pos = geo.getAttribute("position");
  let minR = Infinity;
  let maxR = -Infinity;
  let lowXSum = 0;
  let lowCount = 0;
  let highXSum = 0;
  let highCount = 0;

  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (z > -0.65 && z < -0.05) {
      const r = Math.hypot(y - ARC_YC, z - ARC_ZC);
      if (r < minR) minR = r;
      if (r > maxR) maxR = r;
    }
  }

  const midR = (minR + maxR) * 0.5;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (z > -0.65 && z < -0.05) {
      const r = Math.hypot(y - ARC_YC, z - ARC_ZC);
      if (r < midR) {
        lowXSum += Math.abs(x);
        lowCount++;
      } else {
        highXSum += Math.abs(x);
        highCount++;
      }
    }
  }

  const avgLowX = lowCount ? lowXSum / lowCount : 0;
  const avgHighX = highCount ? highXSum / highCount : 0;
  // Thinner tapered side is the razor cutting edge (Ha)
  const edgeSide = avgHighX <= avgLowX ? 1.0 : -1.0;
  const result = { minR, maxR, edgeSide };
  bladeProfileCache.set(geo, result);
  return result;
}

function getCreasedBladeGeometry(source: THREE.BufferGeometry): THREE.BufferGeometry {
  const cached = creasedBladeCache.get(source);
  if (cached) return cached;
  const creased = toCreasedNormals(source.clone(), THREE.MathUtils.degToRad(24));
  creasedBladeCache.set(source, creased);
  return creased;
}

function getBladeMaterial(profile: { minR: number; maxR: number; edgeSide: number }) {
  if (cachedBladeMat) return cachedBladeMat;

  const mat = new THREE.MeshStandardMaterial({
    color: "#d8e2ee",
    metalness: 0.90,
    roughness: 0.14,
    envMapIntensity: 2.6,
    side: THREE.DoubleSide,
  });

  mat.customProgramCacheKey = () => "tamahagane-blade-v2";
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uMinR = { value: profile.minR };
    shader.uniforms.uMaxR = { value: profile.maxR };
    shader.uniforms.uEdgeSide = { value: profile.edgeSide };

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBladePos;
        varying vec3 vBladeNormalView;`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vBladePos = position;
        vBladeNormalView = normalize(normalMatrix * objectNormal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBladePos;
        varying vec3 vBladeNormalView;
        uniform float uMinR;
        uniform float uMaxR;
        uniform float uEdgeSide;`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float rBlade = length(vBladePos.yz - vec2(${ARC_YC.toFixed(3)}, ${ARC_ZC.toFixed(3)}));
        float rawT = clamp((rBlade - uMinR) / max(uMaxR - uMinR, 0.001), 0.0, 1.0);
        float edgeT = uEdgeSide > 0.0 ? rawT : (1.0 - rawT);

        // Anti-aliased screen-space transitions to prevent sub-pixel stair-stepping
        float fw = max(fwidth(edgeT), 0.015);
        float hamonLine = 0.68 + 0.045 * sin(vBladePos.z * 48.0) + 0.018 * sin(vBladePos.z * 110.0 + 1.3);
        float haMask = smoothstep(hamonLine - fw, hamonLine + fw, edgeT);
        float nioiBand = exp(-pow((edgeT - hamonLine) / 0.04, 2.0));
        float shinogiRidge = smoothstep(0.0020, 0.0034, abs(vBladePos.x));
        float fresnelRim = pow(1.0 - abs(vBladeNormalView.z), 2.2);

        vec3 jiColor = vec3(0.56, 0.62, 0.70);   // Polished gunmetal Ji steel
        vec3 haColor = vec3(0.94, 0.97, 1.00);   // Gleaming tempered Yakiba cutting edge
        vec3 nioiColor = vec3(1.00, 1.00, 1.00); // Bright frosted Hamon wave

        diffuseColor.rgb = mix(jiColor, haColor, haMask);
        diffuseColor.rgb = mix(diffuseColor.rgb, nioiColor, clamp(nioiBand * 0.55 + shinogiRidge * 0.25 + fresnelRim * 0.28, 0.0, 1.0));`
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        float rRough = length(vBladePos.yz - vec2(${ARC_YC.toFixed(3)}, ${ARC_ZC.toFixed(3)}));
        float rawTR = clamp((rRough - uMinR) / max(uMaxR - uMinR, 0.001), 0.0, 1.0);
        float edgeTR = uEdgeSide > 0.0 ? rawTR : (1.0 - rawTR);
        float fwR = max(fwidth(edgeTR), 0.015);
        float hamonR = 0.68 + 0.045 * sin(vBladePos.z * 48.0) + 0.018 * sin(vBladePos.z * 110.0 + 1.3);
        float haMaskR = smoothstep(hamonR - fwR, hamonR + fwR, edgeTR);
        float nioiR = exp(-pow((edgeTR - hamonR) / 0.04, 2.0));
        float razorEdge = smoothstep(0.90, 1.0, edgeTR);

        float bRough = mix(0.08, 0.16, haMaskR);
        bRough = mix(bRough, 0.28, nioiR * 0.7);
        bRough = mix(bRough, 0.04, razorEdge);
        roughnessFactor = bRough;`
      );
  };

  cachedBladeMat = mat;
  return cachedBladeMat;
}

function getStaticMaterials() {
  if (!cachedGoldMat) {
    cachedGoldMat = new THREE.MeshStandardMaterial({
      color: "#e8c258",
      metalness: 0.95,
      roughness: 0.14,
      envMapIntensity: 2.2,
    });
  }
  if (!cachedSamegawaMat) {
    cachedSamegawaMat = new THREE.MeshStandardMaterial({
      color: "#eae8e4",
      roughness: 0.68,
      metalness: 0.05,
    });
  }
  if (!cachedMatteBlackMat) {
    cachedMatteBlackMat = new THREE.MeshStandardMaterial({
      color: "#151518",
      metalness: 0.8,
      roughness: 0.25,
      envMapIntensity: 1.4,
    });
  }
  return {
    gold: cachedGoldMat,
    samegawa: cachedSamegawaMat,
    matteBlack: cachedMatteBlackMat,
  };
}

export default function KatanaModel({
  skill,
  index,
  smoothedOffsetRef,
  isHovered,
  isCenter,
  onHoverStart,
  onHoverEnd,
  onClick,
  tiltAngle = 37,
}: KatanaModelProps) {
  const parentRef = useRef<THREE.Group>(null);
  const orientRef = useRef<THREE.Group>(null);
  const swordMoveRef = useRef<THREE.Group>(null);
  const pointerPosRef = useRef({ x: 0, y: 0 });
  const reducedMotionRef = useRef(false);

  const gltf = useGLTF(MODEL_URL);

  useEffect(() => {
    if (typeof window !== "undefined") {
      reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
  }, []);

  const { swordGroup, scabbardGroup } = useMemo(() => {
    const swordParts = new Set([
      "Katana_Blade",
      "Tsuba",
      "Habaki",
      "Seppa_Front",
      "Seppa_Back",
      "Fuchi",
      "Tsuka_Core",
      "Tsuka_Ito",
      "Menuki",
      "Kashira",
    ]);

    const scabbardParts = new Set([
      "Saya",
      "Kojiri",
      "Kurikata",
      "Shitodome",
      "Sageo",
    ]);

    const sGroup = new THREE.Group();
    sGroup.name = "SwordGroup";
    const scGroup = new THREE.Group();
    scGroup.name = "ScabbardGroup";

    const cloned = gltf.scene.clone(true);
    const baseColor = new THREE.Color(skill.color);
    const scabbardLacquer = new THREE.Color("#07080a").lerp(baseColor, 0.14);
    const staticMats = getStaticMaterials();

    cloned.traverse((child: THREE.Object3D) => {
      const nameLower = child.name.toLowerCase();

      if (
        nameLower.includes("stick") ||
        nameLower.includes("loop") ||
        child.name === "Shitodome" ||
        (nameLower.includes("yellow") &&
          child.name !== "Habaki" &&
          child.name !== "Seppa_Front" &&
          child.name !== "Seppa_Back")
      ) {
        child.visible = false;
        return;
      }

      if (child.name === "Sageo") {
        child.visible = true;
      }

      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (["Habaki", "Seppa_Front", "Seppa_Back"].includes(mesh.name)) {
          mesh.material = staticMats.gold;
          return;
        }
        if (mesh.name === "Tsuka_Core") {
          mesh.material = staticMats.samegawa;
          return;
        }
        if (["Kojiri", "Kurikata", "Fuchi", "Kashira"].includes(mesh.name)) {
          mesh.material = staticMats.matteBlack;
          return;
        }

        if (mesh.name === "Katana_Blade") {
          const creasedGeo = getCreasedBladeGeometry(mesh.geometry);
          mesh.geometry = creasedGeo;
          const profile = analyzeBladeProfile(creasedGeo);
          mesh.material = getBladeMaterial(profile);
        } else if (mesh.name === "Saya") {
          mesh.material = new THREE.MeshPhysicalMaterial({
            color: scabbardLacquer,
            metalness: 0.25,
            roughness: 0.08,
            clearcoat: 0.9,
            clearcoatRoughness: 0.06,
            emissive: baseColor.clone().multiplyScalar(0.05),
            envMapIntensity: 1.8,
          });
          mesh.scale.set(1.30, 1.24, 1.0);
        } else if (mesh.material) {
          mesh.material = (mesh.material as THREE.Material).clone();
          const mat = mesh.material as THREE.MeshStandardMaterial;

          if (mesh.name === "Tsuba") {
            mat.metalness = 0.92;
            mat.roughness = 0.22;
            mat.color = new THREE.Color("#22201e");
            mat.emissive = baseColor.clone().multiplyScalar(0.06);
            mat.envMapIntensity = 1.8;
          } else if (mesh.name === "Tsuka_Ito") {
            mat.color = baseColor.clone().lerp(new THREE.Color("#ffffff"), 0.15);
            mat.roughness = 0.45;
            mat.metalness = 0.12;
            mat.emissive = baseColor.clone().multiplyScalar(0.2);
          } else if (mesh.name === "Sageo") {
            mat.color = baseColor.clone().lerp(new THREE.Color("#ffffff"), 0.22);
            mat.roughness = 0.65;
            mat.metalness = 0.08;
            mat.emissive = baseColor.clone().multiplyScalar(0.12);
          }
        }
      }
    });

    const toMove: THREE.Mesh[] = [];
    cloned.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh) {
        toMove.push(child as THREE.Mesh);
      }
    });

    toMove.forEach((mesh) => {
      if (swordParts.has(mesh.name)) {
        sGroup.add(mesh);
      } else if (scabbardParts.has(mesh.name)) {
        scGroup.add(mesh);
      }
    });

    scGroup.position.y = 0.0858;
    return { swordGroup: sGroup, scabbardGroup: scGroup };
  }, [gltf.scene, skill.color]);

  const anim = useRef({
    parentLift: isCenter ? 0.16 : 0,
    swordProgress: isCenter ? MAX_DRAW : 0,
    _parentLift: isCenter ? 0.16 : 0,
    _swordProgress: isCenter ? MAX_DRAW : 0,
    _hoverYaw: 0,
    _hoverPitch: 0,
    curX: index * 1.45,
    curY: -0.64 - 0.08 * index,
    curZ: -index * 1.4,
    curScale: 2.35 * Math.max(0.55, 1.0 - 0.2 * index),
  });

  const tiltRad = THREE.MathUtils.degToRad(tiltAngle);

  useFrame((state, delta) => {
    const a = anim.current;
    const slotDelta = index - smoothedOffsetRef.current;
    const absDelta = Math.abs(slotDelta);
    const isVisible = absDelta <= 2.5;

    if (parentRef.current) {
      parentRef.current.visible = isVisible;
    }
    if (!isVisible) return;

    const dt = Math.min(delta, 0.05);
    const t = 1 - Math.exp(-12 * dt);
    const carouselLerp = 1 - Math.exp(-14 * dt);

    const targetX = Math.sign(slotDelta) * Math.pow(absDelta, 0.95) * 1.45;
    const targetZ = -absDelta * 1.4;
    const targetY = -0.64 - 0.08 * absDelta;
    const targetScale = 2.35 * Math.max(0.55, 1.0 - 0.2 * absDelta);

    a.curX = THREE.MathUtils.lerp(a.curX, targetX, carouselLerp);
    a.curY = THREE.MathUtils.lerp(a.curY, targetY, carouselLerp);
    a.curZ = THREE.MathUtils.lerp(a.curZ, targetZ, carouselLerp);
    a.curScale = THREE.MathUtils.lerp(a.curScale, targetScale, carouselLerp);

    a.parentLift = isCenter ? 0.16 : 0;
    a.swordProgress = isCenter ? MAX_DRAW : 0;

    a._parentLift = THREE.MathUtils.lerp(a._parentLift, a.parentLift, t);
    a._swordProgress = THREE.MathUtils.lerp(a._swordProgress, a.swordProgress, t);

    const idleFloat =
      isCenter && !reducedMotionRef.current
        ? Math.sin(state.clock.elapsedTime * 1.6) * 0.02
        : 0;

    if (parentRef.current) {
      parentRef.current.position.set(
        a.curX + a._parentLift * Math.sin(tiltRad),
        a.curY + a._parentLift * Math.cos(tiltRad) + idleFloat,
        a.curZ
      );
      parentRef.current.scale.setScalar(a.curScale);
    }

    const targetHoverYaw =
      isCenter && isHovered && !reducedMotionRef.current ? pointerPosRef.current.x * 0.14 : 0;
    const targetHoverPitch =
      isCenter && isHovered && !reducedMotionRef.current ? pointerPosRef.current.y * 0.08 : 0;

    a._hoverYaw = THREE.MathUtils.lerp(a._hoverYaw, targetHoverYaw, t);
    a._hoverPitch = THREE.MathUtils.lerp(a._hoverPitch, targetHoverPitch, t);

    if (orientRef.current) {
      const yawAngle = THREE.MathUtils.degToRad(-slotDelta * 5.8);
      orientRef.current.rotation.set(
        -Math.PI / 2 + a._hoverPitch,
        yawAngle + a._hoverYaw,
        -tiltRad,
        "ZYX"
      );
    }

    const s = a._swordProgress;
    const dTheta = s / ARC_RADIUS;
    const arcY = ARC_YC + (-ARC_YC * Math.cos(dTheta) + ARC_ZC * Math.sin(dTheta));
    const arcZ = ARC_ZC + (-ARC_YC * Math.sin(dTheta) - ARC_ZC * Math.cos(dTheta));

    if (swordMoveRef.current) {
      swordMoveRef.current.position.y = arcY;
      swordMoveRef.current.position.z = arcZ;
      swordMoveRef.current.rotation.x = dTheta;
    }
  });

  return (
    <group ref={parentRef}>
      <group ref={orientRef} rotation={[-Math.PI / 2, 0, -tiltRad]}>
        <mesh
          position={[0, 0, -0.05]}
          onPointerEnter={(e) => {
            e.stopPropagation();
            onHoverStart();
          }}
          onPointerMove={(e) => {
            if (!isCenter) return;
            pointerPosRef.current.x = THREE.MathUtils.clamp(e.pointer.x, -1, 1);
            pointerPosRef.current.y = THREE.MathUtils.clamp(e.pointer.y, -1, 1);
          }}
          onPointerLeave={() => {
            pointerPosRef.current = { x: 0, y: 0 };
            onHoverEnd();
          }}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
        >
          <boxGeometry args={[0.6, 0.6, 1.7]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        <primitive object={scabbardGroup} />
        <group ref={swordMoveRef}>
          <primitive object={swordGroup} />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_URL);
