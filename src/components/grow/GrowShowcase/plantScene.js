// Three.js scene — beech ka 3D gamla. Sirf browser mein, dynamic import se (pehle load pe JS bhaari na ho).
// createPlantScene(canvas, { src, draco, onProgress }) → { ready (Promise), setPose, resize, render, dispose }
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Group,
  PMREMGenerator,
  ACESFilmicToneMapping,
  SRGBColorSpace,
  DirectionalLight,
  HemisphereLight,
  Mesh,
  PlaneGeometry,
  MeshBasicMaterial,
  CanvasTexture,
  DoubleSide,
  Color,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Gamle ke neeche naram parchhaai (asli shadow se sasta)
function contactShadow() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(42,26,18,0.42)");
  grad.addColorStop(0.55, "rgba(42,26,18,0.14)");
  grad.addColorStop(1, "rgba(42,26,18,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const mesh = new Mesh(
    new PlaneGeometry(0.75, 0.75),
    new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.002;
  return mesh;
}

export function createPlantScene(canvas, { src, draco, onProgress, maxDpr = 2 }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.85;

  // Garam roshni baayein-upar se, thandi halki neeche se (Klimt jaisi studio light)
  const key = new DirectionalLight(new Color("#fff1dd"), 2.1);
  key.position.set(-2.2, 3, 2.4);
  scene.add(key);
  const rim = new DirectionalLight(new Color("#ffd9b0"), 1.4);
  rim.position.set(2.4, 2.2, -2.2);
  scene.add(rim);
  scene.add(new HemisphereLight(new Color("#fff8ee"), new Color("#5a4234"), 0.5));

  const camera = new PerspectiveCamera(30, 1, 0.05, 50);
  camera.position.set(0, 0.52, 3.3);
  camera.lookAt(0, 0.48, 0);

  // pivot = gamla jis bindu pe jhukta/ghoomta hai (model ka beech)
  const pivot = new Group();
  pivot.position.set(0, 0.5, 0);
  scene.add(pivot);
  const holder = new Group();
  holder.position.y = -0.5; // model ka neeche ka sira y=0 pe hai → beech pivot pe
  pivot.add(holder);
  holder.add(contactShadow());

  let disposed = false;
  let potMaterials = [];

  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(draco);
  const loader = new GLTFLoader();
  loader.setDRACOLoader(dracoLoader);

  const ready = new Promise((resolve, reject) => {
    loader.load(
      src,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        model.traverse((o) => {
          if (!o.isMesh) return;
          const m = o.material;
          if (m.alphaTest > 0 || m.transparent) {
            m.side = DoubleSide; // patte dono taraf se dikhein
          }
          if (m.name === "material") potMaterials.push(m); // gamla + stand
          if (m.map) m.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        });
        holder.add(model);
        // Pehla render — shaders yahin compile ho jaayein, scroll pe atke nahi
        renderer.compile(scene, camera);
        resolve();
      },
      (e) => {
        if (e.lengthComputable && onProgress) onProgress(e.loaded / e.total);
      },
      (err) => reject(err)
    );
  });

  let W = 1;
  let H = 1;
  // Mobile pe camera thoda peeche (gamla chhota dikhe, text ko jagah)
  let narrow = false;
  const resize = () => {
    W = canvas.clientWidth || 1;
    H = canvas.clientHeight || 1;
    narrow = W / H < 0.85;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrow ? Math.min(maxDpr, 1.6) : maxDpr));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    // Mobile: camera peeche aur neeche dekhe → gamla chhota aur upar (neeche text ko jagah)
    camera.position.set(0, narrow ? 0.34 : 0.52, narrow ? 4.6 : 3.3);
    camera.lookAt(0, narrow ? 0.22 : 0.48, 0);
    camera.updateProjectionMatrix();
  };

  // pose = { x, y, s, rx, ry, rz, tint } — sab ShowcaseStage se
  const tintTo = new Color();
  const white = new Color(1, 1, 1);
  const setPose = (p) => {
    pivot.position.set(p.x, 0.5 + p.y, 0);
    pivot.scale.setScalar(p.s);
    pivot.rotation.set(p.rx, p.ry, p.rz, "YXZ");
    if (p.tint) {
      tintTo.set(p.tint);
      for (const m of potMaterials) m.color.copy(white).lerp(tintTo, 0.28);
    }
  };

  const render = () => {
    if (!disposed) renderer.render(scene, camera);
  };

  const dispose = () => {
    disposed = true;
    dracoLoader.dispose();
    scene.traverse((o) => {
      if (o.isMesh) {
        o.geometry.dispose();
        const m = o.material;
        for (const k of ["map", "normalMap", "roughnessMap", "metalnessMap"]) m[k]?.dispose();
        m.dispose();
      }
    });
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
  };

  resize();
  return { ready, setPose, resize, render, dispose };
}
