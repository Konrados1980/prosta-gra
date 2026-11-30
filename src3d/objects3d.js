// tryb 3D (beta): proste bryły dla przeszkód, gwiazdek, bonusów, armatek, kul i pocisków.
// Każdy obiekt gry dostaje swoją bryłę przy pierwszym pojawieniu się; gdy obiekt znika z gry – bryła też.
export function createObjects(THREE, scene) {
  const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...extra });
  const glow = (color) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.7, roughness: 0.3 });
  const geo = {
    rock: new THREE.DodecahedronGeometry(1, 0), log: new THREE.CylinderGeometry(1, 1, 1, 10),
    ball: new THREE.SphereGeometry(1, 14, 10), ring: new THREE.TorusGeometry(1, 0.08, 6, 24),
    disk: new THREE.CircleGeometry(1, 24), star: new THREE.OctahedronGeometry(9, 0),
    box: new THREE.BoxGeometry(1, 1, 1), bullet: new THREE.BoxGeometry(2, 2, 12),
  };
  const mat = {
    rock: std(0x6e6e6e), boulder: std(0x7d6b5a), log: std(0x6d4c41), buoy: std(0xe53935), band: std(0xffffff),
    whirl: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }),
    whirlCore: new THREE.MeshBasicMaterial({ color: 0x0d47a1, transparent: true, opacity: 0.7, depthWrite: false }),
    star: glow(0xffd54a), ball: std(0x212121, { roughness: 0.4 }), bullet: glow(0xfff176),
    base: std(0x5d4037), barrel: std(0x37474f), barrelHot: glow(0xff1744),
  };
  const powerMat = {};
  const meshes = new Map();

  function build(kind, o) {
    const g = new THREE.Group(), add = (geom, m, sx = 1, sy = 1, sz = 1) => { const x = new THREE.Mesh(geom, m); x.scale.set(sx, sy, sz); g.add(x); return x; };
    if (kind === 'rock' || kind === 'boulder') add(geo.rock, mat[kind], o.r, o.r * 0.75, o.r).rotation.set(o.wy % 3, o.x % 3, 0);
    if (kind === 'log') add(geo.log, mat.log, o.r, o.len, o.r).rotation.z = Math.PI / 2;
    if (kind === 'buoy') { add(geo.ball, mat.buoy, o.r, o.r, o.r); add(geo.ring, mat.band, o.r * 1.02, o.r * 1.02, o.r * 3).rotation.x = Math.PI / 2; }
    if (kind === 'whirl') {
      for (let i = 0; i < 3; i++) add(geo.ring, mat.whirl, o.r + i * 12, o.r + i * 12, 1).rotation.x = -Math.PI / 2;
      add(geo.disk, mat.whirlCore, o.r * 0.8, o.r * 0.8, 1).rotation.x = -Math.PI / 2;
    }
    if (kind === 'star') add(geo.star, mat.star);
    if (kind === 'power') add(geo.ball, powerMat[o.type] ||= glow(POWERS[o.type].color), 12, 12, 12);
    if (kind === 'cannon') { add(geo.box, mat.base, 28, 10, 20); add(geo.log, mat.barrel, 5, 24, 5).rotation.z = Math.PI / 2; }
    if (kind === 'ball') add(geo.ball, mat.ball, BALL_R, BALL_R, BALL_R);
    if (kind === 'bullet') add(geo.bullet, mat.bullet);
    scene.add(g);
    return g;
  }
  function place(o, kind, y) {
    let g = meshes.get(o);
    if (!g) { g = build(kind, o); meshes.set(o, g); }
    const p = to3d(o.x, o.wy);
    g.position.set(p.x, y, p.z);
    g.userData.seen = true;
    return g;
  }

  return function updateObjects(planeY) {
    for (const g of meshes.values()) g.userData.seen = false;
    const t = gt;
    for (const o of obstacles) {
      const g = place(o, o.type, { rock: o.r * 0.35, boulder: o.r * 0.4, log: o.r, buoy: o.r * 0.6, whirl: 1.2 }[o.type] || 2);
      if (o.type === 'buoy') g.rotation.z = Math.sin(t * 3.2 + o.ph) * 0.25;
      if (o.type === 'whirl') g.rotation.y = -o.spin;
      g.scale.setScalar(o.type === 'whirl' ? 0.6 + 0.4 * o.hp / TYPES.whirl.hp : 1);
    }
    for (const s of rings) place(s, 'star', 16 + Math.sin(t * 3 + s.x) * 2).rotation.y = t * 2;
    for (const p of powerups) place(p, 'power', 16 + Math.sin(t * 2.5 + p.x) * 2);
    for (const c of cannons) {
      const g = place(c, 'cannon', 5), sy = toScreenY(c.wy);
      g.rotation.y = c.dir > 0 ? 0 : Math.PI;                       // lufa w stronę rzeki
      g.children[1].position.x = 14;
      g.children[1].material = sy >= 60 && sy <= plane.y - 60 && c.cd < CHARGE_TIME && Math.floor(t * 12) % 2 === 0 ? mat.barrelHot : mat.barrel;
    }
    for (const k of balls) place(k, 'ball', 8);
    for (const b of bullets) place(b, 'bullet', planeY);
    for (const [o, g] of meshes) if (!g.userData.seen) { scene.remove(g); meshes.delete(o); }
  };
}
