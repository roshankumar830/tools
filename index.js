/* ===== ScanKaro shared behaviour (duplicated per-page by design — no shared JS file) ===== */
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());

/* Theme toggle */
const themeToggle = document.getElementById('themeToggle');
if(themeToggle){
  themeToggle.addEventListener('click', ()=>{
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeToggle.textContent = isDark ? '🌙' : '☀️';
  });
}

/* Mobile menu */
const hamburger = document.getElementById('hamburger');
if(hamburger){
  hamburger.addEventListener('click', ()=>{
    document.getElementById('mobileMenu').classList.toggle('open');
  });
}

/* Back to top */
const backTop = document.getElementById('backTop');
if(backTop){
  window.addEventListener('scroll', ()=>{
    backTop.classList.toggle('show', window.scrollY > 500);
  });
  backTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
}

/* Shared toast helper */
function showToast(msg){
  let t = document.getElementById('toast');
  if(!t){
    t = document.createElement('div'); t.id='toast'; t.className='toast'; document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(()=> t.classList.remove('show'), 2400);
}

/* Footer scroll-reveal animation */
if('IntersectionObserver' in window){
  const footObs = new IntersectionObserver((entries)=>{
    entries.forEach((entry, i)=>{
      if(entry.isIntersecting){
        setTimeout(()=> entry.target.classList.add('in-view'), i*90);
        footObs.unobserve(entry.target);
      }
    });
  }, {threshold:0.2});
  document.querySelectorAll('.foot-reveal').forEach(el=> footObs.observe(el));
}

/* Newsletter form (footer) */
const newsletterForm = document.getElementById('newsletterForm');
if(newsletterForm){
  newsletterForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    showToast('Subscribed ✓ Thanks for joining!');
    newsletterForm.reset();
  });
}


/* ---- Home page data & behaviour ---- */

/* 5-slide hero carousel (flat SVG illustrations) */
const SVG_QR = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="200" height="200" rx="24" fill="#EEF0FF"/>
  <rect x="35" y="35" width="150" height="150" rx="14" fill="#fff"/>
  <rect x="50" y="50" width="30" height="30" rx="5" fill="#12131A"/>
  <rect x="140" y="50" width="30" height="30" rx="5" fill="#12131A"/>
  <rect x="50" y="140" width="30" height="30" rx="5" fill="#12131A"/>
  <rect x="95" y="60" width="12" height="12" fill="#4F46E5"/>
  <rect x="115" y="60" width="12" height="12" fill="#4F46E5"/>
  <rect x="95" y="80" width="12" height="12" fill="#4F46E5"/>
  <rect x="140" y="95" width="12" height="12" fill="#4F46E5"/>
  <rect x="160" y="95" width="12" height="12" fill="#4F46E5"/>
  <rect x="95" y="140" width="12" height="12" fill="#14B8A6"/>
  <rect x="115" y="160" width="12" height="12" fill="#14B8A6"/>
  <rect x="140" y="140" width="12" height="12" fill="#14B8A6"/>
  <rect x="160" y="160" width="12" height="12" fill="#14B8A6"/>
  <rect x="140" y="160" width="12" height="12" fill="#14B8A6"/>
  <circle cx="185" cy="35" r="14" fill="#14B8A6"/>
</svg>`;
const SVG_COMPRESS = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="200" height="200" rx="24" fill="#EAFBF7"/>
  <rect x="45" y="55" width="110" height="90" rx="12" fill="#C7D2FE"/>
  <rect x="65" y="75" width="110" height="90" rx="12" fill="#fff" stroke="#4F46E5" stroke-width="3"/>
  <circle cx="95" cy="105" r="12" fill="#F59E0B"/>
  <path d="M75 155 L105 120 L130 140 L165 100" stroke="#4F46E5" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="170" cy="165" r="24" fill="#14B8A6"/>
  <path d="M162 165 L170 173 L182 157" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
const SVG_PDF = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="200" height="200" rx="24" fill="#FEF3EA"/>
  <path d="M65 40 H130 L160 70 V180 H65 Z" fill="#fff" stroke="#6D5AF0" stroke-width="3"/>
  <path d="M130 40 V70 H160 Z" fill="#C7D2FE"/>
  <rect x="80" y="95" width="60" height="8" rx="4" fill="#DDE1F5"/>
  <rect x="80" y="112" width="60" height="8" rx="4" fill="#DDE1F5"/>
  <rect x="80" y="129" width="35" height="8" rx="4" fill="#DDE1F5"/>
  <rect x="60" y="150" width="70" height="30" rx="8" fill="#EF4444"/>
  <text x="95" y="171" font-family="Arial" font-size="14" fill="#fff" text-anchor="middle" font-weight="bold">PDF</text>
  <circle cx="175" cy="60" r="18" fill="#14B8A6"/>
</svg>`;
const SVG_SECURITY = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="200" height="200" rx="24" fill="#EEF0FF"/>
  <path d="M110 40 L165 60 V110 C165 145 140 170 110 180 C80 170 55 145 55 110 V60 Z" fill="#4F46E5"/>
  <path d="M110 40 L165 60 V110 C165 145 140 170 110 180 Z" fill="#6D5AF0"/>
  <circle cx="110" cy="105" r="18" fill="#fff"/>
  <rect x="103" y="115" width="14" height="26" rx="6" fill="#fff"/>
  <circle cx="60" cy="45" r="6" fill="#F59E0B"/>
  <circle cx="165" cy="150" r="8" fill="#14B8A6"/>
</svg>`;
const SVG_FREE = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="200" height="200" rx="24" fill="#EAFBF7"/>
  <rect x="55" y="95" width="110" height="80" rx="10" fill="#4F46E5"/>
  <rect x="45" y="70" width="130" height="30" rx="8" fill="#6D5AF0"/>
  <rect x="103" y="70" width="14" height="105" fill="#EAFBF7"/>
  <path d="M110 70 C90 40 65 55 75 75 C85 90 105 80 110 70 Z" fill="#F59E0B"/>
  <path d="M110 70 C130 40 155 55 145 75 C135 90 115 80 110 70 Z" fill="#F59E0B"/>
  <circle cx="180" cy="120" r="8" fill="#14B8A6"/>
</svg>`;
const SVG_FINANCE = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="200" height="200" rx="24" fill="#FEF3EA"/>
  <rect x="50" y="50" width="120" height="90" rx="12" fill="#fff" stroke="#0284C7" stroke-width="3"/>
  <rect x="62" y="65" width="96" height="14" rx="4" fill="#0284C7"/>
  <rect x="62" y="90" width="40" height="10" rx="3" fill="#DDE1F5"/>
  <rect x="62" y="108" width="60" height="10" rx="3" fill="#DDE1F5"/>
  <circle cx="150" cy="160" r="28" fill="#F59E0B"/>
  <text x="150" y="168" font-family="Arial" font-size="22" fill="#fff" text-anchor="middle" font-weight="bold">₹</text>
</svg>`;
const SVG_BARCODE = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="200" height="200" rx="24" fill="#EEF0FF"/>
  <rect x="45" y="70" width="130" height="70" rx="6" fill="#fff"/>
  <rect x="55" y="80" width="4" height="50" fill="#12131A"/>
  <rect x="63" y="80" width="8" height="50" fill="#12131A"/>
  <rect x="75" y="80" width="4" height="50" fill="#12131A"/>
  <rect x="83" y="80" width="6" height="50" fill="#12131A"/>
  <rect x="95" y="80" width="4" height="50" fill="#12131A"/>
  <rect x="103" y="80" width="10" height="50" fill="#12131A"/>
  <rect x="119" y="80" width="4" height="50" fill="#12131A"/>
  <rect x="127" y="80" width="6" height="50" fill="#12131A"/>
  <rect x="139" y="80" width="4" height="50" fill="#12131A"/>
  <rect x="147" y="80" width="8" height="50" fill="#12131A"/>
  <circle cx="175" cy="45" r="14" fill="#0F766E"/>
</svg>`;
const SVG_TEXT = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="200" height="200" rx="24" fill="#EAFBF7"/>
  <rect x="50" y="45" width="120" height="130" rx="10" fill="#fff" stroke="#A855F7" stroke-width="3"/>
  <rect x="65" y="65" width="90" height="9" rx="4" fill="#A855F7"/>
  <rect x="65" y="85" width="70" height="8" rx="4" fill="#DDE1F5"/>
  <rect x="65" y="102" width="80" height="8" rx="4" fill="#DDE1F5"/>
  <rect x="65" y="119" width="50" height="8" rx="4" fill="#DDE1F5"/>
  <circle cx="160" cy="150" r="20" fill="#14B8A6"/>
  <path d="M152 150 l6 6 12 -12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
const SVG_CLOCK = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="200" height="200" rx="24" fill="#FDF2F8"/>
  <circle cx="110" cy="115" r="60" fill="#fff" stroke="#DB2777" stroke-width="6"/>
  <line x1="110" y1="115" x2="110" y2="80" stroke="#DB2777" stroke-width="5" stroke-linecap="round"/>
  <line x1="110" y1="115" x2="138" y2="128" stroke="#DB2777" stroke-width="5" stroke-linecap="round"/>
  <circle cx="110" cy="115" r="6" fill="#DB2777"/>
  <rect x="92" y="40" width="36" height="14" rx="6" fill="#DB2777"/>
</svg>`;
const SVG_API = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="200" height="200" rx="24" fill="#EEF0FF"/>
  <circle cx="110" cy="105" r="55" fill="none" stroke="#4F46E5" stroke-width="4"/>
  <ellipse cx="110" cy="105" rx="55" ry="22" fill="none" stroke="#6D5AF0" stroke-width="3"/>
  <ellipse cx="110" cy="105" rx="22" ry="55" fill="none" stroke="#14B8A6" stroke-width="3"/>
  <circle cx="110" cy="105" r="10" fill="#F59E0B"/>
  <circle cx="165" cy="60" r="10" fill="#14B8A6"/>
  <circle cx="55" cy="150" r="8" fill="#DB2777"/>
</svg>`;

const HERO_SLIDES = [
  {svg:SVG_QR, title:'QR Codes in Seconds', text:'20+ QR types, one click.'},
  {svg:SVG_COMPRESS, title:'Compress Images', text:'Smaller files, same quality.'},
  {svg:SVG_PDF, title:'Convert to PDF', text:'Any image, one format.'},
  {svg:SVG_SECURITY, title:'Stay Secure', text:'Strong passwords, safe data.'},
  {svg:SVG_FREE, title:'60 Tools, Free Forever', text:'Zero cost, zero clutter.'},
  {svg:SVG_FINANCE, title:'GST, EMI & Interest', text:'Every calculation, sorted.'},
  {svg:SVG_BARCODE, title:'Barcodes Too', text:'Not just QR — barcodes as well.'},
  {svg:SVG_TEXT, title:'Text Made Easy', text:'Case, word count, compare & more.'},
  {svg:SVG_CLOCK, title:'Time & Countdown', text:'Time zones and live countdowns.'},
  {svg:SVG_API, title:'Live Data Tools', text:'Weather, currency, facts & more.'}
];
const heroSliderEl = document.getElementById('heroSlider');
HERO_SLIDES.forEach((s,i)=>{
  const d = document.createElement('div'); d.className = 'hero-slide'+(i===0?' active':'');
  d.innerHTML = `<div class="hs-visual">${s.svg}</div><div class="hs-cap"><h3>${s.title}</h3><p>${s.text}</p></div>`;
  heroSliderEl.insertBefore(d, document.getElementById('heroSlideDots'));
});
const heroDotsEl = document.getElementById('heroSlideDots');
HERO_SLIDES.forEach((s,i)=>{
  const dot = document.createElement('span'); if(i===0) dot.classList.add('active');
  dot.addEventListener('click', ()=> goHeroSlide(i));
  heroDotsEl.appendChild(dot);
});
let heroSlideIdx = 0;
function goHeroSlide(i){
  document.querySelectorAll('.hero-slide').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.hero-slide-dots span').forEach(s=>s.classList.remove('active'));
  heroSlideIdx = i;
  document.querySelectorAll('.hero-slide')[i].classList.add('active');
  document.querySelectorAll('.hero-slide-dots span')[i].classList.add('active');
}
setInterval(()=> goHeroSlide((heroSlideIdx+1)%HERO_SLIDES.length), 3600);

/* Dotted scrolling marquee */
const MARQUEE_ITEMS = [
  'QR Code Generator','Image Compressor','PDF Converter','Word Counter','Color Picker','Unit Converter',
  'Password Generator','Age Calculator','BMI Calculator','Percentage Calculator','Text Case Converter',
  'EMI Calculator','Random Number Generator','Image to QR','Social Media QR','GST Calculator',
  'Discount Calculator','Base64 Encode/Decode','Lorem Ipsum Generator','Barcode Generator',
  'Batch Image Compressor','Text to Speech','URL Slug Generator','Time Zone Converter','Interest Calculator',
  'Text Reverser','Tip Splitter','Number to Words','Countdown Timer','Text Compare'
];
const marqueeHtml = MARQUEE_ITEMS.map(m=> `<span class="marquee-item"><span class="dot"></span>${m}</span>`).join('');
document.getElementById('marqueeTrack').innerHTML = marqueeHtml + marqueeHtml;

const FEATURES = [
  {icon:'⚡', title:'Lightning Fast', desc:'Every tool runs right in your browser — no waiting.'},
  {icon:'🔒', title:'Privacy First', desc:'Your data is never saved on our servers.'},
  {icon:'📱', title:'Fully Responsive', desc:'Mobile, tablet ya desktop — har jagah smooth experience.'},
  {icon:'🆓', title:'Free Forever', desc:'Core tools will always stay free, with no hidden cost.'}
];
document.getElementById('featureGrid').innerHTML = FEATURES.map(f=>`<div class="card"><div class="ic">${f.icon}</div><h3>${f.title}</h3><p>${f.desc}</p></div>`).join('');

const TOOLS_PREVIEW = [
  {icon:'📱', name:'QR Code Generator', desc:'Link, UPI, WiFi ko QR mein badlo.'},
  {icon:'🗜️', name:'Image Compressor', desc:'Shrink the size, keep the quality.'},
  {icon:'🔐', name:'Password Generator', desc:'Strong random passwords ek click mein.'},
  {icon:'🎂', name:'Age Calculator', desc:'Exact age saal, mahine, din mein jaano.'}
];
document.getElementById('toolsPreview').innerHTML = TOOLS_PREVIEW.map(t=>`<a href="tools.html" class="card" style="cursor:pointer;"><div class="ic">${t.icon}</div><h3>${t.name}</h3><p>${t.desc}</p></a>`).join('');

const STATS = [
  {value:120, suffix:'K+', label:'Happy Users'},
  {value:60, suffix:'', label:'Free Tools'},
  {value:900, suffix:'K+', label:'Downloads'},
  {value:35, suffix:'+', label:'Countries'}
];
document.getElementById('statsGrid').innerHTML = STATS.map((s,i)=>`<div style="text-align:center;"><div class="stat-num" data-target="${s.value}" data-suffix="${s.suffix}" id="stat${i}">0</div><div class="stat-label">${s.label}</div></div>`).join('');
if('IntersectionObserver' in window){
  const statObs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const el = e.target; const target = +el.dataset.target; const suffix = el.dataset.suffix;
        let cur = 0; const step = Math.max(1, Math.ceil(target/60));
        const iv = setInterval(()=>{ cur += step; if(cur>=target){cur=target; clearInterval(iv);} el.textContent = cur+suffix; }, 25);
        statObs.unobserve(el);
      }
    });
  }, {threshold:0.4});
  document.querySelectorAll('.stat-num').forEach(el=> statObs.observe(el));
}

const TESTIMONIALS = [
  {name:'Priya Verma', role:'Freelance Designer', quote:'ScanKaro has made my daily work a lot easier. Simple and fast!'},
  {name:'Arjun Mehta', role:'Small Business Owner', quote:'UPI QR aur invoice tools regularly use karta hoon — bilkul reliable hain.'},
  {name:'Sneha Kapoor', role:'Student', quote:'Word counter aur PDF converter assignments ke liye lifesaver hain.'}
];
const testiList = document.getElementById('testiList');
TESTIMONIALS.forEach((t,i)=>{
  const d = document.createElement('div'); d.className='testi'+(i===0?' active':'');
  d.innerHTML = `<p>"${t.quote}"</p><div class="who">${t.name}</div><div class="role">${t.role}</div>`;
  testiList.appendChild(d);
});
let testiIdx = 0;
function shiftTesti(dir){
  document.querySelectorAll('.testi')[testiIdx].classList.remove('active');
  testiIdx = (testiIdx + dir + TESTIMONIALS.length) % TESTIMONIALS.length;
  document.querySelectorAll('.testi')[testiIdx].classList.add('active');
}
document.getElementById('testiPrev').addEventListener('click', ()=> shiftTesti(-1));
document.getElementById('testiNext').addEventListener('click', ()=> shiftTesti(1));
setInterval(()=> shiftTesti(1), 5000);



/* ===== Login / Register (client-side demo only — no real backend) ===== */
function authGetUsers(){ try{ return JSON.parse(localStorage.getItem('scankaro_users')||'[]'); } catch(e){ return []; } }
function authSaveUsers(users){ localStorage.setItem('scankaro_users', JSON.stringify(users)); }
function authIsLoggedIn(){
  const logged = localStorage.getItem('scankaro_loggedin');
  if(!logged) return false;
  return authGetUsers().some(u=>u.email===logged);
}
function authCurrentUser(){
  const email = localStorage.getItem('scankaro_loggedin');
  if(!email) return null;
  return authGetUsers().find(u=>u.email===email) || null;
}
function authOpenModal(){
  const gate = document.getElementById('authGate');
  if(gate) gate.classList.remove('hidden');
  document.body.classList.add('auth-locked');
  authShow('login');
}
function authCloseModal(){
  const gate = document.getElementById('authGate');
  if(gate) gate.classList.add('hidden');
  document.body.classList.remove('auth-locked');
}
function authHeaderBtnClick(){
  authOpenModal();
}
function authRenderAvatar(el, user){
  if(!el) return;
  if(user && user.photo){
    el.style.backgroundImage = `url(${user.photo})`;
    el.textContent = '';
  } else {
    el.style.backgroundImage = 'none';
    el.textContent = user && user.name ? user.name.charAt(0).toUpperCase() : '';
  }
}
function authUpdateHeaderUI(){
  const btn = document.getElementById('authHeaderBtn');
  const chip = document.getElementById('profileChip');
  if(!btn || !chip) return;
  if(authIsLoggedIn()){
    const user = authCurrentUser();
    btn.classList.add('hidden');
    chip.classList.remove('hidden');
    const nameLabel = document.getElementById('profileNameLabel');
    if(nameLabel) nameLabel.textContent = user.name.split(' ')[0];
    authRenderAvatar(document.getElementById('profileAvatarImg'), user);
  } else {
    btn.classList.remove('hidden');
    chip.classList.add('hidden');
  }
}
function authShow(view){
  const mainViews = document.getElementById('authMainViews');
  const forgotView = document.getElementById('authForgotView');
  const loginView = document.getElementById('authLoginView');
  const registerView = document.getElementById('authRegisterView');
  const tabLogin = document.getElementById('authTabLogin');
  const tabRegister = document.getElementById('authTabRegister');
  if(view === 'forgot'){
    mainViews.classList.add('hidden');
    forgotView.classList.remove('hidden');
  } else {
    forgotView.classList.add('hidden');
    mainViews.classList.remove('hidden');
    if(view === 'login'){
      loginView.classList.remove('hidden'); registerView.classList.add('hidden');
      tabLogin.classList.add('active'); tabRegister.classList.remove('active');
    } else {
      registerView.classList.remove('hidden'); loginView.classList.add('hidden');
      tabRegister.classList.add('active'); tabLogin.classList.remove('active');
    }
  }
  const msg = document.getElementById('authMsg');
  if(msg){ msg.textContent = ''; msg.className = 'auth-msg'; }
}
function authSetMsg(text, type){
  const el = document.getElementById('authMsg');
  if(el){ el.textContent = text; el.className = 'auth-msg ' + (type||''); }
}
function authTogglePass(id, btn){
  const el = document.getElementById(id);
  el.type = el.type === 'password' ? 'text' : 'password';
  btn.textContent = el.type === 'password' ? '👁' : '🙈';
}
let regPhotoData = null;
const regPhotoInputEl = document.getElementById('regPhotoInput');
if(regPhotoInputEl){
  regPhotoInputEl.addEventListener('change', (e)=>{
    const file = e.target.files[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = (ev)=>{
      regPhotoData = ev.target.result;
      const preview = document.getElementById('regAvatarPreview');
      if(preview){ preview.style.backgroundImage = 'url(' + regPhotoData + ')'; preview.textContent = ''; }
    };
    reader.readAsDataURL(file);
  });
}
function authRegister(){
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const pass = document.getElementById('regPassword').value;
  if(!name || !email || pass.length < 6){ authSetMsg('Please fill all fields (password min 6 characters)', 'error'); return; }
  const users = authGetUsers();
  if(users.some(u=>u.email===email)){ authSetMsg('An account with this email already exists', 'error'); return; }
  users.push({name:name, email:email, password:pass, photo:regPhotoData});
  authSaveUsers(users);
  authSetMsg('Account created ✓ Please log in.', 'success');
  const preview = document.getElementById('regAvatarPreview');
  if(preview){ preview.style.backgroundImage = 'none'; preview.textContent = ''; }
  regPhotoData = null;
  setTimeout(()=>{ authShow('login'); const le = document.getElementById('loginEmail'); if(le) le.value = email; }, 900);
}
function authLogin(){
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass = document.getElementById('loginPassword').value;
  const users = authGetUsers();
  const user = users.find(u=>u.email===email && u.password===pass);
  if(!user){ authSetMsg('Incorrect email or password', 'error'); return; }
  localStorage.setItem('scankaro_loggedin', email);
  authCloseModal();
  authUpdateHeaderUI();
  showToast('✓ Login successful — welcome, ' + user.name + '!');
  if(typeof authOnLoginSuccess === 'function') authOnLoginSuccess();
}
function authResetPassword(){
  const email = document.getElementById('forgotEmail').value.trim().toLowerCase();
  const newPass = document.getElementById('forgotNewPassword').value;
  if(newPass.length < 6){ authSetMsg('New password must be at least 6 characters', 'error'); return; }
  const users = authGetUsers();
  const user = users.find(u=>u.email===email);
  if(!user){ authSetMsg('No account found with that email', 'error'); return; }
  user.password = newPass;
  authSaveUsers(users);
  authSetMsg('Password updated ✓ Please log in.', 'success');
  setTimeout(()=>{ authShow('login'); const le = document.getElementById('loginEmail'); if(le) le.value = email; }, 900);
}
function authLogout(){
  localStorage.removeItem('scankaro_loggedin');
  authUpdateHeaderUI();
  showToast('Logged out');
}
document.addEventListener('click', (e)=>{
  const gate = document.getElementById('authGate');
  if(gate && e.target === gate) authCloseModal();
});

/* ===== Profile (edit name + photo) ===== */
function openProfileModal(){
  const user = authCurrentUser();
  if(!user) return;
  document.getElementById('profileNameInput').value = user.name;
  document.getElementById('profileEmailInput').value = user.email;
  authRenderAvatar(document.getElementById('profileModalAvatar'), user);
  const msg = document.getElementById('profileMsg');
  if(msg){ msg.textContent = ''; msg.className = 'auth-msg'; }
  document.getElementById('profileModal').classList.remove('hidden');
  document.body.classList.add('auth-locked');
}
function closeProfileModal(){
  document.getElementById('profileModal').classList.add('hidden');
  document.body.classList.remove('auth-locked');
}
function saveProfile(){
  const user = authCurrentUser();
  if(!user) return;
  const newName = document.getElementById('profileNameInput').value.trim();
  if(!newName){
    const msg = document.getElementById('profileMsg');
    if(msg){ msg.textContent = 'Name cannot be empty'; msg.className = 'auth-msg error'; }
    return;
  }
  const users = authGetUsers();
  const target = users.find(u=>u.email===user.email);
  target.name = newName;
  authSaveUsers(users);
  authUpdateHeaderUI();
  showToast('✓ Profile updated');
  closeProfileModal();
}
const profilePhotoInputEl = document.getElementById('profilePhotoInput');
if(profilePhotoInputEl){
  profilePhotoInputEl.addEventListener('change', (e)=>{
    const file = e.target.files[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = (ev)=>{
      const user = authCurrentUser();
      if(!user) return;
      const users = authGetUsers();
      const target = users.find(u=>u.email===user.email);
      target.photo = ev.target.result;
      authSaveUsers(users);
      authRenderAvatar(document.getElementById('profileModalAvatar'), target);
      authUpdateHeaderUI();
      showToast('✓ Photo updated');
    };
    reader.readAsDataURL(file);
  });
}
document.addEventListener('click', (e)=>{
  const pModal = document.getElementById('profileModal');
  if(pModal && e.target === pModal) closeProfileModal();
});

/* ===== Welcome popup (shown once per browser session) ===== */
(function showWelcomePopupOnce(){
  const overlay = document.getElementById('welcomePopupOverlay');
  if(!overlay) return;
  if(sessionStorage.getItem('scankaro_welcome_shown')) return;
  setTimeout(()=>{
    overlay.classList.remove('hidden');
    sessionStorage.setItem('scankaro_welcome_shown', '1');
  }, 1200);
})();
function closeWelcomePopup(){
  const overlay = document.getElementById('welcomePopupOverlay');
  if(overlay) overlay.classList.add('hidden');
}
document.addEventListener('click', (e)=>{
  const overlay = document.getElementById('welcomePopupOverlay');
  if(overlay && e.target === overlay) closeWelcomePopup();
});

authUpdateHeaderUI();
