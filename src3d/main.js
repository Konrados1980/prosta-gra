// tryb 3D (beta): scena Three.js – płótno WebGL, kamera za samolotem, światło, niebo, mgła, ziemia.
// Ten plik to moduł ES. Korzysta ze zmiennych i funkcji gry (cam, plane, W, H, pal, stageInfo…),
// które są wspólne dla wszystkich skryptów strony. Logika gry się nie zmienia – 3D tylko ją pokazuje.
import * as THREE from '../vendor/three.module.min.js';
import { createRiver } from './river3d.js';
import { createPlane } from './plane3d.js';
import { createObjects } from './objects3d.js';

// --- płótno WebGL pod płótnem 2D (które zostaje na wierzchu z paskiem punktów i napisami)
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.domElement.id = 'gl';
document.getElementById('plansza').prepend(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, 1, 1, 4000);

// --- światło: słońce z lewej góry (jak cienie w 2D) i rozproszone światło nieba
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(-300, 500, 250);
scene.add(sun, sun.target);
const skyLight = new THREE.HemisphereLight(0xcfe6ff, 0x30502f, 1.1);
scene.add(skyLight);

// --- mgła: dalekie rzeczy znikają w kolorze nieba (ukrywa też miejsce, gdzie kończy się świat)
scene.fog = new THREE.Fog(0xaaccee, 600, 1500);
scene.background = new THREE.Color(0xaaccee);

// --- ziemia: duża płaszczyzna, która jedzie razem z kamerą
const ground = new THREE.Mesh(new THREE.PlaneGeometry(8000, 8000), new THREE.MeshLambertMaterial({ color: 0x3d8b3d }));
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// --- rzeka: warstwy piasku, wody, piany i wysp (src3d/river3d.js)
const updateRiver = createRiver(THREE, scene);
// --- samolot (src3d/plane3d.js) i bryły przeszkód, gwiazdek, bonusów, armatek, kul, pocisków (src3d/objects3d.js)
const updatePlane = createPlane(THREE, scene);
const updateObjects = createObjects(THREE, scene);

// Kolor [r, g, b, a] z palety pory dnia -> kolor Three.js
const col = (target, c) => target.setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace);

// Dopasowanie rozmiaru płótna WebGL do płótna 2D (ten sam rozmiar na ekranie)
let lastSize = '';
function syncSize() {
  const w = canvas.clientWidth, h = canvas.clientHeight, key = `${w}x${h}x${devicePixelRatio}`;
  if (key === lastSize) return;
  lastSize = key;
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.setSize(w, h, false);
  camera.aspect = W / H;
  camera.updateProjectionMatrix();
}

// Jedna klatka świata 3D – wywoływana z draw() (src/real3d.js)
function render3d() {
  syncSize();
  pal = stageInfo(cam).pal;                                  // kolory pory dnia (src/stages.js)
  const sky = skyColors();                                   // kolor nieba (src/perspective.js)
  col(scene.background, sky); col(scene.fog.color, sky);
  col(ground.material.color, pal.grass);
  const light = 1 - 0.75 * pal.dark;                         // nocą ciemniej
  sun.intensity = 2.2 * light; skyLight.intensity = 1.1 * light;
  updateRiver();
  updateObjects(updatePlane());

  // kamera: za samolotem i nad nim, patrzy daleko przed siebie; lekko podąża za samolotem w bok
  const p = to3d(plane.x, toWorldY(plane.y));
  camera.position.set(p.x * 0.85, 150, p.z + 230);
  camera.lookAt(p.x * 0.8, 0, p.z - 420);
  ground.position.set(camera.position.x, 0, camera.position.z - 1500);
  sun.position.set(p.x - 300, 500, p.z + 250); sun.target.position.set(p.x, 0, p.z);

  renderer.render(scene, camera);
}
globalThis.render3d = render3d;
