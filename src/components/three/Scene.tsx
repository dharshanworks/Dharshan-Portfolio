"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Shadow } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as T from "three";
import { buildModel } from "./model";
import type { SceneProps } from "./Viewer";

function Infrastructure({ kind, view, paused, ready, fail }: SceneProps) {
  const { gl, size } = useThree();
  const compact = size.width < 500;
  const model = useMemo(() => buildModel(kind, compact), [kind, compact]);
  const clock = useRef(0);
  const sent = useRef(false);
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", fail);
    return () => {
      canvas.removeEventListener("webglcontextlost", fail);
      model.group.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          obj.material.dispose();
          if (obj instanceof T.InstancedMesh) obj.dispose();
        }
      });
    };
  }, [model, gl, fail]);
  useFrame(({ camera, pointer }, delta) => {
    const dt = Math.min(delta, 0.08);
    const t = (clock.current += paused ? 0 : dt);
    const scroll =
      kind === "hero" && !paused
        ? Math.min(1, Math.max(0, window.scrollY / window.innerHeight))
        : 0;
    const angle =
      [0.61, -0.36, 1.41][view] +
      (paused ? 0 : pointer.x * 0.12) +
      scroll * 0.23;
    const tilt = 0.49 + (paused ? 0 : pointer.y * 0.06) + scroll * 0.28;
    const ease = paused || !sent.current ? 1 : 1 - Math.exp(-dt * 4);
    camera.position.x += (Math.sin(angle) * 14 - camera.position.x) * ease;
    camera.position.z += (Math.cos(angle) * 14 - camera.position.z) * ease;
    camera.position.y +=
      (1.07 + Math.tan(tilt) * 14 - camera.position.y) * ease;
    camera.lookAt(0, 1.07, 0);
    camera.zoom = Math.min(size.width / 9.35, size.height / 7.6);
    camera.updateProjectionMatrix();
    model.animate(t, scroll, paused);
    if (!sent.current) {
      sent.current = true;
      requestAnimationFrame(ready);
    }
  });
  return (
    <>
      <primitive object={model.group} />
      {model.units.map(({ at: [x, y, z] }, i) => (
        <Shadow
          key={i}
          position={[x, i === 1 ? 0.79 : y - 0.56, z]}
          scale={i === 1 ? [2.6, 1.6, 1] : [4.4, 3.8, 1]}
          color="#274576"
          opacity={i === 1 ? 0.42 : 0.55}
        />
      ))}
      <hemisphereLight args={["#eef5ff", "#9eb6e5", 1.34]} />
      <directionalLight position={[-5, 9, 4]} intensity={2.2} />
      <directionalLight position={[4, 4, -5]} intensity={1.1} color="#c1dbff" />
      <Environment resolution={128} frames={1}>
        <Lightformer
          intensity={3}
          position={[0, 6, 0]}
          rotation-x={Math.PI / 2}
          scale={[10, 6, 1]}
        />
        <Lightformer
          intensity={4}
          position={[-5, 2, 1]}
          rotation-y={Math.PI / 2}
          scale={[3, 8, 1]}
        />
        <Lightformer
          intensity={2}
          position={[5, 5, 4]}
          rotation-y={-Math.PI / 2}
          scale={[6, 6, 1]}
        />
      </Environment>
    </>
  );
}
export default function Scene(props: SceneProps) {
  return (
    <Canvas
      orthographic
      frameloop={props.paused ? "demand" : "always"}
      dpr={[1, window.innerWidth < 700 ? 1.25 : 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      flat
    >
      <Infrastructure {...props} />
    </Canvas>
  );
}
