/* ============================================================
   Umuganda Digital Portal — Shared Data & Utilities
   ============================================================ */

// ── All Rwanda Districts & Sectors ────────────────────────
const DISTRICTS = {
  // Kigali City (3 districts)
  'Gasabo':     ['Kimironko','Remera','Kacyiru','Gisozi','Bumbogo','Jabana','Jali','Kinyinya','Ndera','Nduba','Rusororo','Rutunga'],
  'Kicukiro':   ['Gatenga','Niboye','Kagarama','Masaka','Gikondo','Nyarugunga','Kicukiro','Kigarama','Kanombe'],
  'Nyarugenge': ['Nyamirambo','Gitega','Kigali','Kimisagara','Rwezamenyo','Mageragere','Muhima','Nyakabanda','Rugenge','Biryogo'],
  // Northern Province
  'Bugesera':   ['Juru','Rutunga','Nyarugunga','Nzambare','Ruli','Shyara','Gitwa'],
  'Gicumbi':    ['Bwisige','Kagogo','Kanazi','Mbogo','Muko','Rushaki','Ruvune','Mwulire','Byumba','Nyarugufu'],
  'Gisagara':   ['Gisagara','Muhazi','Musambira','Nyabimata','Rutobwe','Rukonzo','Rumira'],
  'Musanze':    ['Buhoro','Cyuve','Dilo','Kabarole','Mugogo','Muhoza','Nkima'],
  'Ngazbo':     ['Bwisige','Kagogo','Kanazi','Mbogo','Muko','Rushaki','Ruvune'],
  'Nyabihu':    ['Buyoga','Cyuve','Gatsinzwi','Gakenke','Muhanga','Nyaginvumo'],
  'Ruhengeri':  ['Burcyi','Kinigi','Musanze','Ruhengeri','Shingiro','Kidaho'],
  'Rulindo':    ['Busogo','Cyabingo','Cyumba','Gitebe','Karongi','Kigombe','Ruli','Rulindo'],
  // Eastern Province
  'Butaleja':   ['Gahaya','Kabuga','Remera','Rwaniro','Rwesero','Rweshyaka','Rushubi'],
  'Gatsibo':    ['Gasare','Kabare','Kayonza','Nemba','Ngoma','Nyagari','Ngarama','Rwempasha','Rwinkwavu','Rusahunga','Songa'],
  'Kayonza':    ['Gakenke','Kabarore','Kabare','Kayonza','Makebuko','Mbogo','Ndego','Ngarama','Nyamushanja','Rubare','Rwacu','Ruhunda','Rwabu'],
  'Kirehe':     ['Busasamagara','Cyangugu','Gashora','Kirehe','Mahama','Migori','Mwera','Ngarama','Nyamata','Rusumo'],
  'Ngoma':      ['Jali','Karangazi','Kanere','Kicukiro','Mugesera','Ndego','Ngoma'],
  'Rwamagana':  ['Bukoba','Gishari','Kabare','Kabare','Kayonza','Muhazi','Rwamagana','Rubare'],
  // Southern Province
  'Gisagara':   ['Gisagara','Muhazi','Musambira','Nyabimata','Rutobwe','Rukonzo'],
  'Huye':       ['Gisagara','Huye','Nyanza','Ruhashyankiko','Rusatira','Simba'],
  'Nyamagabe':  ['Gatare','Gitare','Nyamagabe','Nyarushishi','Ruhiira','Rusanda','Ruyenzi'],
  'Nyanza':     ['Busarate','Kamonyi','Kigoma','Nyanza','Rukaramu','Ruhango','Rungabo'],
  'Nyaruguru':  ['Bugarama','Cyabango','Kamegeri','Karongi','Kayumbu','Kireba','Nyaruguru','Thaba'],
  'Ruhango':    ['Bugesera','Gakenke','Kamonyi','Nyanza','Ruli','Ruhango','Rusiro','Rutonde'],
  'Muhanga':    ['Gacurabwenge','Kamonyi','Karambi','Kinazi','Muhanga','Rwabuye','Ruhuha','Rutongo'],
  // Western Province
  'Karongi':    ['Bigogwe','Gakenke','Karongi','Karongi','Kayove','Kibilira','Rubavu','Rushozi','Rusumo','Rutsiro'],
  'Ngororero':  ['Muhanda','Murorunkwaya','Ngororero','Nzove','Ruhango','Ruli','Rusizi','Rutabana'],
  'Nyamasheke': ['Bugina','Bushenge','Karongi','Kirehe','Nyamasheke','Nzove','Ruhango','Rusheshi','Rusizo','Rutondo'],
  'Rubavu':     ['Bugeshi','Gisenyi','Gitore','Kalehe','Karongi','Katuna','Kibilira','Mwulire','Nyamyumba','Ruhengeri','Rusizi','Rubavu','Rubona'],
  'Rusizi':     ['Buhoro','Gitereka','Kalehe','Kamembe','Kaziba','Kigali','Nkombo','Nkuringo','Rusizi','Rusombrero','Rwambirizi'],
  'Rutsiro':    ['Kaduha','Kanuma','Karongi','Kibayi','Kilimani','Kivumu','Kiyombya','Lukogo','Muhanda','Nyabihu','Rubaya','Rutsiro'],
  'Ruyumu':     ['Gashora','Gisagara','Kigali','Kinizi','Mujejuru','Ruyumu','Ryamuranga']
};

const CELLS = {
  // Kigali - Gasabo Sector Cells
  'Kimironko':  ['Bibare','Kibagabaga','Nyabisindu','Kamatamu','Kigali','Kabindabindi','Kanombe'],
  'Remera':     ['Nyarutarama','Rukiri I','Rukiri II','Gishushu','Kigali','Muhumuza','Kabonde'],
  'Kacyiru':    ['Gikondo','Kamatamu','Nyabisindu','Gisozi','Kacyiru','Kabindabindi','Kigali'],
  'Gisozi':     ['Gikondo','Kamatamu','Kigali','Gisozi','Kabindabindi'],
  'Bumbogo':    ['Kamatamu','Kibagabaga','Kigali','Bumbogo'],
  // Kigali - Kicukiro Sector Cells
  'Gatenga':    ['Gatenga','Kicukiro','Murinja','Kanombe','Kagarama','Niboye'],
  'Niboye':     ['Niboye','Kicukiro','Gatenga','Kanombe'],
  'Kagarama':   ['Kagarama','Masaka','Kicukiro','Niboye','Gishora'],
  'Masaka':     ['Masaka','Kagarama','Kicukiro','Gatenga'],
  // Kigali - Nyarugenge Sector Cells
  'Nyamirambo': ['Cyivugiza','Gitega','Cyahafi','Mburabuturo','Kigali','Muhizi','Rwankeri'],
  'Gitega':     ['Gitega','Nyamirambo','Kigali','Cyahafi'],
  'Kigali':     ['Kigali','Nyamirambo','Kimisagara','Muhima'],
  'Kimisagara': ['Kimisagara','Kigali','Muhima','Nyamirambo'],
  // Northern Districts
  'Bugesera':   ['Juru','Rutunga','Nyarugunga','Nzambare','Ruli','Shyara','Gitwa'],
  'Gicumbi':    ['Bwisige','Kagogo','Kanazi','Mbogo','Muko','Rushaki','Ruvune','Mwulire','Byumba','Nyarugufu'],
  'Musanze':    ['Buhoro','Cyuve','Dilo','Kabarole','Mugogo','Muhoza','Nkima'],
  'Nyabihu':    ['Buyoga','Cyuve','Gatsinzwi','Gakenke','Muhanga','Nyaginvumo'],
  'Ruhengeri':  ['Burcyi','Kinigi','Musanze','Ruhengeri','Shingiro','Kidaho'],
  // Eastern Districts
  'Gatsibo':    ['Gasare','Kabare','Kayonza','Nemba','Ngoma','Nyagari','Ngarama','Rwempasha','Rwinkwavu','Rusahunga'],
  'Kayonza':    ['Gakenke','Kabarore','Kabare','Kayonza','Makebuko','Mbogo','Ndego','Ngarama','Nyamushanja'],
  'Kirehe':     ['Busasamagara','Cyangugu','Gashora','Kirehe','Mahama','Migori','Mwera','Ngarama','Nyamata'],
  'Ngoma':      ['Jali','Karangazi','Kanere','Kicukiro','Mugesera','Ndego','Ngoma'],
  // Southern Districts
  'Huye':       ['Gisagara','Huye','Nyanza','Ruhashyankiko','Rusatira','Simba'],
  'Nyamagabe':  ['Gatare','Gitare','Nyamagabe','Nyarushishi','Ruhiira','Rusanda','Ruyenzi'],
  'Nyaruguru':  ['Bugarama','Cyabango','Kamegeri','Karongi','Kayumbu','Kireba','Nyaruguru'],
  'Ruhango':    ['Bugesera','Gakenke','Kamonyi','Nyanza','Ruli','Ruhango','Rusiro','Rutonde'],
  // Western Districts
  'Karongi':    ['Bigogwe','Gakenke','Karongi','Karongi','Kayove','Kibilira','Rubavu','Rushozi'],
  'Ngororero':  ['Muhanda','Murorunkwaya','Ngororero','Nzove','Ruhango','Ruli','Rusizi','Rutabana'],
  'Nyamasheke': ['Bugina','Bushenge','Karongi','Kirehe','Nyamasheke','Nzove','Ruhango','Rusheshi'],
  'Rubavu':     ['Bugeshi','Gisenyi','Gitore','Kalehe','Karongi','Katuna','Kibilira','Mwulire','Nyamyumba'],
  'Rusizi':     ['Buhoro','Gitereka','Kalehe','Kamembe','Kaziba','Kigali','Nkombo','Nkuringo','Rusizi'],
  'Rutsiro':    ['Kaduha','Kanuma','Karongi','Kibayi','Kilimani','Kivumu','Kiyombya','Lukogo','Muhanda'],
  default:      ['Cell 1','Cell 2','Cell 3','Cell 4','Cell 5']
};

const ACTIVITIES = [
  'Road / path cleaning','Drainage channel clearing','Tree planting',
  'Waste collection & sorting','Public toilet cleaning','School compound cleaning',
  'Market area cleaning','Bridge / culvert repair','Terracing / erosion control',
  'Water source protection','Community garden maintenance','Public space beautification'
];

// ── Simulated Reports Data ─────────────────────────────────
const REPORTS = [
  { id:'UR-2025-001', date:'2025-12-28', sector:'Kimironko',  district:'Gasabo',     leader:'Uwimana Jean',      participants:48, activities:['Road / path cleaning','Tree planting'], waste:320, trees:15, status:'Approved' },
  { id:'UR-2025-002', date:'2025-12-28', sector:'Gatenga',    district:'Kicukiro',   leader:'Mukamana Solange',  participants:35, activities:['Drainage channel clearing','Waste collection & sorting'], waste:280, trees:0, status:'Approved' },
  { id:'UR-2025-003', date:'2025-12-28', sector:'Nyamirambo', district:'Nyarugenge', leader:'Habimana Eric',     participants:62, activities:['Market area cleaning','Public toilet cleaning'], waste:510, trees:0, status:'Pending' },
  { id:'UR-2025-004', date:'2025-11-30', sector:'Remera',     district:'Gasabo',     leader:'Nzeyimana Alice',   participants:41, activities:['Tree planting','Terracing / erosion control'], waste:190, trees:30, status:'Approved' },
  { id:'UR-2025-005', date:'2025-11-30', sector:'Niboye',     district:'Kicukiro',   leader:'Uwase Patrick',     participants:29, activities:['School compound cleaning'], waste:145, trees:0, status:'Approved' },
  { id:'UR-2025-006', date:'2025-11-30', sector:'Gitega',     district:'Nyarugenge', leader:'Bizimana Claire',   participants:55, activities:['Road / path cleaning','Drainage channel clearing'], waste:430, trees:0, status:'Approved' },
  { id:'UR-2025-007', date:'2025-10-26', sector:'Kacyiru',    district:'Gasabo',     leader:'Mukandayisenga A.', participants:38, activities:['Water source protection','Tree planting'], waste:160, trees:20, status:'Approved' },
  { id:'UR-2025-008', date:'2025-10-26', sector:'Masaka',     district:'Kicukiro',   leader:'Nshimiyimana D.',   participants:44, activities:['Community garden maintenance'], waste:200, trees:8, status:'Pending' },
];

const SUGGESTIONS = [
  { id:'SG-001', date:'2025-12-20', name:'Irakiza Félicité', sector:'Kimironko', category:'Tree planting', text:'We need more shade trees along the main road from Kimironko market to the bus stop. The afternoon sun is very harsh and there are no trees for 2km.', status:'Under review', votes:24 },
  { id:'SG-002', date:'2025-12-18', name:'Twizeyimana P.',  sector:'Remera',    category:'Drainage',      text:'The drainage channel near Remera primary school overflows every rainy season and floods the classrooms. It needs to be widened and cleared.', status:'Forwarded', votes:31 },
  { id:'SG-003', date:'2025-12-15', name:'Anonymous',        sector:'Gatenga',   category:'Waste',         text:'The area near Gatenga market needs more waste bins. Currently people throw rubbish on the street because bins are too far apart.', status:'Implemented', votes:18 },
  { id:'SG-004', date:'2025-12-10', name:'Mukamurenzi E.',  sector:'Nyamirambo',category:'Sanitation',    text:'Public toilet at Nyamirambo sector office is always locked during umuganda. Please ensure it is open for participants during activities.', status:'Under review', votes:12 },
];

const MONTHLY_STATS = {
  labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  participants: [1820,1950,2100,1880,2030,1760,1690,1810,2020,2240,2180,2310],
  waste_kg:     [4200,4800,5100,4400,4900,3800,3600,4100,4700,5300,5100,5600],
  trees:        [120,145,200,88,160,72,65,110,180,220,195,210],
  sessions:     [18,20,22,19,21,17,16,19,21,23,22,24]
};

// ── Toast ──────────────────────────────────────────────────
function showToast(msg, ok = true) {
  let wrap = document.getElementById('toast-wrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'toast-wrap';
    wrap.className = 'toast-wrap';
    document.body.appendChild(wrap);
  }
  const t = document.createElement('div');
  t.className = 'toast-msg';
  t.style.background = ok ? 'var(--green-deep)' : '#C0392B';
  t.innerHTML = `<span>${ok ? '✓' : '✕'}</span><span>${msg}</span>`;
  wrap.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s'; setTimeout(() => t.remove(), 350); }, 3500);
}

// ── District → Sector dropdowns ───────────────────────────
function wireDistrictSector(distId, secId) {
  const dist = document.getElementById(distId);
  const sec  = document.getElementById(secId);
  if (!dist || !sec) return;
  dist.addEventListener('change', function () {
    sec.innerHTML = '<option value="">-- Select sector --</option>';
    (DISTRICTS[this.value] || []).forEach(s => {
      sec.innerHTML += `<option value="${s}">${s}</option>`;
    });
  });
}

// ── Form validation helper ─────────────────────────────────
function initValidation(formId, onSuccess) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault(); e.stopPropagation();
    form.classList.add('was-validated');
    if (form.checkValidity()) {
      if (onSuccess) onSuccess(form);
    } else {
      const bad = form.querySelector(':invalid');
      if (bad) bad.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

// ── Authentication helpers ────────────────────────────────
function isLoggedIn() {
  return !!localStorage.getItem('umuganda_user');
}

function getCurrentUser() {
  const user = localStorage.getItem('umuganda_user');
  return user ? JSON.parse(user) : null;
}

function redirectIfNotLoggedIn() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
  }
}

// ── Navbar + Footer injection ──────────────────────────────
function getNavHTML() {
  const currentUser = getCurrentUser();
  const isAdmin = currentUser && (currentUser.role === 'super_admin' || currentUser.role === 'sector_exec' || currentUser.role === 'cell_exec');
  
  return `
<nav class="navbar navbar-expand-lg">
  <div class="container-fluid px-4">
    <a class="navbar-brand" href="index.html">
      <div class="brand-dot">🌿</div>
      <span>Umuganda <span style="font-weight:300;opacity:.7">Portal</span></span>
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMain">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navMain">
      <ul class="navbar-nav ms-auto align-items-lg-center gap-1">
        <li class="nav-item"><a class="nav-link" data-page="home"       href="index.html">Home</a></li>
        <li class="nav-item"><a class="nav-link" data-page="updates"    href="updates.html">📍 Updates</a></li>
        <li class="nav-item"><a class="nav-link" data-page="report"     href="report.html">Submit Report</a></li>
        <li class="nav-item"><a class="nav-link" data-page="suggest"    href="suggest.html">Suggestions</a></li>
        <li class="nav-item"><a class="nav-link" data-page="records"    href="records.html">Records</a></li>
        <li class="nav-item"><a class="nav-link" data-page="dashboard"  href="dashboard.html">Dashboard</a></li>
        <li class="nav-item"><a class="nav-link" data-page="about"      href="about.html">About</a></li>
        ${isAdmin ? `<li class="nav-item"><a class="nav-link" style="color:#2E7D32;font-weight:600;" data-page="admin"     href="admin-dashboard.html">⚙️ Executive</a></li>` : ''}
        <li class="nav-item ms-2">
          ${currentUser ? `
            <div style="display:flex;gap:8px;align-items:center;">
              <span style="font-size:12px;color:#666;">👤 ${currentUser.name}</span>
              <a href="#" onclick="logoutUser(event)" class="btn-nav" style="background:#C0392B;padding:6px 12px;font-size:12px;">Logout</a>
            </div>
          ` : `
            <a href="login.html" class="btn-nav">🔐 Login</a>
          `}
        </li>
      </ul>
    </div>
  </div>
</nav>`;
}

function logoutUser(e) {
  e.preventDefault();
  if (confirm('Logout?')) {
    localStorage.removeItem('umuganda_user');
    localStorage.removeItem('umuganda_token');
    window.location.href = 'index.html';
  }
}

const FOOTER_HTML = `
<footer class="footer">
  <div class="container">
    <div class="row g-4">
      <div class="col-md-4">
        <h5>🌿 Umuganda Portal</h5>
        <p style="font-size:13px;line-height:1.8;max-width:280px;">
          Digitising Rwanda's monthly community work tradition — connecting cell leaders, sector offices, and citizens to track environmental impact across Kigali.
        </p>
        <div style="display:flex;gap:8px;margin-top:14px;">
          <a href="https://twitter.com/RwandaGov" target="_blank" style="background:rgba(255,255,255,0.1);border-radius:7px;padding:6px 12px;display:inline-block;font-size:12px;margin:0;">🐦 Twitter</a>
          <a href="https://www.facebook.com/RwandaGov" target="_blank" style="background:rgba(255,255,255,0.1);border-radius:7px;padding:6px 12px;display:inline-block;font-size:12px;margin:0;">📘 Facebook</a>
        </div>
      </div>
      <div class="col-md-2 offset-md-1">
        <h5>Navigation</h5>
        <a href="index.html">Home</a>
        <a href="report.html">Submit Report</a>
        <a href="suggest.html">Suggestions</a>
        <a href="records.html">Records</a>
        <a href="dashboard.html">Dashboard</a>
        <a href="about.html">About</a>
      </div>
      <div class="col-md-2">
        <h5>Districts</h5>
        <a href="#">Gasabo</a>
        <a href="#">Kicukiro</a>
        <a href="#">Nyarugenge</a>
        <a href="#" style="opacity:.45;pointer-events:none;">+ More sectors (2026)</a>
      </div>
      <div class="col-md-3">
        <h5>Contact</h5>
        <p style="font-size:13px;line-height:2;">
          Kigali City Council<br>
          Environment & Sanitation Unit<br>
          KN 2 Ave, Kigali<br>
          📞 +250 788 111 000<br>
          ✉ umuganda@kigalicity.gov.rw
        </p>
      </div>
    </div>
    <hr class="footer-divider">
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;" class="footer-copy">
      <span>© 2025 Umuganda Digital Portal — Kigali City Council.</span>
      <span>Version 1.0 · Built for Rwanda</span>
    </div>
  </div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {
  const n = document.getElementById('app-nav');
  if (n) n.innerHTML = getNavHTML();
  const f = document.getElementById('app-footer');
  if (f) f.innerHTML = FOOTER_HTML;

  const page = document.body.dataset.page;
  if (page) {
    document.querySelectorAll('.nav-link[data-page]').forEach(l => {
      l.classList.toggle('active', l.dataset.page === page);
    });
  }
});
