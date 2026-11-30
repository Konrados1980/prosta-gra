// tryb 3D (beta): samolot z prostych brył (kadłub, nos, skrzydła, statecznik, kabina, płomień), cień i tarcza.
// Nos patrzy w −z (do przodu). Wysokość i przechył biorą się z tych samych danych co w 2D.
export function createPlane(THREE, scene) {
  const metal = new THREE.MeshStandardMaterial({ color: 0xe8eef2, metalness: 0.35, roughness: 0.45 });
  const grey = new THREE.MeshStandardMaterial({ color: 0x8fa3ad, metalness: 0.3, roughness: 0.5 });
  const orange = new THREE.MeshStandardMaterial({ color: 0xff6d00, roughness: 0.6 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x2a8fd8, metalness: 0.1, roughness: 0.08 });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffa000, transparent: true, opacity: 0.85 });

  const jet = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 2.6, 34, 14), metal);
  body.rotation.x = Math.PI / 2;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(3.2, 11, 14), metal);
  nose.rotation.x = -Math.PI / 2; nose.position.z = -22.5;
  // płaski kształt (x, y) wyciągnięty na 1,2 grubości i obrócony tak, że y oznacza „do tyłu” (z)
  const plate = (pts, mat) => {
    const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.2, bevelEnabled: false });
    geo.rotateX(Math.PI / 2);
    return new THREE.Mesh(geo, mat);
  };
  const wings = plate([[-4, -6], [4, -6], [19, 7], [19, 10], [-19, 10], [-19, 7]], grey);
  const tail = plate([[-2.5, 9], [2.5, 9], [9, 15], [9, 17], [-9, 17], [-9, 15]], grey);
  tail.position.z = 2;
  const fin = new THREE.Mesh(new THREE.BoxGeometry(1, 8, 7), grey);
  fin.position.set(0, 5, 14);
  const tipL = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.6, 3.5), orange), tipR = tipL.clone();
  tipL.position.set(-18, 0.3, 8.5); tipR.position.set(18, 0.3, 8.5);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(2.6, 16, 12), glass);
  canopy.scale.set(1, 0.8, 2.3); canopy.position.set(0, 2.6, -9);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(2.3, 10, 12), flameMat);
  flame.rotation.x = Math.PI / 2;                                    // płomień w tył samolotu
  jet.add(body, nose, wings, tail, fin, tipL, tipR, canopy, flame);
  scene.add(jet);

  // cień na wodzie: ciemne, półprzezroczyste koło przesunięte od słońca (słońce z lewej, z tyłu)
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(15, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);
  // tarcza: świecąca bańka wokół samolotu
  const shield = new THREE.Mesh(new THREE.SphereGeometry(26, 24, 16), new THREE.MeshBasicMaterial({ color: 0x4dd0e1, transparent: true, opacity: 0.22, depthWrite: false }));
  scene.add(shield);

  // Zwraca wysokość samolotu w 3D (przydaje się pociskom)
  return function updatePlane() {
    const playing = state === 'play' || state === 'pause';
    const alt = planeAltitude();                                     // src/depth.js
    const p = to3d(plane.x, toWorldY(plane.y)), y = 22 + 48 * alt;
    const blink = invuln > 0 && Math.floor(invuln * 10) % 2 === 0;
    jet.visible = playing && !blink;
    jet.position.set(p.x, y, p.z);
    jet.rotation.set(-0.05 - 0.08 * (plane.boost || 0), 0, -(plane.roll || 0) * 0.6);
    flame.scale.setScalar(0.8 + Math.random() * 0.3 + (plane.boost || 0) * 0.5);
    flame.position.z = 20 + 2 * flame.scale.y;
    shadow.visible = playing;
    shadow.position.set(p.x + 0.6 * y, 1.6, p.z - 0.5 * y);
    shadow.scale.setScalar(1 - 0.3 * alt);
    shadow.material.opacity = (0.34 - 0.16 * alt) * (1 - 0.6 * pal.dark);
    const s = power.shield;                                          // src/powerups.js
    shield.visible = playing && s > 0 && !(s < 2 && Math.floor(s * 8) % 2 === 0);
    shield.position.copy(jet.position);
    return y;
  };
}
