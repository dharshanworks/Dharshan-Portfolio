"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Shadow } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as T from "three";
import { buildModel, type ModelKind } from "./model";
import { getThemeMeta } from "@/config/themes";
import type { SceneProps } from "./Viewer";

const angles = [0.61, -0.36, 1.41];

function Infrastructure({
  kind,
  sceneKind,
  view,
  paused,
  mobile,
  ready,
  fail,
}: SceneProps & { sceneKind: ModelKind }) {
  const { gl, size, invalidate } = useThree();
  const hero = kind === "hero";
  const compact = size.width < 500;
  const activeTheme = getThemeMeta("solar");
  const model = useMemo(
    () => buildModel(sceneKind, compact, activeTheme.id),
    [sceneKind, compact, activeTheme.id],
  );
  const clock = useRef(0);
  const sent = useRef(false);
  const light = useRef<T.DirectionalLight>(null);
  const orbit = useRef({
    angle: angles[view],
    velocity: 0,
    view,
    x: 0,
    y: 0,
    scroll: 0,
  });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!hero || mobile) return;
    const section = gl.domElement.closest<HTMLElement>(".intro");
    if (!section) return;
    const reset = () => {
      target.current.x = target.current.y = 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.current.x = (event.clientX / innerWidth - 0.5) * 2;
      target.current.y = (0.5 - event.clientY / innerHeight) * 2;
    };
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, [gl, hero, mobile]);

  useEffect(() => {
    invalidate();
    if (!hero || paused || !mobile) return;
    const timer = window.setInterval(() => invalidate(), 1000 / 30);
    return () => window.clearInterval(timer);
  }, [mobile, hero, invalidate, paused, view, sceneKind, activeTheme.id]);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", fail);
    return () => {
      canvas.removeEventListener("webglcontextlost", fail);
      model.group.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          const materials = Array.isArray(obj.material)
            ? obj.material
            : [obj.material];
          materials.forEach((m) => m?.dispose());
          if (obj instanceof T.InstancedMesh) obj.dispose();
        }
      });
    };
  }, [model, gl, fail]);

  useFrame(({ camera, pointer }, delta) => {
    const dt = Math.min(delta, 0.08);
    const t = (clock.current += paused ? 0 : dt);
    const pose = orbit.current;
    let angle = angles[view] + (paused ? 0 : pointer.x * 0.12);
    let tilt = 0.49 + (paused ? 0 : pointer.y * 0.06);
    if (hero) {
      if (!paused) {
        if (!mobile) invalidate();
        const offset = pose.angle - angles[view];
        const frequency = 8;
        const decay = Math.exp(-frequency * dt);
        const step = (pose.velocity + frequency * offset) * dt;
        pose.angle = angles[view] + (offset + step) * decay;
        pose.velocity = (pose.velocity - frequency * step) * decay;
        pose.x = T.MathUtils.damp(
          pose.x,
          mobile ? 0 : target.current.x,
          4.5,
          dt,
        );
        pose.y = T.MathUtils.damp(
          pose.y,
          mobile ? 0 : target.current.y,
          4.5,
          dt,
        );
        pose.scroll = T.MathUtils.damp(
          pose.scroll,
          T.MathUtils.clamp(scrollY / innerHeight, 0, 1),
          6,
          dt,
        );
      } else if (pose.view !== view) {
        pose.angle = angles[view];
        pose.velocity = 0;
      }
      pose.view = view;
      const sway = !paused ? Math.sin(t * 0.38) * 0.036 : 0;
      angle = pose.angle + sway + pose.x * 0.078 + pose.scroll * 0.23;
      tilt = 0.49 + pose.y * 0.043 + pose.scroll * 0.28;
      if (light.current) {
        light.current.intensity = 2.2 + Math.sin(t * 0.72) * 0.085;
        light.current.position.x =
          -5 + Math.sin(t * 0.46) * 0.48 + pose.x * 0.32;
      }
    }
    const ease = hero || paused || !sent.current ? 1 : 1 - Math.exp(-dt * 4);
    camera.position.x += (Math.sin(angle) * 14 - camera.position.x) * ease;
    camera.position.z += (Math.cos(angle) * 14 - camera.position.z) * ease;
    camera.position.y +=
      (1.07 + Math.tan(tilt) * 14 - camera.position.y) * ease;
    camera.lookAt(0, 1.07, 0);
    camera.zoom = hero
      ? Math.min(size.width / 9.35, size.height / 7.6)
      : Math.min(size.width / 9.8, size.height / 8.3);
    camera.updateProjectionMatrix();
    model.animate(t, pose.scroll, paused);
    if (!sent.current) {
      sent.current = true;
      requestAnimationFrame(ready);
    }
  });

  const p = activeTheme.three;
  return (
    <>
      <primitive object={model.group} />
      {model.units.map(({ at: [x, y, z] }, i) => (
        <Shadow
          key={i}
          position={[x, i === 1 ? 0.79 : y - 0.56, z]}
          scale={i === 1 ? [2.6, 1.6, 1] : [4.4, 3.8, 1]}
          color={p.shadow}
          opacity={i === 1 ? 0.42 : 0.55}
        />
      ))}
      <hemisphereLight args={[p.hemiSky, p.hemiGround, 1.34]} />
      <directionalLight ref={light} position={[-5, 9, 4]} intensity={2.2} />
      <directionalLight position={[4, 4, -5]} intensity={1.1} color={p.dirAccent} />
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

export default function Scene(props: SceneProps & { sceneKind: ModelKind }) {
  return (
    <Canvas
      orthographic
      frameloop={props.paused || props.kind === "hero" ? "demand" : "always"}
      dpr={[1, props.mobile ? 1.25 : 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      flat
    >
      <Infrastructure {...props} />
    </Canvas>
  );
}
