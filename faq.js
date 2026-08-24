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


/* ---- FAQ page data ---- */
const FAQS = [
  {q:'Is ScanKaro free?', a:'Yes, all core tools are completely free — no hidden charges.'},
  {q:'Do I need to sign up?', a:'You can browse freely without signing up — you will only need an account to actually use a tool.'},
  {q:'Is my data safe?', a:'Absolutely — we do not store your data on any server; everything is processed right in your browser.'},
  {q:'Can I use this on mobile?', a:'Yes, ScanKaro is fully responsive and works smoothly on every device.'},
  {q:'How do I contact support?', a:'Send a message from the Contact page, or email hello@scankaro.app.'},
  {q:'Do new tools get added regularly?', a:'Yes, we regularly add new tools.'}
];
function renderFaq(list){
  document.getElementById('faqList').innerHTML = list.map((f,i)=>`
    <div class="faq-item" id="faq${i}">
      <div class="faq-q" data-i="${i}">${f.q}<span>+</span></div>
      <div class="faq-a">${f.a}</div>
    </div>`).join('');
  document.querySelectorAll('.faq-q').forEach(q=> q.addEventListener('click', ()=> q.parentElement.classList.toggle('open')));
}
renderFaq(FAQS);
document.getElementById('faqSearch').addEventListener('input', (e)=>{
  const q = e.target.value.trim().toLowerCase();
  const filtered = FAQS.filter(f=> f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  renderFaq(filtered);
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
