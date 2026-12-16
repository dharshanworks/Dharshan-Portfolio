import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { getThemeMeta, type ThemeMeta } from "@/config/themes";

export type ModelKind = "hero" | "ai" | "software" | "cloudcart" | "agentshield";

type Point = [number, number, number];
type Palette = ThemeMeta["three"];
const Y = new T.Vector3(0, 1, 0);

// Batch static details by finish, leaving independently animated parts separate.
function batch(compact: boolean, p: Palette) {
  const parts: T.BufferGeometry[][] = [[], [], []];
  function add(g: T.BufferGeometry, pt: Point, color: number, finish = 0) {
    const geo = g.index ? g.toNonIndexed() : g;
    geo.deleteAttribute("uv");
    geo.translate(...pt);
    const attr = geo.getAttribute("position");
    const rgb = new T.Color(color);
    const data = new Float32Array(attr.count * 3);
    geo.computeBoundingBox();
    const bounds = geo.boundingBox!;
    for (let i = 0; i < attr.count; i++) {
      const h =
        (attr.getY(i) - bounds.min.y) / (bounds.max.y - bounds.min.y || 1);
      const ao = finish === 2 ? 1 : 0.63 + 0.37 * Math.pow(h, 0.45);
      rgb.toArray(data, i * 3);
      for (let j = 0; j < 3; j++) data[i * 3 + j] *= ao;
    }
    geo.setAttribute("color", new T.BufferAttribute(data, 3));
    parts[finish].push(geo);
  }
  function box(
    pt: Point,
    size: Point,
    c = p.porcelain,
    r = 0.04,
    f = 0,
  ) {
    add(
      r
        ? new RoundedBoxGeometry(...size, compact ? 1 : 2, r)
        : new T.BoxGeometry(...size),
      pt,
      c,
      f,
    );
  }
  function disk(y: number, r: number, h: number, c: number, f = 0) {
    add(new T.CylinderGeometry(r, r, h, compact ? 40 : 80), [0, y, 0], c, f);
  }
  function line(a: Point, b: Point, r: number, c: number, f = 2) {
    const delta = new T.Vector3(...b).sub(new T.Vector3(...a));
    const tube = new T.CylinderGeometry(r, r, delta.length(), 8);
    tube.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(Y, delta.normalize()),
    );
    add(tube, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], c, f);
  }
  function finish() {
    const group = new T.Group();
    parts.forEach((geos, i) => {
      if (!geos.length) return;
      const geo = mergeGeometries(geos);
      const mat =
        i === 2
          ? new T.MeshBasicMaterial({ vertexColors: true })
          : new T.MeshStandardMaterial({
              vertexColors: true,
              metalness: i === 1 ? 0.48 : 0.14,
              roughness: i === 1 ? 0.2 : 0.36,
            });
      group.add(new T.Mesh(geo, mat));
    });
    return group;
  }
  return { box, disk, line, add, finish };
}

function platform(width: number, depth: number, compact: boolean, p: Palette) {
  const b = batch(compact, p);
  b.box([0, -0.24, 0], [width - 0.14, 0.14, depth - 0.14], p.steel, 0.065, 1);
  b.box([0, -0.13, 0], [width - 0.19, 0.13, depth - 0.19], p.ink);
  b.box([0, -0.075, 0], [width - 0.17, 0.035, depth - 0.17], p.accent, 0.012, 2);
  b.box([0, 0.06, 0], [width, 0.23, depth], p.porcelain, 0.1);
  for (let i = 0; i < 3; i++)
    b.box(
      [width * 0.31 - i * 0.11, 0.05, depth / 2],
      [0.07, 0.04, 0.01],
      p.accent,
      0,
      2,
    );
  return b;
}

function rack(compact: boolean, p: Palette) {
  const b = platform(1.85, 1.53, compact, p);
  for (let i = 0; i < 5; i++) {
    const y = 0.39 + i * 0.39;
    b.box([0, y - 0.18, 0], [1.4, 0.09, 1.12], p.ink);
    b.box([0, y, 0], [1.62, 0.36, 1.34], p.porcelain, 0.067);
    b.box([0, y, 0.664], [1.39, 0.208, 0.05], p.ink, 0.025);
    b.box(
      [-0.44, y, 0.695],
      [0.34, 0.046, 0.02],
      i % 2 ? p.accentSoft : p.accent,
      0,
      2,
    );
    for (let k = 0; k < 3; k++)
      b.box(
        [0.35 + k * 0.1, y, 0.695],
        [0.045, 0.047, 0.02],
        k === 2 ? p.accentSoft : p.accent,
        0,
        2,
      );
    if (!compact)
      for (let k = 0; k < 11; k++)
        b.box([0.812, y, 0.47 - k * 0.069], [0.01, 0.142, 0.023], 0x65789a, 0);
  }
  for (let i = 0; i < 6; i++)
    b.box([-0.35 + i * 0.14, 2.131, 0], [0.044, 0.01, 0.67], p.steel, 0.004);
  return b.finish();
}

function storage(compact: boolean, p: Palette) {
  const b = platform(1.95, 1.95, compact, p);
  for (let i = 0; i < 3; i++) {
    const y = 0.51 + i * 0.5;
    b.disk(y - 0.22, 0.72, 0.18, p.ink);
    b.disk(y - 0.22, 0.732, 0.05, p.accent, 2);
    b.disk(y, 0.794, 0.34, p.porcelain);
    b.disk(y - 0.164, 0.78, 0.042, p.steel, 1);
    for (let j = 0; j < 3; j++)
      b.box(
        [j * 0.09, y, 0.793 - j * 0.01],
        [0.048, 0.055, 0.018],
        p.accent,
        0,
        2,
      );
  }
  b.disk(1.69, 0.75, 0.04, p.porcelain);
  b.disk(1.713, 0.58, 0.01, p.steel);
  b.disk(1.722, 0.557, 0.015, p.porcelain);
  return b.finish();
}

function pods(compact: boolean, p: Palette) {
  const b = platform(1.92, 1.56, compact, p);
  for (const x of [-0.405, 0.405])
    for (const z of [-0.32, 0.32]) {
      b.box([x, 0.236, z], [0.76, 0.11, 0.59], p.ink);
      b.box(
        [x, 0.532, z],
        [0.72, 0.54, 0.55],
        x * z > 0 ? p.accent : p.packetHead,
        0.052,
        1,
      );
      for (let i = 0; i < 6; i++) {
        b.box(
          [x - 0.244 + i * 0.097, 0.532, z + 0.276],
          [0.043, 0.37, 0.012],
          p.accentDeep,
          0,
        );
        b.box(
          [x - 0.244 + i * 0.097, 0.803, z],
          [0.043, 0.01, 0.37],
          p.accentSoft,
          0,
        );
      }
    }
  return b.finish();
}

function core(compact: boolean, p: Palette) {
  const b = platform(3.04, 3.04, compact, p);
  b.box([0, 0.26, 0], [2.68, 0.16, 2.68], p.steel, 0.07, 1);
  b.box([0, 0.41, 0], [2.56, 0.2, 2.56], p.accent, 0.07, 1);
  b.box([0, 0.48, 0], [2.57, 0.039, 2.57], p.accentSoft, 0.015, 2);
  b.box([0, 0.61, 0], [2.79, 0.22, 2.79], p.porcelain, 0.099);
  b.box([0, 0.732, 0], [2.17, 0.032, 2.17], p.steel, 0.015);
  b.box([0, 0.758, 0], [2.08, 0.035, 2.08], p.porcelain, 0.015);
  for (let i = 0; i < 9; i++) {
    b.box([1.27, 0.721, i * 0.173 - 0.68], [0.081, 0.01, 0.043], p.steel, 0);
    b.box([i * 0.173 - 0.68, 0.721, 1.27], [0.043, 0.01, 0.081], p.steel, 0);
  }
  return b.finish();
}

function emblem(shield: boolean, compact: boolean, p: Palette) {
  const b = batch(compact, p);
  const shape = new T.Shape();
  if (shield) {
    shape.moveTo(0, -1.28);
    shape.bezierCurveTo(1, -0.68, 1, 0.04, 1, 0.86);
    shape.lineTo(0, 1.21);
    shape.lineTo(-1, 0.86);
    shape.bezierCurveTo(-1, 0.04, -1, -0.68, 0, -1.28);
  } else {
    shape.moveTo(-0.96, -0.69);
    shape.bezierCurveTo(-1.85, -0.69, -1.85, 0.49, -1.04, 0.53);
    shape.bezierCurveTo(-0.78, 1.63, 0.77, 1.52, 0.86, 0.53);
    shape.bezierCurveTo(1.83, 0.57, 1.85, -0.69, 1, -0.69);
    shape.closePath();
  }
  const extrude = (size: number, depth: number, bevel: number) =>
    new T.ExtrudeGeometry(shape, {
      depth,
      bevelSegments: compact ? 4 : 9,
      curveSegments: 22,
      bevelSize: bevel,
      bevelThickness: bevel,
    }).scale(size, size, 1);
  b.add(extrude(1.07, 0.23, 0.1), [0, 0, -0.42], p.porcelain, 1);
  b.add(extrude(1.04, 0.13, 0.09), [0, 0, -0.21], p.accentSoft, 1);
  b.add(extrude(1, 0.31, 0.125), [0, 0, -0.1], p.accent, 1);
  if (shield) {
    b.line([-0.44, 0.02, 0.36], [-0.1, -0.32, 0.36], 0.072, p.porcelain);
    b.line([-0.1, -0.32, 0.36], [0.51, 0.4, 0.36], 0.072, p.porcelain);
  }
  return b.finish();
}

function aiCore(compact: boolean, p: Palette) {
  const b = batch(compact, p);
  const seg = compact ? 32 : 56;
  const outerRing = new T.TorusGeometry(1.08, 0.088, 14, seg);
  outerRing.rotateX(Math.PI / 5);
  b.add(outerRing, [0, 0.1, 0], p.porcelain, 1);

  const innerRing = new T.TorusGeometry(0.82, 0.038, 12, seg);
  innerRing.rotateX(-Math.PI / 3.4);
  innerRing.rotateY(0.35);
  b.add(innerRing, [0, 0.1, 0], p.accentSoft, 2);

  const prism = new T.OctahedronGeometry(0.56, 0);
  b.add(prism, [0, 0.1, 0], p.accent, 1);

  const collar = new T.CylinderGeometry(0.68, 0.68, 0.09, compact ? 24 : 40);
  b.add(collar, [0, -0.58, 0], p.steel, 1);
  b.box([0, -0.49, 0], [0.85, 0.05, 0.85], p.accentSoft, 0.015, 2);

  const satCoords: Point[] = [
    [-0.95, 0.46, 0.34],
    [0.95, 0.42, -0.34],
    [0, 0.88, 0.62],
  ];
  satCoords.forEach((pt) => {
    b.line([0, 0.1, 0], pt, 0.022, p.accentSoft, 2);
    b.add(new T.SphereGeometry(0.13, 14, 12), pt, p.porcelain, 1);
  });
  return b.finish();
}

function softwareStack(compact: boolean, p: Palette) {
  const b = batch(compact, p);
  // Bottom data & runtime bus layer
  b.box([0, -0.45, 0], [1.96, 0.15, 1.56], p.ink, 0.05);
  b.box([0, -0.36, 0], [1.82, 0.04, 1.42], p.accent, 0.015, 2);

  // Middle API & modular service layer
  b.box([0, -0.05, 0], [1.84, 0.17, 1.42], p.porcelain, 0.055);
  for (let i = -1; i <= 1; i++) {
    b.box(
      [i * 0.52, 0.14, 0],
      [0.4, 0.24, 0.96],
      i === 0 ? p.accent : p.accentSoft,
      0.045,
      1,
    );
  }

  // Top UI / interface composition layer
  b.box([0, 0.5, 0], [1.76, 0.13, 1.34], p.porcelain, 0.05);
  b.box([0, 0.58, -0.46], [1.46, 0.05, 0.2], p.accent, 0.015, 2);
  b.box([-0.38, 0.58, 0.16], [0.68, 0.05, 0.72], p.steel, 0.02, 1);
  b.box([0.38, 0.58, 0.16], [0.64, 0.05, 0.72], p.accentSoft, 0.02, 1);

  // Corner structural API connectors
  for (const sx of [-0.72, 0.72]) {
    for (const sz of [-0.52, 0.52]) {
      b.line([sx, -0.4, sz], [sx, 0.48, sz], 0.02, p.steel, 0);
    }
  }
  return b.finish();
}

export function buildModel(
  kind: ModelKind,
  compact: boolean,
  themeId?: string | null,
) {
  const palette = getThemeMeta(themeId).three;
  const group = new T.Group();
  const units: { obj: T.Group; at: Point }[] = [];
  const routes: T.Curve<T.Vector3>[] = [];
  function unit(obj: T.Group, at: Point) {
    obj.position.set(...at);
    units.push({ obj, at });
    group.add(obj);
  }
  const wiring = batch(compact, palette);
  function route(...coords: Point[]) {
    const curve = new T.CurvePath<T.Vector3>();
    coords.slice(1).forEach((end, i) => {
      curve.add(
        new T.LineCurve3(new T.Vector3(...coords[i]), new T.Vector3(...end)),
      );
      wiring.line(coords[i], end, 0.042, palette.steel, 0);
      wiring.line(coords[i], end, 0.021, palette.accent);
    });
    routes.push(curve);
  }

  unit(core(compact, palette), [0, 0, 0]);

  if (kind === "ai") {
    const center = aiCore(compact, palette);
    unit(center, [0, 2.02, 0]);
    unit(storage(compact, palette), [-3.08, 0.31, 0.65]);
    unit(rack(compact, palette), [2.88, 0.24, -1.26]);
    unit(pods(compact, palette), [1.13, -0.14, 2.86]);
  } else if (kind === "software") {
    const center = softwareStack(compact, palette);
    center.rotation.y = 0.2;
    unit(center, [0, 1.96, 0]);
    unit(pods(compact, palette), [-3.08, 0.31, 0.65]);
    unit(storage(compact, palette), [2.88, 0.24, -1.26]);
    unit(rack(compact, palette), [1.13, -0.14, 2.86]);
  } else {
    const sign =
      kind === "cloudcart"
        ? pods(compact, palette)
        : emblem(kind === "agentshield", compact, palette);
    sign.rotation.y = kind === "cloudcart" ? 0 : 0.29;
    unit(sign, [0, kind === "cloudcart" ? 1.58 : 2.05, 0]);
    unit(
      kind === "cloudcart" ? pods(compact, palette) : rack(compact, palette),
      [-3.08, 0.31, 0.65],
    );
    unit(storage(compact, palette), [2.88, 0.24, -1.26]);
    unit(pods(compact, palette), [1.13, -0.14, 2.86]);
  }

  route(
    [-1.45, 0.08, 0],
    [-1.94, 0.08, 0],
    [-1.94, 0.08, 0.65],
    [-1.94, 0.33, 0.65],
    [-2.35, 0.33, 0.65],
  );
  route(
    [1.4, 0.08, -0.46],
    [1.75, 0.08, -0.46],
    [1.75, 0.08, -1.28],
    [1.75, 0.24, -1.28],
    [2.1, 0.24, -1.28],
  );
  route(
    [0.48, 0.05, 1.44],
    [0.48, 0.05, 1.82],
    [1.13, 0.05, 1.82],
    [1.13, -0.12, 1.82],
    [1.13, -0.12, 2.32],
  );
  route(
    [-3.08, 0.32, 1.4],
    [-3.08, 0.32, 2.86],
    [-1.42, 0.32, 2.86],
    [-1.42, -0.12, 2.86],
    [0.25, -0.12, 2.86],
  );
  route(
    [3.38, 0.25, -0.4],
    [3.38, 0.25, 1.34],
    [3.38, -0.12, 1.34],
    [3.38, -0.12, 2.86],
    [2, -0.12, 2.86],
  );
  for (let i = 0; i < 3; i++)
    route([-0.72 + i * 0.72, 0.77, 0], [-0.72 + i * 0.72, 1.55, 0]);
  group.add(wiring.finish());

  const cubes: Point[] = [
    [-3.5, 2.99, -0.41],
    [2.91, 2.87, -1.66],
    [-1.65, 1.53, 2.86],
    [3.49, 1.3, 1.23],
    [-2.54, 1.55, -1.87],
  ];
  const cubeMesh = new T.InstancedMesh(
    new RoundedBoxGeometry(1, 1, 1, 2, 0.085),
    new T.MeshStandardMaterial({
      color: palette.packetHead,
      roughness: 0.18,
      metalness: 0.36,
    }),
    cubes.length,
  );
  const cubeScales = [0.37, 0.46, 0.28, 0.34, 0.25];
  cubes.forEach((at, i) => {
    const s = cubeScales[i];
    cubeMesh.setMatrixAt(
      i,
      new T.Matrix4().makeScale(s, s, s).setPosition(...at),
    );
  });
  group.add(cubeMesh);

  const heroGroup = kind === "hero" || kind === "ai" || kind === "software";
  const samples = heroGroup ? (compact ? 3 : 5) : compact ? 1 : 3;
  const packets = new T.InstancedMesh(
    new T.SphereGeometry(0.064, 10, 8),
    new T.MeshBasicMaterial({
      color: samples > 1 ? 0xffffff : palette.accent,
    }),
    routes.length * samples,
  );
  const position = new T.Vector3();
  const cubePos = new T.Vector3();
  const cubeScale = new T.Vector3();
  const cubeEuler = new T.Euler();
  const cubeQuat = new T.Quaternion();
  const lengths = routes.map((route) => route.getLength());
  if (samples > 1) {
    const head = new T.Color(palette.packetHead);
    const tail = new T.Color(palette.packetTail);
    const color = new T.Color();
    for (let i = 0; i < packets.count; i++) {
      packets.setColorAt(
        i,
        color.lerpColors(head, tail, (i % samples) / (samples - 1)),
      );
    }
  }
  packets.instanceMatrix.setUsage(T.DynamicDrawUsage);
  packets.frustumCulled = false;
  group.add(packets);
  const matrix = new T.Matrix4();

  function animate(t: number, scroll: number, paused: boolean) {
    units.forEach(({ obj, at }, i) => {
      if (heroGroup) {
        const settle = Math.max(0, 1 - Math.max(0, t - i * 0.045) / 0.84) ** 3;
        const lift = i === 1 ? 0.07 : 0.016;
        obj.position.y =
          at[1] +
          settle * (i === 1 ? 0.18 : -0.09) +
          Math.sin(t * 0.96 + i * 0.8) * lift +
          scroll * (i === 1 ? 0.38 : i * 0.023);
        if (i === 1 && kind === "ai") {
          obj.rotation.y = Math.sin(t * 0.45) * 0.35;
        }
        return;
      }
      const intro = paused ? 0 : Math.max(0, 1 - (t - i * 0.075) / 0.95) ** 3;
      obj.position.y =
        at[1] +
        intro * (i === 1 ? 1.5 : -1.2) +
        Math.sin(t * 1.2 + i) * (i === 1 ? 0.084 : 0.025) +
        scroll * (i === 1 ? 0.65 : i * 0.055);
    });
    cubes.forEach((at, i) => {
      const s = cubeScales[i];
      const phase = i * 1.15;
      const offset =
        Math.sin(t * (heroGroup ? 1.08 : 1.35) + phase) - Math.sin(phase);
      cubePos.set(at[0], at[1] + offset * (heroGroup ? 0.085 : 0.11), at[2]);
      cubeEuler.set(t * 0.22 * (i % 2 ? 1 : -1), t * 0.34, 0);
      cubeQuat.setFromEuler(cubeEuler);
      cubeScale.set(s, s, s);
      matrix.compose(cubePos, cubeQuat, cubeScale);
      cubeMesh.setMatrixAt(i, matrix);
    });
    cubeMesh.instanceMatrix.needsUpdate = true;
    routes.forEach((route, i) => {
      const length = lengths[i];
      const speed = heroGroup
        ? 1 / (0.85 + length * 0.55)
        : 0.28 + (i % 3) * 0.05;
      const progress = (t * speed + i * 0.37) % 1;
      for (let j = 0; j < samples; j++) {
        const u = Math.max(0, progress - (j * 0.055) / length);
        const reverse = heroGroup && (i === 2 || i >= 5);
        route.getPoint(reverse ? 1 - u : u, position);
        const radius =
          samples > 1
            ? (1.16 - (j * 0.52) / (samples - 1)) *
              Math.min(1, u * 15, (1 - u) * 15)
            : 1;
        matrix.makeScale(radius, radius, radius).setPosition(position);
        packets.setMatrixAt(i * samples + j, matrix);
      }
    });
    packets.instanceMatrix.needsUpdate = true;
  }
  return { group, units, animate };
}
