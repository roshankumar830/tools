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


/* ---- Blog page data ---- */
const BLOG_ALL = [
  {title:'5 tools every freelancer needs', date:'25 Jul 2026', excerpt:'These tools make your workflow 2x faster.',
   content:'The biggest challenge in freelancing is time management — client work, invoicing, and your own productivity all have to be handled alone. Here are 5 tools that make a freelancer\'s daily workflow a lot easier.\n\n1) Invoice Generator — send clients a professional invoice without needing any design software, build it right in your browser and print or save it as a PDF.\n\n2) QR Code Generator — turn your payment UPI ID or portfolio link into a QR code, making it instant to share with clients.\n\n3) Word Counter — if you write content, you can instantly check a client\'s word-count requirements.\n\n4) Password Generator — create a different strong password for every client project so security is never compromised.\n\n5) Time Zone Converter — no more confusion when scheduling meetings with international clients.\n\nAll of these tools are free and work instantly with no signup — just get started.'},
  {title:'QR codes: a quick guide', date:'14 Jul 2026', excerpt:'How QR codes work, and best practices.',
   content:'A QR code (Quick Response code) is a square-shaped barcode that hides text, a link, or contact information inside it — scan it with a camera and the information appears instantly.\n\nHow it works: a QR code is made of small black-and-white squares (modules) that represent binary data. The three large squares in the corners are called "position markers" — they tell the camera the angle of the QR code so it can be read correctly even when scanned at a tilt. The data in the middle also has built-in "error correction," meaning even if a small part of the QR code is damaged or blurry, it can still be scanned successfully.\n\nBest practices:\n• Keep the QR code at least 2x2 cm so a phone camera can focus on it easily.\n• Use high contrast — a dark color on a light background is the most reliable.\n• Don\'t try to cram in too much data (like a full HD image) — a QR code\'s capacity is limited (~3KB), and going over that means it simply won\'t scan.\n• Always test-scan it yourself before printing.\n\nOn ScanKaro you can create QR codes for links, Wi-Fi, UPI, vCards and 15+ other types — completely free.'},
  {title:'Why privacy-first tools matter', date:'02 Jul 2026', excerpt:'How to get things done while keeping your data safe.',
   content:'Nearly every online tool today asks you to sign up, and once you do, your data ends up stored on their servers — where it can be analyzed, sold, or leaked at any time. Privacy-first tools take the opposite approach.\n\nWith tools like ScanKaro, all processing happens right in your own browser — whether you\'re compressing an image, generating a QR code, or creating a password, nothing is ever sent to a server. That means no tracking, no risk of data leaks, and your personal or business information never falls into a third party\'s hands.\n\nThis approach does come with some limitations — heavy processing like running AI models isn\'t possible in a browser — but for everyday tasks (compress, convert, calculate, generate), it\'s the safest and fastest way to get things done.\n\nWhenever you use an online tool, it\'s always worth checking where your data actually goes.'},
  {title:'EMI vs lump-sum: what to choose', date:'20 Jun 2026', excerpt:'Understand this before you take out a loan.',
   content:'Whenever you make a big purchase — a house, a car, or a gadget — the most common question is: pay via EMI, or pay the full amount at once?\n\nAdvantage of lump-sum (paying all at once): no interest is charged, and there\'s no loan hanging over you. If you have the full amount available and that money isn\'t earning a better return elsewhere than the loan\'s interest rate, lump-sum is the better choice.\n\nAdvantage of EMI: your cash flow stays healthier — the full amount doesn\'t leave at once, and you can invest the rest or keep it for emergencies. But with interest added, the total cost ends up higher.\n\nSimple rule: if the EMI\'s interest rate is lower than the return on your investments, taking the EMI and investing the money you save can be the smarter choice. If it\'s the other way round, lump-sum is better.\n\nUse ScanKaro\'s EMI Calculator and Interest Calculator to compare both scenarios and decide.'},
  {title:'What does BMI actually mean', date:'10 Jun 2026', excerpt:'How to use BMI for tracking your health.',
   content:'BMI (Body Mass Index) is a simple formula that uses your height and weight to tell you whether your weight falls in a healthy range. The formula is: weight (kg) ÷ height (m)².\n\nGeneral categories:\n• Below 18.5 — Underweight\n• 18.5–24.9 — Normal\n• 25–29.9 — Overweight\n• 30 and above — Obese\n\nIt\'s important to understand that BMI is a general guideline, not a medical diagnosis. It doesn\'t account for muscle mass, bone density, or body composition — so an athlete with a lot of muscle might show as "overweight" on BMI even though they\'re perfectly healthy.\n\nUse BMI only as a starting point, and if you have any health concerns, consulting a doctor is always the best move.\n\nScanKaro\'s BMI Calculator gives you an instant result — just enter your height and weight, and you\'ll know your category right away.'},
  {title:'Tips for creating strong passwords', date:'28 May 2026', excerpt:'Simple ways to keep your account safe.',
   content:'A weak password is the single most common reason accounts get hacked. Follow these tips to create a strong one:\n\n1) Length matters — use at least 12 characters. The longer the password, the harder it is to crack.\n\n2) Mix it up — use uppercase, lowercase, numbers, and symbols together.\n\n3) Avoid predictable patterns — things like "Password123!" or your name plus your birth year are the first things hackers try.\n\n4) Use a different password for every account — if one account is ever compromised, the rest stay safe.\n\n5) Use a password manager — remembering that many unique passwords is hard, and a trusted password manager makes it easy.\n\nScanKaro\'s Password Generator creates a strong, random password in one click — you can even customize the length and character types.'}
];
let blogShown = 3;
function renderBlog(){
  document.getElementById('blogGrid').innerHTML = BLOG_ALL.slice(0, blogShown).map((b,i)=>
    `<div class="card"><p class="blog-date">${b.date}</p><h3>${b.title}</h3><p>${b.excerpt}</p><span class="try" style="cursor:pointer;" onclick="openBlogPost(${i})">Read more →</span></div>`
  ).join('');
  document.getElementById('loadMoreBtn').style.display = blogShown >= BLOG_ALL.length ? 'none' : 'inline-block';
}
renderBlog();
document.getElementById('loadMoreBtn').addEventListener('click', ()=>{ blogShown += 3; renderBlog(); });

function openBlogPost(i){
  const post = BLOG_ALL[i];
  document.getElementById('blogModalDate').textContent = post.date;
  document.getElementById('blogModalTitle').textContent = post.title;
  document.getElementById('blogModalBody').innerHTML = post.content.split('\n\n').map(p=> `<p style="margin:0 0 14px; line-height:1.75; white-space:pre-line;">${p}</p>`).join('');
  document.getElementById('blogModalOverlay').classList.remove('hidden');
  document.body.classList.add('auth-locked');
}
function closeBlogPost(){
  document.getElementById('blogModalOverlay').classList.add('hidden');
  document.body.classList.remove('auth-locked');
}
document.addEventListener('click', (e)=>{
  const overlay = document.getElementById('blogModalOverlay');
  if(overlay && e.target === overlay) closeBlogPost();
});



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
