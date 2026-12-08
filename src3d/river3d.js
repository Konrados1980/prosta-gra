// tryb 3D (beta): rzeka jako warstwy nad ziemią (piasek, woda, głębia, piana, wyspy) liczone z riverAt().
// Co klatkę przeliczamy wierzchołki dla odcinka rzeki od trochę za kamerą do daleko przed nią –
// rzeka w 3D jest więc dokładnie tam, gdzie liczy się zderzenia w logice gry.
const BEHIND = 250, AHEAD = 1600, STEP = 10;            // zakres (w jednostkach świata) i gęstość wierszy
const ROWS = Math.ceil((BEHIND + AHEAD) / STEP) + 1;

// Pas wzdłuż rzeki: lewa część od środek−outer do środek−inner i prawa od środek+inner do środek+outer.
// inner = 0 daje pełną powierzchnię (np. woda), inner > 0 – dwa paski przy brzegach (np. piana).
function makeStrip(THREE, height, outer, inner, material) {
  const pos = new Float32Array(ROWS * 4 * 3), nor = new Float32Array(ROWS * 4 * 3), idx = [];
  for (let i = 0; i < ROWS * 4; i++) nor[i * 3 + 1] = 1;              // wszystkie powierzchnie patrzą w górę
  for (let i = 0; i < ROWS - 1; i++) {
    const a = i * 4, b = (i + 1) * 4;                                  // wierzchołki: 0 lewy zewn., 1 lewy wewn., 2 prawy wewn., 3 prawy zewn.
    // kolejność wierzchołków ustala „przód” trójkąta – ma patrzeć w górę, do kamery (tył się nie rysuje)
    idx.push(a, a + 1, b, a + 1, b + 1, b, a + 2, a + 3, b + 2, a + 3, b + 3, b + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, material);
  mesh.frustumCulled = false;                                          // pozycje zmieniamy co klatkę
  return { mesh, pos, height, outer, inner };
}

export function createRiver(THREE, scene) {
  const mat = (opts) => new THREE.MeshPhongMaterial({ shininess: 0, ...opts });
  const water = mat({ shininess: 80, specular: 0x335577 });
  const deep = mat({ transparent: true, opacity: 0.35 });
  const strips = {
    sand:      makeStrip(THREE, 0.3, r => r.w + 8, () => 0, mat({})),
    wetSand:   makeStrip(THREE, 0.5, r => r.w + 3, () => 0, mat({})),
    water:     makeStrip(THREE, 0.8, r => r.w, () => 0, water),
    deep:      makeStrip(THREE, 1.0, r => r.w * 0.6, () => 0, deep),
    foam:      makeStrip(THREE, 1.1, r => r.w, r => r.w - 3, mat({ transparent: true, opacity: 0.75 })),
    isleSand:  makeStrip(THREE, 1.3, r => r.iw + 6 * Math.min(1, r.iw / 6), () => 0, mat({})),
    isleFoam:  makeStrip(THREE, 1.35, r => r.iw + 6 * Math.min(1, r.iw / 6), r => Math.max(0, r.iw + 6 * Math.min(1, r.iw / 6) - 2.5), mat({ transparent: true, opacity: 0.7 })),
    isleGrass: makeStrip(THREE, 1.5, r => Math.max(0, r.iw - 1), () => 0, mat({})),
  };
  const stripList = Object.values(strips);              // lista liczona raz, a nie w każdym wierszu co klatkę
  for (const s of stripList) scene.add(s.mesh);

  // Kolor [r, g, b, a] z palety pory dnia (src/stages.js) -> materiał
  const paint = (m, c) => { m.color.setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace); };

  return function updateRiver() {
    paint(strips.sand.mesh.material, pal.sand); paint(strips.isleSand.mesh.material, pal.sand);
    paint(strips.wetSand.mesh.material, pal.wetSand);
    paint(water, pal.water); paint(deep, pal.deep); deep.opacity = Math.min(0.6, pal.deep[3] * 1.4);
    paint(strips.foam.mesh.material, pal.foam); paint(strips.isleFoam.mesh.material, pal.foam);
    paint(strips.isleGrass.mesh.material, pal.grass);
    for (let i = 0; i < ROWS; i++) {
      const wy = cam - BEHIND + i * STEP, r = riverAt(wy), z = -(wy - cam), cx = r.c - W / 2;
      for (const s of stripList) {
        const o = s.outer(r), n = Math.min(o, s.inner(r)), p = s.pos, k = i * 12;
        p[k] = cx - o;     p[k + 1] = s.height; p[k + 2] = z;
        p[k + 3] = cx - n; p[k + 4] = s.height; p[k + 5] = z;
        p[k + 6] = cx + n; p[k + 7] = s.height; p[k + 8] = z;
        p[k + 9] = cx + o; p[k + 10] = s.height; p[k + 11] = z;
      }
    }
    for (const s of stripList) s.mesh.geometry.attributes.position.needsUpdate = true;
  };
}
