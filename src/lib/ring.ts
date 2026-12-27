import {
  CanvasTexture, DoubleSide, Group, ImageBitmapLoader, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Raycaster, Scene,
  SRGBColorSpace, Vector2, WebGLRenderer,
} from "three";

const WIDTH = 1.92;
const HEIGHT = 1.2;
const GAP = 0.16;

/** A slowly turning ring of website screenshots. Drag or scroll to spin, click to open. */
export async function mountRing(el: HTMLElement, ids: string[]) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  const radius = (ids.length * (WIDTH + GAP)) / (Math.PI * 2);
  const scene = new Scene();
  const camera = new PerspectiveCamera(20, 1, 0.1, 60);

  // Bend a flat card around the ring.
  const geometry = new PlaneGeometry(WIDTH, HEIGHT, 20, 1);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const a = pos.getX(i) / radius;
    pos.setXYZ(i, Math.sin(a) * radius, pos.getY(i), Math.cos(a) * radius - radius);
  }

  const ring = new Group();
  const tilt = new Group();
  tilt.rotation.z = -0.045;
  tilt.add(ring);
  scene.add(tilt);

  // Decode pictures off the main thread, then hand them to the GPU one frame at a time.
  const loader = new ImageBitmapLoader();
  loader.setOptions({ imageOrientation: "flipY" });
  const bitmaps = await Promise.all(ids.map((id) => loader.loadAsync(`/ring/${id}.webp`)));
  const textures = bitmaps.map((bitmap) => {
    const texture = new CanvasTexture(bitmap);
    texture.flipY = false;
    return texture;
  });
  const materials = textures.map((map, i) => {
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
    const angle = (i / ids.length) * Math.PI * 2;
    const card = new Mesh(geometry, material);
    card.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
    card.rotation.y = angle;
    card.name = ids[i];
    ring.add(card);
    return material;
  });

  let frame = 0;
  let visible = true;
  let last = 0;
  let spin = 0;
  let dragging = false;
  let moved = 0;
  let lastX = 0;
  let lastScroll = window.scrollY;
  let frames = 0;
  let slowFrames = 0;
  let tooSlow = false;
  const still = () => calm.matches || tooSlow;

  const render = () => renderer.render(scene, camera);
  const tick = (now: number) => {
    const elapsed = now - last;
    const dt = Math.min(elapsed / 1000, 0.05);
    last = now;
    // On devices that cannot keep up, hold the ring still and only move it when dragged.
    if (!tooSlow && frames < 60) {
      frames++;
      if (elapsed > 45) slowFrames++;
      if (slowFrames > 15) tooSlow = true;
    }
    ring.rotation.y += spin * dt + (dragging || still() ? 0 : 0.07 * dt);
    spin *= Math.exp(-2.6 * dt);
    render();
    frame = still() && !dragging && Math.abs(spin) < 0.002 ? 0 : requestAnimationFrame(tick);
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
    const { clientWidth: w, clientHeight: h } = el;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Stay far enough back to fit one whole card, even on a narrow phone.
    const distance = Math.max(5.2, 6.6 / camera.aspect);
    camera.position.set(0, distance * 0.19, radius + distance);
    camera.lookAt(0, distance * 0.043, radius);
    camera.updateProjectionMatrix();
    render();
  };

  const onScroll = () => {
    const delta = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    if (!still() && !dragging) spin = Math.max(-1.2, Math.min(1.2, spin - delta * 0.0025));
  };
  const onDown = (e: PointerEvent) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    spin = 0;
    wake();
  };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    moved += Math.abs(dx);
    ring.rotation.y += dx * 0.0035;
    spin = still() ? 0 : Math.max(-2, Math.min(2, dx * 0.12));
    if (moved > 5 && !el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
  };
  const onUp = () => {
    dragging = false;
  };
  const ray = new Raycaster();
  const onClick = (e: MouseEvent) => {
    if (moved > 5) return;
    const box = el.getBoundingClientRect();
    ray.setFromCamera(new Vector2(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2), camera);
    const id = ray.intersectObjects(ring.children)[0]?.object.name;
    if (!id) return;
    const card = document.getElementById(id);
    const target = card?.offsetParent ? card : document.getElementById("work");
    target?.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: target === card ? "center" : "start" });
  };
  const onVisibility = () => (document.hidden ? sleep() : wake());
  const onLost = (e: Event) => {
    e.preventDefault();
    sleep();
    delete el.dataset.ready;
  };

  const sizes = new ResizeObserver(resize);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
    else sleep();
  });

  for (const texture of textures) {
    renderer.initTexture(texture);
    await new Promise((done) => setTimeout(done, 16));
  }

  el.append(renderer.domElement);
  resize();
  sizes.observe(el);
  sight.observe(el);
  el.dataset.ready = "";
  el.addEventListener("pointerdown", onDown);
  el.addEventListener("click", onClick);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("scroll", onScroll, { passive: true });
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
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", onVisibility);
    calm.removeEventListener("change", wake);
    geometry.dispose();
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
    renderer.dispose();
    renderer.domElement.remove();
    delete el.dataset.ready;
  };
}
