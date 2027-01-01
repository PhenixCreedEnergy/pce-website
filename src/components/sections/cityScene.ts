import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (v: number, a: number, b: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Real-time 3D story: a blueprint of one building becomes a full PCE energy
 * campus inside a glass cube, one of many across a network. Drawn live, so it
 * stays sharp on any screen and can be viewed from any angle.
 */
export function createCityScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  const dpr = Math.min(window.devicePixelRatio, 2);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#040b16");
  scene.fog = new THREE.Fog("#040b16", 50, 130);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 400);

  scene.add(new THREE.HemisphereLight("#bfe4ff", "#101a2a", 1.3));
  const sun = new THREE.DirectionalLight("#ffd9b0", 2.6);
  sun.position.set(9, 11, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0004;
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 });
  scene.add(sun);

  // Seeded random so the campus looks the same on every visit
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const unit = new THREE.BoxGeometry(1, 1, 1);
  const mat = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.25, ...extra });
  // Values above 1 are what the bloom pass picks up
  const glow = (color: string, k: number) =>
    new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });

  const add = (parent: THREE.Object3D, mesh: THREE.Mesh, shadow = true) => {
    mesh.castShadow = shadow;
    mesh.receiveShadow = shadow;
    parent.add(mesh);
    return mesh;
  };
  const box = (
    parent: THREE.Object3D, m: THREE.Material,
    w: number, h: number, d: number, x: number, y: number, z: number, shadow = true,
  ) => {
    const mesh = new THREE.Mesh(unit, m);
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y + h / 2, z);
    return add(parent, mesh, shadow);
  };

  const concrete = mat("#93a7bd");
  const white = mat("#edf2f8", { roughness: 0.4 });
  const dark = mat("#121b27", { metalness: 0.5, roughness: 0.3 });
  const asphalt = mat("#1a2534", { roughness: 0.85 });
  const panel = mat("#14408a", { metalness: 0.75, roughness: 0.18, emissive: "#06204a" });
  const leaf = mat("#2f6f55", { roughness: 0.9, metalness: 0 });
  const warm = glow("#ffd39a", 1.9);
  const cool = glow("#bfeaff", 1.5);
  const cyan = glow("#30E7ED", 2.2);

  const campus = new THREE.Group();
  scene.add(campus);

  /* Things that grow out of the ground, each with its own start time */
  const rising: { group: THREE.Group; at: number }[] = [];
  const structure = (x: number, z: number, at = 0.2 + Math.hypot(x, z) * 0.022) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    campus.add(g);
    rising.push({ group: g, at });
    return g;
  };

  // Ground slab, roads and markings
  box(campus, mat("#26374b", { roughness: 0.8 }), 12, 0.35, 12, 0, -0.35, 0);
  box(campus, asphalt, 12, 0.02, 1.1, 0, 0, 0.4);
  box(campus, asphalt, 1.1, 0.02, 12, -0.6, 0.001, 0);
  for (let i = -5.6; i < 6; i += 0.8) {
    box(campus, white, 0.35, 0.01, 0.04, i, 0.022, 0.4, false);
    box(campus, white, 0.04, 0.01, 0.35, -0.6, 0.023, i, false);
  }

  /* A building with floor slabs, mullions and lit windows on all four sides */
  const building = (g: THREE.Group, w: number, h: number, body: THREE.Material) => {
    box(g, body, w, h, w, 0, 0, 0);
    box(g, dark, w * 0.72, 0.09, w * 0.72, 0, h, 0);
    box(g, white, w * 0.22, 0.14, w * 0.3, w * 0.12, h + 0.09, 0);
    const cols = Math.max(3, Math.round(w / 0.19));
    const step = w / cols;
    for (let y = 0.1; y < h - 0.14; y += 0.2) {
      box(g, white, w + 0.04, 0.022, w + 0.04, 0, y + 0.13, 0, false);
      for (let c = 0; c < cols; c++) {
        const k = -w / 2 + step * (c + 0.5);
        for (const [sx, sz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
          const r = rand();
          const m = r > 0.62 ? (r > 0.88 ? cool : warm) : dark;
          box(
            g, m,
            sx ? 0.012 : step * 0.7, 0.11, sz ? 0.012 : step * 0.7,
            sx ? sx * (w / 2 + 0.004) : k, y, sz ? sz * (w / 2 + 0.004) : k, false,
          );
        }
      }
    }
  };

  // Headquarters: the building the story opens on
  const HQ = new THREE.Vector3(2.25, 0, -2.5);
  const hq = structure(HQ.x, HQ.z, 0.16);
  building(hq, 1.5, 2.4, white);
  for (const x of [-0.78, 0.78]) box(hq, cyan, 0.025, 2.4, 0.025, x, 0, 0.78, false);

  // City block with a landmark tower
  for (let gx = 0; gx < 4; gx++) {
    for (let gz = 0; gz < 4; gz++) {
      const x = 0.9 + gx * 1.35, z = -5.1 + gz * 1.3;
      if (Math.abs(x - HQ.x) < 1.1 && Math.abs(z - HQ.z) < 1.1) continue;
      const tower = gx === 3 && gz === 0;
      const h = tower ? 4.3 : 0.55 + rand() * rand() * 2.2;
      const w = tower ? 0.78 : 0.8 + rand() * 0.25;
      const g = structure(x, z);
      building(g, w, h, rand() > 0.5 ? concrete : white);
      if (tower) box(g, cyan, 0.03, 0.7, 0.03, 0, h, 0, false);
    }
  }

  // Trees along the roads
  const crown = new THREE.IcosahedronGeometry(0.17, 1);
  for (let i = -5.4; i < 5.6; i += 0.9) {
    for (const [x, z] of [[i, -0.4], [i, 1.2], [-1.4, i]]) {
      if (Math.abs(x + 0.6) < 0.7 || (z > -0.3 && z < 1.1)) continue;
      const g = structure(x, z);
      box(g, dark, 0.035, 0.18, 0.035, 0, 0, 0);
      const c = new THREE.Mesh(crown, leaf);
      c.position.y = 0.3;
      add(g, c);
    }
  }

  // Solar farm
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      const g = structure(-5.2 + col * 1.12, -5.1 + row * 0.82);
      box(g, dark, 0.06, 0.22, 0.06, 0, 0, 0);
      const tilt = new THREE.Group();
      tilt.position.y = 0.25;
      tilt.rotation.x = 0.42;
      g.add(tilt);
      box(tilt, panel, 0.98, 0.035, 0.54, 0, 0, 0);
      for (let k = -0.37; k < 0.4; k += 0.245) box(tilt, white, 0.008, 0.004, 0.54, k, 0.035, 0, false);
      box(tilt, white, 0.98, 0.004, 0.008, 0, 0.035, 0, false);
    }
  }

  // Battery storage containers
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 2; j++) {
      const g = structure(-4.6 + j * 2.1, 1.9 + i * 1.15);
      box(g, white, 1.7, 0.7, 0.75, 0, 0, 0);
      box(g, cyan, 1.5, 0.035, 0.012, 0, 0.5, 0.38, false);
      for (let v = -0.66; v <= 0.67; v += 0.12) box(g, dark, 0.05, 0.26, 0.012, v, 0.12, 0.378, false);
      for (const v of [-0.4, 0.4]) box(g, dark, 0.4, 0.05, 0.4, v, 0.7, 0);
    }
  }

  /* Cars: rounded body, glass cabin, wheels and lights */
  const bodyGeo = new RoundedBoxGeometry(0.46, 0.17, 0.92, 4, 0.08);
  const cabinGeo = new RoundedBoxGeometry(0.4, 0.15, 0.48, 4, 0.07);
  const wheelGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.06, 20).rotateZ(Math.PI / 2);
  const paints = ["#f1f5fa", "#0d6bd6", "#232c3a", "#b9c4d1"].map((c) =>
    mat(c, { metalness: 0.65, roughness: 0.22 }),
  );
  const car = (paint: THREE.Material) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(bodyGeo, paint);
    body.position.y = 0.155;
    add(g, body);
    const cabin = new THREE.Mesh(cabinGeo, dark);
    cabin.position.set(0, 0.28, -0.06);
    add(g, cabin);
    for (const x of [-0.22, 0.22]) {
      for (const z of [-0.29, 0.29]) {
        const w = new THREE.Mesh(wheelGeo, dark);
        w.position.set(x, 0.085, z);
        add(g, w);
      }
      box(g, cool, 0.1, 0.022, 0.012, x * 0.65, 0.17, 0.462, false);
      box(g, glow("#ff3344", 1.8), 0.1, 0.022, 0.012, x * 0.65, 0.17, -0.462, false);
    }
    return g;
  };

  // Charging hub: canopies, chargers and parked cars
  for (let row = 0; row < 2; row++) {
    const z = 2.1 + row * 2.1;
    for (let i = 0; i < 5; i++) {
      const x = 0.9 + i * 0.95;
      const g = structure(x, z);
      box(g, white, 0.12, 0.4, 0.1, 0, 0, -0.55);
      box(g, cyan, 0.08, 0.05, 0.012, 0, 0.29, -0.494, false);
      if (rand() > 0.2) {
        const c = car(paints[Math.floor(rand() * paints.length)]);
        c.position.z = 0.17;
        g.add(c);
      }
    }
    const roof = structure(2.8, z - 0.45);
    for (const x of [-2.2, 0, 2.2]) box(roof, dark, 0.07, 1, 0.07, x, 0, -0.25);
    box(roof, white, 4.9, 0.08, 0.95, 0, 1, 0);
    box(roof, panel, 4.8, 0.03, 0.88, 0, 1.08, 0);
    for (let k = -2; k < 2.2; k += 0.4) box(roof, white, 0.01, 0.004, 0.88, k, 1.11, 0, false);
    box(roof, cyan, 4.9, 0.018, 0.018, 0, 1, 0.48, false);
  }

  // Traffic on the two roads
  const traffic = Array.from({ length: 8 }, (_, i) => {
    const horizontal = i % 2 === 0;
    const dir = i % 4 < 2 ? 1 : -1;
    const g = car(paints[i % paints.length]);
    g.scale.setScalar(0.72);
    g.rotation.y = horizontal ? (dir * Math.PI) / 2 : dir > 0 ? 0 : Math.PI;
    g.position.set(horizontal ? 0 : -0.6 - dir * 0.27, 0.01, horizontal ? 0.4 + dir * 0.27 : 0);
    campus.add(g);
    return { g, horizontal, dir, offset: rand() * 11, speed: 0.6 + rand() * 0.7 };
  });

  // Blueprint of the headquarters, shown before it is "built"
  const lineMat = (color: string, k = 1) =>
    new THREE.LineBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), transparent: true });
  const blueprintMat = lineMat("#4fd8ff", 1.8);
  const blueprint = new THREE.Group();
  blueprint.position.copy(HQ);
  campus.add(blueprint);
  const slab = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.52, 0.2, 1.52));
  const bay = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.5, 2.4, 1.52));
  for (let i = 0; i < 12; i++) {
    const l = new THREE.LineSegments(slab, blueprintMat);
    l.position.y = 0.1 + i * 0.2;
    blueprint.add(l);
  }
  for (const x of [-0.5, 0, 0.5]) {
    const l = new THREE.LineSegments(bay, blueprintMat);
    l.position.set(x, 1.2, 0);
    blueprint.add(l);
  }

  // Glass cubes
  const glassCube = (size: number, height: number) => {
    const g = new THREE.Group();
    const geo = new THREE.BoxGeometry(size, height, size);
    const faceMat = new THREE.MeshBasicMaterial({
      color: "#2aa8ff", transparent: true, opacity: 0.045, side: THREE.DoubleSide,
      depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const edgeMat = lineMat("#6fe3ff", 1.5);
    const faces = new THREE.Mesh(geo, faceMat);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
    faces.position.y = edges.position.y = height / 2;
    g.add(faces, edges);
    g.position.y = -1.1;
    return { g, faceMat, edgeMat };
  };
  const cube = glassCube(12.6, 6.6);
  campus.add(cube.g);

  // Floor grid
  const grid = new THREE.GridHelper(200, 100, "#2486bb", "#123b5c");
  grid.position.y = -1.12;
  scene.add(grid);

  // Neighbouring cubes: the wider network
  const neighbours = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    const c = glassCube(5.6, 3.8);
    const inner = new THREE.Group();
    inner.position.y = 0.7;
    box(inner, asphalt, 5, 0.2, 5, 0, -0.2, 0, false);
    for (let k = 0; k < 16; k++) {
      const h = 0.3 + rand() * rand() * 2.2;
      const x = -1.8 + (k % 4) * 1.2, z = -1.8 + Math.floor(k / 4) * 1.2;
      box(inner, concrete, 0.6, h, 0.6, x, 0, z, false);
      for (let y = 0.15; y < h - 0.1; y += 0.25) {
        box(inner, rand() > 0.5 ? warm : dark, 0.62, 0.04, 0.62, x, y, z, false);
      }
    }
    c.g.add(inner);
    c.g.position.set(Math.cos(a) * 24, -1.1, Math.sin(a) * 24);
    scene.add(c.g);
    return c;
  });

  // Rising data particles
  const COUNT = 700;
  const pos = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    pos[i * 3] = (rand() - 0.5) * 50;
    pos[i * 3 + 1] = rand() * 14 - 1;
    pos[i * 3 + 2] = (rand() - 0.5) * 50;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: new THREE.Color("#7fdcff").multiplyScalar(1.6), size: 0.06, transparent: true, opacity: 0.8,
  }));
  scene.add(particles);

  // Multisampled target keeps edges crisp after the glow pass
  const composer = new EffectComposer(
    renderer,
    new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }),
  );
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.45, 0.35, 1.0);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const target = new THREE.Vector3();
  const hqTarget = new THREE.Vector3(HQ.x, 1.2, HQ.z);
  const centre = new THREE.Vector3(0, 0.5, 0);

  return {
    resize(width: number, height: number) {
      renderer.setSize(width, height, false);
      composer.setPixelRatio(dpr);
      composer.setSize(width, height);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    },
    /** yaw/pitch in radians; progress 0 to 1 tells the story */
    render(time: number, yaw: number, pitch: number, progress: number) {
      const built = ramp(progress, 0.12, 0.24); // blueprint fades
      const pullBack = ramp(progress, 0.22, 0.62);
      const inside = ramp(progress, 0.72, 0.95);

      for (const r of rising) {
        const k = ramp(progress, r.at, r.at + 0.14);
        r.group.visible = k > 0.001;
        r.group.scale.y = Math.max(k, 0.001);
      }
      const roads = ramp(progress, 0.24, 0.36);
      for (const t of traffic) {
        t.g.visible = roads > 0.5;
        const p = ((((t.offset + time * t.speed * t.dir) % 11) + 11) % 11) - 5.5;
        if (t.horizontal) t.g.position.x = p;
        else t.g.position.z = p;
      }
      blueprintMat.opacity = 1 - built;
      blueprint.visible = built < 1;

      const glass = ramp(progress, 0.4, 0.54);
      cube.g.visible = glass > 0.001;
      cube.g.scale.y = Math.max(glass, 0.001);
      neighbours.forEach((n, i) => {
        const k = ramp(progress, 0.5 + i * 0.022, 0.62 + i * 0.022);
        n.g.visible = k > 0.001;
        n.g.scale.y = Math.max(k, 0.001);
      });

      // Pull back further on tall screens so everything still fits
      const fit = Math.max(1, 1.25 / camera.aspect);
      const near = 7.5 * Math.min(fit, 1.5);
      const far = 31 * fit;
      const radius = THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(near, far, pullBack),
        13 * Math.min(fit, 1.5),
        inside,
      );
      const tilt = THREE.MathUtils.clamp(
        THREE.MathUtils.lerp(THREE.MathUtils.lerp(0.34, 0.46, pullBack), 0.32, inside) + pitch,
        0.08, 1.25,
      );
      const angle = yaw + progress * 2.4;
      target.lerpVectors(hqTarget, centre, ramp(progress, 0.2, 0.45));
      camera.position.set(
        target.x + Math.sin(angle) * Math.cos(tilt) * radius,
        target.y + Math.sin(tilt) * radius,
        target.z + Math.cos(angle) * Math.cos(tilt) * radius,
      );
      camera.lookAt(target);

      particles.position.y = (time * 0.35) % 2;
      composer.render();
    },
    dispose() {
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x.dispose());
      });
      composer.dispose();
      bloom.dispose();
      renderer.dispose();
    },
  };
}
