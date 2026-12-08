// tryb 3D (beta): przełącznik (klawisz 3 / przycisk), ładowanie modułu src3d/main.js na żądanie, komunikat, gdy 3D niedostępne
// Moduł 3D ładuje się dopiero po włączeniu trybu. Moduły nie działają po otwarciu gry z pliku (file://),
// więc wtedy – albo gdy komputer nie ma WebGL – pokazujemy komunikat, a gra 2D działa dalej.
let real3d = false;
let real3dStatus = 'off';         // 'off' | 'loading' | 'ready' | 'error'
let real3dMessage = '';

function setReal3dButton() {
  const btn = document.getElementById('tryb3d');
  if (btn) btn.textContent = real3d ? '🧊 3D (beta): włączone (3)' : '🧊 3D (beta) (3)';
}

// Płótno 3D widać tylko w trybie 3D (po wyłączeniu chowamy je zamiast zostawiać pod spodem)
function showGl() {
  const gl = document.getElementById('gl');
  if (gl) gl.style.display = real3d && real3dStatus === 'ready' ? '' : 'none';
}

function toggleReal3D() {
  real3d = !real3d;
  setReal3dButton();
  showGl();
  canvas.classList[real3d && real3dStatus === 'ready' ? 'add' : 'remove']('nad3d');
  if (!real3d || real3dStatus === 'ready' || real3dStatus === 'loading') return;
  real3dStatus = 'loading';
  real3dMessage = 'Ładuję 3D…';
  let loading;
  try { loading = import('../src3d/main.js'); } catch (e) { loading = Promise.reject(e); }
  loading.then(() => {
    real3dStatus = 'ready'; real3dMessage = ''; showGl();
    canvas.classList[real3d ? 'add' : 'remove']('nad3d');
  }).catch(e => {
    real3dStatus = 'error'; real3d = false; setReal3dButton();
    real3dMessage = (globalThis.location && location.protocol === 'file:')
      ? '3D działa online albo przez serwer (node scripts/serve.js)'
      : '3D niedostępne na tym komputerze (brak WebGL)';
    console.warn('3D (beta):', e);
  });
}

// Wywoływane z draw(): rysuje świat 3D (src3d/main.js ustawia globalThis.render3d), a płótno 2D zostaje
// przezroczyste – na nim rysujemy tylko pasek punktów i napisy. Zwraca false, gdy 3D nie jest gotowe.
function drawReal3D() {
  if (!real3d || real3dStatus !== 'ready' || typeof globalThis.render3d !== 'function') return false;
  ctx.clearRect(0, 0, W, H);
  globalThis.render3d();
  return true;
}

// Krótki komunikat o stanie 3D (ładowanie / niedostępne) na górze planszy
function drawReal3DMessage() {
  if (!real3dMessage) return;
  ctx.font = 'bold 15px system-ui, sans-serif'; ctx.textAlign = 'center';
  const w = ctx.measureText(real3dMessage).width + 24;
  ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(W / 2 - w / 2, 44, w, 26);
  ctx.fillStyle = '#ffd54a'; ctx.fillText(real3dMessage, W / 2, 62);
}

// Świat gry -> współrzędne 3D: x w poprzek rzeki, z do przodu (ujemne = przed nami), y w górę
const to3d = (x, wy) => ({ x: x - W / 2, z: -(wy - cam) });

const real3dBtn = document.getElementById('tryb3d');
if (real3dBtn) real3dBtn.onclick = e => { toggleReal3D(); e.currentTarget.blur(); };
