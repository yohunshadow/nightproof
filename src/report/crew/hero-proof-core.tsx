/**
 * Live 3D glassy-chrome "Proof Core / Trust Seal" for the NightProof Morning Poster.
 * Uses Three.js (MIT) with KORI's high-contrast softbox PMREM studio and
 * MeshPhysicalMaterial (transmission, IOR, dispersion, clearcoat) so the
 * crystal core stays razor-clear and refracts the NIGHTPROOF backdrop wordmark.
 */
import * as THREE from "three";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

function studioEnv(): THREE.Scene {
  const env = new THREE.Scene();
  const pl = new THREE.PlaneGeometry(1, 1);

  const room = new THREE.Mesh(
    new THREE.SphereGeometry(20, 48, 24),
    new THREE.MeshBasicMaterial({ color: new THREE.Color("#c5ceda"), side: THREE.BackSide }),
  );
  env.add(room);

  const floor = new THREE.Mesh(
    pl,
    new THREE.MeshBasicMaterial({ color: new THREE.Color("#7d8794"), side: THREE.DoubleSide }),
  );
  floor.scale.set(60, 60, 1);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -6;
  env.add(floor);

  const card = (col: THREE.Color, w: number, h: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(pl, new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }));
    m.scale.set(w, h, 1);
    m.position.set(x, y, z);
    m.lookAt(0, y, 0);
    env.add(m);
  };

  const W = new THREE.Color(6.2, 6.4, 7.0);
  const ICE = new THREE.Color(1.5, 2.3, 3.4);
  const EMR = new THREE.Color(0.55, 2.3, 1.65);
  const BLK = new THREE.Color("#040507");

  // Tall white softbox strips -> razor chrome specular bands
  card(W, 1.7, 14, -7.5, 1, 3.5);
  card(W, 1.2, 14, 7.8, 1, 2.5);
  card(W.clone().multiplyScalar(0.85), 0.8, 14, 3.2, 1, -8.5);
  card(W.clone().multiplyScalar(0.75), 0.8, 14, -3.6, 1, -8.5);
  card(W.clone().multiplyScalar(0.55), 5, 7, 0, 1, 10);

  // Dark negative-fill cards -> deep liquid chrome contrast
  card(BLK, 4.6, 16, -9.5, 0, -1.5);
  card(BLK, 4.6, 16, 9.5, 0, -1);
  card(BLK, 3.0, 16, -5, 0, 9);
  card(BLK, 3.0, 16, 5.5, 0, 9);

  // Cryogenic ice + subtle emerald verification rim strips
  card(ICE, 0.4, 12, -6.2, 0, -6.2);
  card(EMR, 0.35, 12, 6.4, 0, -5.8);

  // Overhead softbox ring
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(4.2, 0.38, 16, 96),
    new THREE.MeshBasicMaterial({ color: W }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 9;
  env.add(ring);

  const top = new THREE.Mesh(
    pl,
    new THREE.MeshBasicMaterial({ color: W.clone().multiplyScalar(0.45), side: THREE.DoubleSide }),
  );
  top.scale.set(3.4, 3.4, 1);
  top.rotation.x = Math.PI / 2;
  top.position.y = 9.5;
  env.add(top);

  return env;
}

function drawBackdrop(cv: HTMLCanvasElement, aspect: number, word: string) {
  const W = 2048;
  const H = Math.max(512, Math.round(W / Math.max(0.4, aspect)));
  cv.width = W;
  cv.height = H;
  const c = cv.getContext("2d");
  if (!c) return;

  c.fillStyle = "#F3F4F7";
  c.fillRect(0, 0, W, H);

  // Subtle precision registration lines
  c.strokeStyle = "rgba(17, 18, 21, 0.045)";
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(W * 0.5, 0);
  c.lineTo(W * 0.5, H);
  c.moveTo(0, H * 0.5);
  c.lineTo(W, H * 0.5);
  c.stroke();

  // Monumental NIGHTPROOF display wordmark refracted through the crystal core
  c.fillStyle = "#111215";
  c.textAlign = "center";
  c.textBaseline = "middle";
  let fs = Math.round(H * 0.38);
  const font = () => "800 " + fs + 'px "Bricolage Grotesque", system-ui, -apple-system, sans-serif';
  c.font = font();
  const maxW = W * 0.92;
  const mw = c.measureText(word).width;
  if (mw > maxW) {
    fs = Math.floor((fs * maxW) / mw);
    c.font = font();
  }
  c.fillText(word, W / 2, H * 0.48);
}

function buildProofCore(trustOk: boolean): {
  root: THREE.Group;
  ringA: THREE.Mesh;
  ringB: THREE.Mesh;
  ringC: THREE.Mesh;
  droplets: THREE.Group;
  heart: THREE.Mesh;
} {
  const root = new THREE.Group();

  const chrome = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 1.0,
    roughness: 0.018,
    clearcoat: 1.0,
    clearcoatRoughness: 0.01,
    envMapIntensity: 2.8,
  });

  const brushed = new THREE.MeshPhysicalMaterial({
    color: 0xeef2f7,
    metalness: 1.0,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 2.4,
  });

  const crystal = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0.018,
    transmission: 0.97,
    thickness: 1.45,
    ior: 1.54,
    dispersion: 2.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.01,
    specularIntensity: 1.6,
    attenuationColor: new THREE.Color("#eef7ff"),
    attenuationDistance: 5.5,
    envMapIntensity: 2.6,
  });

  const glassShell = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0.04,
    transmission: 0.94,
    thickness: 1.2,
    ior: 1.5,
    dispersion: 2.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.015,
    specularIntensity: 1.5,
    attenuationColor: new THREE.Color("#dceeff"),
    attenuationDistance: 4.0,
    envMapIntensity: 2.4,
  });

  const emeraldGlass = new THREE.MeshPhysicalMaterial({
    color: trustOk ? 0xd1fae5 : 0xfef3c7,
    metalness: 0.08,
    roughness: 0.04,
    transmission: 0.88,
    thickness: 1.1,
    ior: 1.56,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    attenuationColor: new THREE.Color(trustOk ? "#10b981" : "#f59e0b"),
    attenuationDistance: 1.25,
    envMapIntensity: 2.5,
  });

  // 1) Central sculpted faceted optical crystal core (elongated octahedral seal)
  const coreGeo = new THREE.IcosahedronGeometry(0.92, 1);
  const core = new THREE.Mesh(coreGeo, crystal);
  core.scale.set(0.96, 1.18, 0.96);
  root.add(core);

  // 2) Fluted borosilicate collar wrapped around one hemisphere (KORI fluted signature)
  const fluteGroup = new THREE.Group();
  const fluteCount = 16;
  const fluteGeo = new THREE.CapsuleGeometry(0.065, 0.82, 8, 16);
  for (let i = 0; i < fluteCount; i++) {
    const ang = (i / fluteCount) * Math.PI * 1.15 - Math.PI * 0.575;
    const m = new THREE.Mesh(fluteGeo, glassShell);
    const rad = 0.96;
    m.position.set(Math.sin(ang) * rad, 0.02, Math.cos(ang) * rad);
    m.rotation.y = ang;
    m.rotation.z = Math.sin(ang) * 0.12;
    fluteGroup.add(m);
  }
  fluteGroup.rotation.y = 0.55;
  root.add(fluteGroup);

  // 3) Inner liquid emerald verification heart + chrome axis spindle
  const heart = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), emeraldGlass);
  heart.scale.set(0.9, 1.35, 0.9);
  root.add(heart);

  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.35, 32), chrome);
  root.add(spindle);

  const topCap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.36, 32), chrome);
  topCap.position.y = 1.32;
  root.add(topCap);

  const botBase = new THREE.Mesh(new THREE.LatheGeometry([
    new THREE.Vector2(0.01, -1.55),
    new THREE.Vector2(0.58, -1.55),
    new THREE.Vector2(0.62, -1.46),
    new THREE.Vector2(0.42, -1.32),
    new THREE.Vector2(0.14, -1.12),
  ], 48), chrome);
  root.add(botBase);

  // 4) Three precision liquid-chrome telemetry orbital rings
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.024, 24, 140), chrome);
  ringA.rotation.set(0.42, 0.3, 0.18);
  root.add(ringA);

  const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.76, 0.016, 20, 140), brushed);
  ringB.rotation.set(-0.62, 0.5, -0.35);
  root.add(ringB);

  const ringC = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.012, 16, 120), glassShell);
  ringC.rotation.set(1.18, -0.25, 0.4);
  root.add(ringC);

  // 5) Floating borosilicate dew droplets & chrome micro-satellites
  const droplets = new THREE.Group();
  const dropGeo = new THREE.SphereGeometry(1, 32, 24);
  const dropSpecs: [number, number, number, number, boolean][] = [
    [-1.65, 1.15, 0.35, 0.19, false],
    [1.72, 0.72, -0.25, 0.15, true],
    [-1.42, -0.82, 0.55, 0.14, true],
    [1.48, -0.95, 0.45, 0.17, false],
    [0.25, 1.62, -0.45, 0.11, true],
    [-0.75, 1.38, -0.5, 0.09, false],
    [1.92, -0.15, 0.2, 0.1, true],
  ];
  dropSpecs.forEach(([x, y, z, s, isChrome]) => {
    const d = new THREE.Mesh(dropGeo, isChrome ? chrome : crystal);
    d.position.set(x, y, z);
    d.scale.set(s, s * (isChrome ? 1.0 : 1.24), s);
    d.userData.baseY = y;
    d.userData.phase = x * 1.7 + y;
    droplets.add(d);
  });
  root.add(droplets);

  return { root, ringA, ringB, ringC, droplets, heart };
}

export function mountHeroProofCore(stage: HTMLElement, trustScore: number): void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch {
    stage.classList.add("np-webgl-fallback");
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.className = "np-gl";
  stage.insertBefore(renderer.domElement, stage.firstChild);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#F3F4F7");

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studioEnv(), 0.015).texture;
  pmrem.dispose();
  scene.environmentIntensity = 1.15;

  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  cam.position.set(0, 0.08, 8.6);

  const key = new THREE.DirectionalLight(0xffffff, 1.45);
  key.position.set(-3, 4, 5);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xdceeff, 3.0);
  rim.position.set(4, 2, -4);
  scene.add(rim);

  const rim2 = new THREE.DirectionalLight(0x93c5fd, 1.8);
  rim2.position.set(-4, -2, -3);
  scene.add(rim2);

  // Refractable NIGHTPROOF backdrop plane
  const bdCanvas = document.createElement("canvas");
  const bdTex = new THREE.CanvasTexture(bdCanvas);
  bdTex.colorSpace = THREE.SRGBColorSpace;
  bdTex.anisotropy = 4;
  const bd = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: bdTex, toneMapped: false }),
  );
  scene.add(bd);

  const pivot = new THREE.Group();
  const spin = new THREE.Group();
  pivot.add(spin);
  scene.add(pivot);

  const { root, ringA, ringB, ringC, droplets, heart } = buildProofCore(trustScore >= 80);
  spin.add(root);

  // 3D click shockwave rings
  const shockMat = new THREE.MeshBasicMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  const shock = new THREE.Mesh(new THREE.RingGeometry(0.97, 1, 96), shockMat);
  scene.add(shock);
  let shockT = 1;

  let yaw = 0.32;
  let yawV = 0;
  let pitch = 0.06;
  let pitchV = 0;
  let tx = 0;
  let ty = 0;
  let visible = true;
  let drag: { id: number; x: number; y: number; moved: boolean } | null = null;

  const resize = () => {
    const w = Math.max(1, stage.clientWidth);
    const h = Math.max(1, stage.clientHeight);
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();

    // Responsive distance so mobile & desktop frame the core cleanly
    const mobileScale = w < 640 ? 1.18 : 1.0;
    cam.position.z = 8.4 * mobileScale;

    const zPlane = -3.4;
    const dist = cam.position.z - zPlane;
    const visH = 2 * dist * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const visW = visH * cam.aspect;
    bd.position.set(0, 0, zPlane);
    bd.scale.set(visW * 1.04, visH * 1.04, 1);
    drawBackdrop(bdCanvas, cam.aspect, "NIGHTPROOF");
    bdTex.needsUpdate = true;
  };

  stage.addEventListener("pointerdown", (e: PointerEvent) => {
    if ((e.target as HTMLElement)?.closest("a,button")) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
    stage.setPointerCapture?.(e.pointerId);
    stage.dataset.dragging = "true";
  });

  stage.addEventListener("pointermove", (e: PointerEvent) => {
    const b = stage.getBoundingClientRect();
    tx = ((e.clientX - b.left) / Math.max(1, b.width) - 0.5) * 2;
    ty = ((e.clientY - b.top) / Math.max(1, b.height) - 0.5) * 2;
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 3) drag.moved = true;
    yawV = dx * 0.0085;
    pitchV = dy * 0.0065;
    yaw += yawV;
    pitch = clamp(pitch + pitchV, -0.78, 0.78);
    drag.x = e.clientX;
    drag.y = e.clientY;
  });

  const endDrag = (e: PointerEvent) => {
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.moved) {
      shockT = 0;
      yawV += 0.045;
    }
    drag = null;
    stage.dataset.dragging = "false";
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }, { rootMargin: "120px" }).observe(stage);

  new ResizeObserver(resize).observe(stage);
  resize();

  // Redraw backdrop once web fonts finish loading
  void document.fonts?.ready.then(() => {
    drawBackdrop(bdCanvas, cam.aspect, "NIGHTPROOF");
    bdTex.needsUpdate = true;
  });

  stage.classList.add("ready");

  let last = performance.now();
  const renderFrame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (visible) {
      const t = now / 1000;
      if (!drag) {
        if (!reduced) yaw += 0.24 * dt;
        yaw += yawV;
        pitch = clamp(pitch + pitchV, -0.78, 0.78);
        yawV *= 0.94;
        pitchV *= 0.92;
      }

      spin.rotation.y = yaw + tx * (reduced ? 0 : 0.14);
      spin.rotation.x = pitch + ty * (reduced ? 0 : 0.1);
      pivot.position.y = reduced ? 0 : Math.sin(t * 1.15) * 0.08;

      if (!reduced) {
        ringA.rotation.z = 0.18 + t * 0.22;
        ringB.rotation.y = 0.5 - t * 0.18;
        ringC.rotation.x = 1.18 + t * 0.14;
        heart.rotation.y = -t * 0.65;
        droplets.children.forEach((d) => {
          d.position.y = d.userData.baseY + Math.sin(t * 1.4 + d.userData.phase) * 0.07;
        });
      }

      if (shockT < 1) {
        shockT = Math.min(1, shockT + dt * 1.7);
        const e = 1 - Math.pow(1 - shockT, 3);
        shock.scale.setScalar(0.6 + e * 3.4);
        shockMat.opacity = (1 - shockT) * 0.65;
      } else {
        shockMat.opacity = 0;
      }

      renderer.render(scene, cam);
    }
    requestAnimationFrame(renderFrame);
  };
  requestAnimationFrame(renderFrame);
}
