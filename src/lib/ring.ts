import {
  BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Euler, Group, ImageBitmapLoader, Mesh,
  MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Points, PointsMaterial, Quaternion, Raycaster, Scene,
  SRGBColorSpace, Vector2, Vector3, WebGLRenderer,
} from "three";

const WIDTH = 1.92;
const HEIGHT = 1.2;
const GAP = 0.16;
const HALF_FOV = Math.tan((10 * Math.PI) / 180);

const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const easeOut = (v: number) => 1 - Math.pow(1 - v, 4);
/** Hand control back to the browser so start-up never blocks scrolling or taps. */
const breathe = () => new Promise<void>((done) => setTimeout(done, 16));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Website screenshots fly in to form a turning ring, then rearrange into a leaning wall
 * as the hero scrolls. Drag to spin, hover to lift a card, click to go to the project.
 */
export async function mountRing(el: HTMLElement, ids: string[]) {
  const hero = el.closest<HTMLElement>("[data-hero]")!;
  const copy = hero.querySelector<HTMLElement>(".hero-copy")!;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  // Sharp enough for moving pictures, and light enough to scroll smoothly.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 1.25));
  await breathe();

  const count = ids.length;
  const radius = (count * (WIDTH + GAP)) / (Math.PI * 2);
  const scene = new Scene();
  const camera = new PerspectiveCamera(20, 1, 0.1, 80);
  const world = new Group();
  scene.add(world);

  // One shared card shape. Its bend is updated as the ring opens into a flat wall.
  const geometry = new PlaneGeometry(WIDTH, HEIGHT, 20, 1);
  const pos = geometry.attributes.position;
  const flat = Float32Array.from(pos.array);
  let bent = -1;
  const bend = (amount: number) => {
    if (Math.abs(amount - bent) < 0.002) return;
    bent = amount;
    const r = radius / Math.max(amount, 0.001);
    for (let i = 0; i < pos.count; i++) {
      const a = flat[i * 3] / r;
      pos.setXYZ(i, Math.sin(a) * r, flat[i * 3 + 1], (Math.cos(a) - 1) * r);
    }
    pos.needsUpdate = true;
  };
  bend(1);
  geometry.computeBoundingSphere();

  // Decode pictures off the main thread, then hand them to the GPU one frame at a time.
  const loader = new ImageBitmapLoader();
  loader.setOptions({ imageOrientation: "flipY" });
  const bitmaps = await Promise.all(ids.map((id) => loader.loadAsync(`/ring/${id}.webp`)));
  const cards = bitmaps.map((bitmap, i) => {
    const map = new CanvasTexture(bitmap);
    map.flipY = false;
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 4;
    const material = new MeshBasicMaterial({ map, transparent: true, side: DoubleSide, forceSinglePass: true });
    // Dim the inside of the ring so the front cards stand out.
    material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <map_fragment>",
        "#include <map_fragment>\nif (!gl_FrontFacing) diffuseColor.rgb *= 0.2;",
      );
    };
    const mesh = new Mesh(geometry, material);
    mesh.name = ids[i];
    world.add(mesh);
    return { mesh, material, map, lift: 0 };
  });

  // Fine dust gives the scene depth when the camera moves.
  const dustCount = window.innerWidth < 768 ? 90 : 220;
  const dustPos = new Float32Array(dustCount * 3);
  const dustColor = new Float32Array(dustCount * 3);
  const lime = new Color("#c6ff4d");
  const pale = new Color("#5d6b64");
  for (let i = 0; i < dustCount; i++) {
    dustPos.set([(Math.random() - 0.5) * 22, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 16], i * 3);
    (Math.random() < 0.3 ? lime : pale).toArray(dustColor, i * 3);
  }
  const dustGeometry = new BufferGeometry();
  dustGeometry.setAttribute("position", new BufferAttribute(dustPos, 3));
  dustGeometry.setAttribute("color", new BufferAttribute(dustColor, 3));
  const dustMaterial = new PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false });
  const dust = new Points(dustGeometry, dustMaterial);
  scene.add(dust);

  let width = 1;
  let height = 1;
  let phone = false;
  let copyEnd = 0;
  let shown = -1;
  let aimed = false;
  let frame = 0;
  let visible = true;
  let last = 0;
  let intro = calm.matches ? 1 : 0;
  let progress = 0;
  let turn = 0;
  let spin = 0;
  let dragging = false;
  let moved = 0;
  let lastX = 0;
  let pointerIn = false;
  let hovered: string | undefined;
  const pointer = new Vector2();
  const lean = new Vector2();
  const ray = new Raycaster();
  let frames = 0;
  let slowFrames = 0;
  let tooSlow = false;

  /** 0 at the top of the page, 1 when the pinned opening is about to scroll away. */
  const scrolled = () => {
    if (calm.matches) return 0;
    const room = hero.offsetHeight - height;
    return room < 50 ? 0 : clamp((el.getBoundingClientRect().top - hero.getBoundingClientRect().top) / room);
  };

  const wallPose = (i: number) => {
    if (phone) {
      const row = Math.floor(i / 2);
      return [((i % 2) - 0.5) * (WIDTH + 0.14), (3 - row) * (HEIGHT + 0.14)];
    }
    // Rows of 5, 4 and 5, like bricks.
    const row = i < 5 ? 0 : i < 9 ? 1 : 2;
    const inRow = row === 1 ? 4 : 5;
    const col = row === 0 ? i : row === 1 ? i - 5 : i - 9;
    return [(col - (inRow - 1) / 2) * (WIDTH + 0.16), (1 - row) * (HEIGHT + 0.16)];
  };

  const ringPos = new Vector3();
  const wallPos = new Vector3();
  const ringQuat = new Quaternion();
  const wallQuat = new Quaternion();
  const euler = new Euler();
  const target = new Vector3();

  const layout = () => {
    const open = smooth(clamp(progress / 0.72));

    // The ring sits in a band at the bottom; the wall uses the whole stage.
    // It never takes more than the room left under the text and buttons.
    const room = (height - copyEnd - 34) / 0.87;
    const band = phone ? clamp(room, 110, Math.min(304, height * 0.42)) : Math.min(clamp(window.innerHeight * 0.52, 288, 600), Math.max(room, 200));
    const shift = height / 2 - band / 2 - (phone ? 26 : 14);
    camera.fov = (Math.atan((HALF_FOV * height) / band) * 360) / Math.PI;
    camera.aspect = width / height;
    camera.setViewOffset(width, height, 0, -shift * (1 - open), width, height);

    const near = Math.max(5.2, (6.6 * band) / width);
    const half = (HALF_FOV * height) / band;
    const wallWide = phone ? 4.3 : 11;
    const far = Math.max(wallWide / (2 * half * camera.aspect), (phone ? 7.2 : 4.4) / (2 * half));
    const distance = mix(near, far, open);
    camera.position.set(
      lean.x * 0.35,
      mix(near * 0.19, 0, open) - lean.y * 0.18,
      radius + distance,
    );
    target.set(0, mix(near * 0.043, 0, open), radius);
    camera.lookAt(target);

    world.rotation.set(0, 0, -0.045 * (1 - open));
    bend(1 - open);

    cards.forEach(({ mesh, material, lift }, i) => {
      // Cards leave the ring one after another.
      const t = smooth(clamp((progress / 0.72) * 1.5 - (i / count) * 0.5));
      let angle = ((i / count) * Math.PI * 2 + turn + (1 - easeOut(intro)) * 2.4) % (Math.PI * 2);
      if (angle > Math.PI) angle -= Math.PI * 2;
      if (angle < -Math.PI) angle += Math.PI * 2;
      const r = radius + lift * 0.22;
      ringPos.set(Math.sin(angle) * r, 0, Math.cos(angle) * r);
      ringQuat.setFromEuler(euler.set(0, angle, 0));

      const [x, y] = wallPose(i);
      const slide = (progress - 0.8) * (phone ? 0.8 : 1.4) * (phone ? (i % 2 ? 1 : -1) : i > 4 && i < 9 ? -1 : 1);
      wallPos.set(x + (phone ? 0 : slide + 0.25), y + (phone ? slide : 0), radius + lift * 0.3);
      wallPos.sub(target).applyEuler(euler.set(phone ? -0.16 : -0.3, phone ? 0.2 : 0.27, phone ? 0.04 : 0.09)).add(target);
      wallQuat.setFromEuler(euler);

      mesh.position.lerpVectors(ringPos, wallPos, t);
      mesh.position.z += Math.sin(t * Math.PI) * 0.7;
      mesh.quaternion.slerpQuaternions(ringQuat, wallQuat, t);
      mesh.scale.setScalar(1 + lift * 0.05);

      // Arrival: rise from below, unfolding, one by one.
      const a = easeOut(clamp(intro * 1.7 - (i / count) * 0.7));
      if (a < 1) {
        mesh.position.y -= (1 - a) * 2.6;
        mesh.rotateX((1 - a) * 1.5);
        mesh.scale.multiplyScalar(0.55 + 0.45 * a);
      }
      material.opacity = clamp(a * 1.6);
      // Draw far cards first so rounded corners blend cleanly.
      mesh.renderOrder = -mesh.position.distanceTo(camera.position);
    });

    dust.rotation.y = turn * 0.35 + progress * 0.5;
    if (progress !== shown) {
      shown = progress;
      copy.style.opacity = String(clamp(1 - progress * 4));
      copy.style.transform = `translate3d(0, ${progress * -144}px, 0)`;
      copy.style.visibility = progress > 0.3 ? "hidden" : "";
    }
  };

  const pick = () => {
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(world.children)[0]?.object.name;
  };

  const tick = (now: number) => {
    const elapsed = now - last;
    const dt = Math.min(elapsed / 1000, 0.05);
    last = now;
    // On devices that cannot keep up, hold the ring still and only move it on input.
    if (!tooSlow && frames < 60) {
      frames++;
      if (elapsed > 45) slowFrames++;
      if (slowFrames > 15) tooSlow = true;
    }
    const still = calm.matches || tooSlow;

    intro = still ? 1 : Math.min(1, intro + dt / 2.2);
    const goal = scrolled();
    progress = still ? goal : mix(progress, goal, 1 - Math.exp(-9 * dt));
    if (Math.abs(progress - goal) < 0.0005) progress = goal;
    const inRing = 1 - smooth(clamp(progress / 0.25));
    turn += (spin + (dragging || still ? 0 : 0.09)) * dt * inRing;
    spin *= Math.exp(-2.4 * dt);
    if (!still) lean.lerp(pointer, 1 - Math.exp(-3 * dt));

    if (!pointerIn || dragging || intro < 1) hovered = undefined;
    else if (aimed || progress === 0) hovered = pick();
    aimed = false;
    if (el.style.cursor !== (hovered ? "pointer" : "")) el.style.cursor = hovered ? "pointer" : "";
    let settling = false;
    for (const card of cards) {
      const to = card.mesh.name === hovered ? 1 : 0;
      card.lift = still ? 0 : mix(card.lift, to, 1 - Math.exp(-10 * dt));
      if (Math.abs(card.lift - to) > 0.01) settling = true;
    }

    layout();
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    const idle = still && !dragging && Math.abs(spin) < 0.002 && progress === goal && (!settling || still);
    frame = idle ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => {
    if (frame || !visible || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const sleep = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const resize = () => {
    if (!el.clientWidth || !el.clientHeight) return;
    width = el.clientWidth;
    height = el.clientHeight;
    phone = width < 768;
    copyEnd = copy.offsetTop + copy.offsetHeight;
    renderer.setSize(width, height, false);
    layout();
    renderer.render(scene, camera);
  };

  const aim = (e: PointerEvent | MouseEvent) => {
    const box = el.getBoundingClientRect();
    pointer.set(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2);
  };
  const onDown = (e: PointerEvent) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    spin = 0;
    wake();
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "mouse") {
      aim(e);
      aimed = true;
      pointerIn = e.target instanceof Node && el.contains(e.target);
    }
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    moved += Math.abs(dx);
    if (progress < 0.2) {
      turn += dx * 0.0035;
      spin = calm.matches ? 0 : clamp(dx * 0.14, -2.4, 2.4);
    }
    if (moved > 5 && !el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
  };
  const onUp = () => {
    dragging = false;
  };
  const onClick = (e: MouseEvent) => {
    if (moved > 5) return;
    aim(e);
    const id = pick();
    if (!id) return;
    const card = document.getElementById(id.split("-")[0]);
    const to = card?.offsetParent ? card : document.getElementById("work");
    to?.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: to === card ? "center" : "start" });
  };
  const onVisibility = () => (document.hidden ? sleep() : wake());
  const onLost = (e: Event) => {
    e.preventDefault();
    sleep();
    delete el.dataset.ready;
    el.dataset.flat = "";
  };

  for (const { map } of cards) {
    renderer.initTexture(map);
    await breathe();
  }
  // Prepare the shaders in the background before the first frame.
  await renderer.compileAsync(scene, camera);
  await breathe();

  const sizes = new ResizeObserver(resize);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
    else sleep();
  });

  el.append(renderer.domElement);
  progress = scrolled();
  resize();
  sizes.observe(el);
  sizes.observe(copy);
  sight.observe(el);
  el.dataset.ready = "";
  el.addEventListener("pointerdown", onDown);
  el.addEventListener("click", onClick);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("scroll", wake, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  calm.addEventListener("change", wake);
  renderer.domElement.addEventListener("webglcontextlost", onLost);

  return () => {
    sleep();
    sizes.disconnect();
    sight.disconnect();
    el.removeEventListener("pointerdown", onDown);
    el.removeEventListener("click", onClick);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    window.removeEventListener("scroll", wake);
    document.removeEventListener("visibilitychange", onVisibility);
    calm.removeEventListener("change", wake);
    geometry.dispose();
    dustGeometry.dispose();
    dustMaterial.dispose();
    cards.forEach(({ material, map }) => {
      material.dispose();
      map.dispose();
    });
    renderer.dispose();
    renderer.domElement.remove();
    delete el.dataset.ready;
  };
}
