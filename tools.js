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


/* ---- Tools page: 60 working tools ---- */
const TOOLS = [
  {key:'qr', icon:'📱', name:'QR Code Generator', desc:'Link, UPI, WiFi aur bahut kuch ek QR mein badlo.', accent:'#4F46E5'},
  {key:'image', icon:'🗜️', name:'Image Compressor', desc:'Shrink the size without ruining image quality.', accent:'#14B8A6'},
  {key:'pdf', icon:'📄', name:'PDF Converter', desc:'Instantly convert an image into a PDF.', accent:'#EF4444'},
  {key:'text', icon:'🔤', name:'Word Counter', desc:'Instantly count words, characters, and reading time.', accent:'#F59E0B'},
  {key:'color', icon:'🎨', name:'Color Picker', desc:'Pick the perfect color code and build a palette.', accent:'#EC4899'},
  {key:'unit', icon:'📏', name:'Unit Converter', desc:'Length, weight, temperature — sab ek jagah.', accent:'#0EA5E9'},
  {key:'password', icon:'🔐', name:'Password Generator', desc:'Strong, random passwords ek click mein.', accent:'#8B5CF6'},
  {key:'age', icon:'🎂', name:'Age Calculator', desc:'Exact age saal, mahine aur din mein jaano.', accent:'#10B981'},
  {key:'bmi', icon:'⚖️', name:'BMI Calculator', desc:'Check your BMI from your height and weight.', accent:'#F97316'},
  {key:'percentage', icon:'💯', name:'Percentage Calculator', desc:'Instantly work out any percentage, whatever the formula.', accent:'#06B6D4'},
  {key:'textcase', icon:'🔡', name:'Text Case Converter', desc:'UPPER, lower, Title Case — ek click mein.', accent:'#A855F7'},
  {key:'emi', icon:'🏦', name:'EMI Calculator', desc:'Loan ki monthly EMI aur total interest jaano.', accent:'#D946EF'},
  {key:'random', icon:'🎲', name:'Random Number Generator', desc:'Do numbers ke beech random number nikalo.', accent:'#F43F5E'},
  {key:'imgqr', icon:'📸', name:'Image to QR (Batch)', desc:'Add as many images as you want, get a QR for each, download all as one ZIP.', accent:'#2563EB'},
  {key:'socialqr', icon:'📲', name:'Social Media QR', desc:'Turn a number or username into a WhatsApp, Instagram or Facebook QR code.', accent:'#16A34A'},
  {key:'gst', icon:'🧾', name:'GST Calculator', desc:'Add or remove GST from any amount instantly.', accent:'#0284C7'},
  {key:'discount', icon:'🏷️', name:'Discount Calculator', desc:'Find the final price and how much you save.', accent:'#EA580C'},
  {key:'base64', icon:'🔣', name:'Base64 Encode/Decode', desc:'Convert text to Base64 or decode it back.', accent:'#4338CA'},
  {key:'lorem', icon:'📃', name:'Lorem Ipsum Generator', desc:'Generate placeholder paragraphs for designs.', accent:'#B45309'},
  {key:'barcode', icon:'📇', name:'Barcode Generator', desc:'Turn any number or code into a scannable barcode.', accent:'#0F766E'},
  {key:'batchcompress', icon:'🗂️', name:'Batch Image Compressor', desc:'Compress any number of images and download them all in one ZIP.', accent:'#0891B2'},
  {key:'tts', icon:'🔊', name:'Text to Speech', desc:'Type anything and hear it read out loud.', accent:'#9333EA'},
  {key:'slug', icon:'🔗', name:'URL Slug Generator', desc:'Turn any title into a clean, web-friendly URL slug.', accent:'#65A30D'},
  {key:'timezone', icon:'🌐', name:'Time Zone Converter', desc:'Convert a time between major world time zones.', accent:'#1D4ED8'},
  {key:'interest', icon:'💰', name:'Interest Calculator', desc:'Work out simple and compound interest on any amount.', accent:'#B91C1C'},
  {key:'reverse', icon:'🔁', name:'Text Reverser', desc:'Reverse your text letter by letter or word by word.', accent:'#C2410C'},
  {key:'tip', icon:'🍽️', name:'Tip & Bill Splitter', desc:'Split a bill with tip between any number of people.', accent:'#059669'},
  {key:'numwords', icon:'🔢', name:'Number to Words', desc:'Convert any number into written English words.', accent:'#7E22CE'},
  {key:'countdown', icon:'⏳', name:'Countdown Timer', desc:'Live countdown to any date and time you choose.', accent:'#DB2777'},
  {key:'textdiff', icon:'📝', name:'Text Compare', desc:'Compare two pieces of text and see what changed.', accent:'#334155'},
  {key:'wifiqr', icon:'📶', name:'Wi-Fi QR Generator', desc:'Turn your Wi-Fi network details into a scan-to-connect QR code.', accent:'#0EA5E9'},
  {key:'contactqr', icon:'👤', name:'Contact QR Generator', desc:'Turn a name and phone number into a scannable contact card QR.', accent:'#4F46E5'},
  {key:'whatsappgen', icon:'💬', name:'WhatsApp Message Generator', desc:'Create a WhatsApp link with a pre-filled message, ready to share.', accent:'#16A34A'},
  {key:'emailsig', icon:'✉️', name:'Email Signature Generator', desc:'Build a clean, professional email signature and copy the HTML.', accent:'#0284C7'},
  {key:'viscard', icon:'🪪', name:'Digital Visiting Card Generator', desc:'Create a shareable digital visiting card in seconds.', accent:'#7C3AED'},
  {key:'favicon', icon:'🖼️', name:'Favicon Generator', desc:'Turn any image into a website favicon, ready to download.', accent:'#DB2777'},
  {key:'websiteqr', icon:'🌐', name:'Website QR Generator', desc:'Turn any website URL into a clean, scannable QR code.', accent:'#14B8A6'},
  {key:'linkbio', icon:'🔗', name:'Link-in-Bio Page Generator', desc:'Build a simple links page for your social media bio.', accent:'#F59E0B'},
  {key:'clipboard', icon:'📋', name:'Clipboard Manager', desc:'Save multiple text snippets and copy any of them instantly.', accent:'#64748B'},
  {key:'invoice', icon:'🧾', name:'Invoice Generator', desc:'Create a clean, printable invoice for your business.', accent:'#0F766E'},
  {key:'quotation', icon:'🧮', name:'Quotation Generator', desc:'Create a printable price quotation for a client.', accent:'#B45309'},
  {key:'idcard', icon:'🎫', name:'ID Card Generator', desc:'Design a simple printable ID card with a photo.', accent:'#9333EA'},
  {key:'certificate', icon:'📜', name:'Certificate Generator', desc:'Create a printable certificate of achievement.', accent:'#CA8A04'},
  {key:'resume', icon:'📝', name:'Resume/CV Generator', desc:'Build a clean, printable resume from your details.', accent:'#1D4ED8'},
  {key:'birthdayinvite', icon:'🎂', name:'Birthday Invitation Generator', desc:'Design a printable birthday party invitation.', accent:'#EC4899'},
  {key:'weddinginvite', icon:'💍', name:'Wedding Invitation Generator', desc:'Design a printable wedding invitation card.', accent:'#DB2777'},
  {key:'eventinvite', icon:'🎉', name:'Event Invitation Generator', desc:'Design a printable invitation for any event.', accent:'#7E22CE'},
  {key:'printmaker', icon:'🖨️', name:'Print Page Maker', desc:'Paste any text and get a clean, print-ready page.', accent:'#334155'},
  {key:'filerenamer', icon:'🗃️', name:'File Renamer Tool', desc:'Rename many files at once and download them as a ZIP.', accent:'#059669'},
  {key:'extchecker', icon:'🧹', name:'File Extension Checker', desc:'Check any file\'s extension and its likely file type.', accent:'#DC2626'},
  {key:'binary', icon:'💻', name:'Text ↔ Binary Converter', desc:'Convert text to binary code, or binary back to text.', accent:'#334155'},
  {key:'morse', icon:'📡', name:'Morse Code Translator', desc:'Translate text to Morse code, or Morse back to text.', accent:'#0F766E'},
  {key:'palindrome', icon:'🔄', name:'Palindrome Checker', desc:'Check if a word or phrase reads the same backwards.', accent:'#9333EA'},
  {key:'roman', icon:'🏛️', name:'Roman Numeral Converter', desc:'Convert numbers to Roman numerals, or the other way.', accent:'#B45309'},
  {key:'qrdecode', icon:'🔍', name:'QR Code Decoder', desc:'Upload a QR code image and instantly read what it says.', accent:'#1D4ED8'},
  {key:'charanalyzer', icon:'🔠', name:'Character Type Analyzer', desc:'Break text down into letters, digits, spaces and symbols.', accent:'#059669'},
  {key:'textrepeat', icon:'♻️', name:'Text Repeater', desc:'Repeat any text a chosen number of times.', accent:'#C2410C'},
  {key:'fibonacci', icon:'🌀', name:'Fibonacci Generator', desc:'Generate the Fibonacci sequence up to any length.', accent:'#7C3AED'},
  {key:'prime', icon:'🔢', name:'Prime Number Checker', desc:'Check if a number is prime, or list primes up to it.', accent:'#DC2626'},
  {key:'idealweight', icon:'⚖️', name:'Ideal Weight Calculator', desc:'Estimate a healthy ideal body weight from your height.', accent:'#0891B2'},
  {key:'upiappqr', icon:'💳', name:'UPI App QR Generator', desc:'Generate a payment QR for PhonePe, Paytm, Google Pay or Navi using just a phone number.', accent:'#5B21B6'}
];

function renderToolsGrid(filter){
  const q = (filter || '').trim().toLowerCase();
  const items = q ? TOOLS.filter(t=> t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)) : TOOLS;
  const grid = document.getElementById('toolsGrid');
  const noResults = document.getElementById('toolsNoResults');
  const countEl = document.getElementById('toolsSearchCount');
  if(!items.length){
    grid.innerHTML = '';
    noResults.classList.remove('hidden');
  } else {
    noResults.classList.add('hidden');
    grid.innerHTML = items.map(t=>
      `<div class="card" style="cursor:pointer; border-top:4px solid ${t.accent};" onclick="openToolPanel('${t.key}')">
         <div class="ic" style="background:${t.accent}22; color:${t.accent};">${t.icon}</div>
         <h3>${t.name}</h3><p>${t.desc}</p>
       </div>`
    ).join('');
  }
  countEl.textContent = q ? `${items.length} of ${TOOLS.length} tools match "${filter}"` : `${TOOLS.length} tools available`;
}
renderToolsGrid('');
document.getElementById('toolsSearch').addEventListener('input', (e)=> renderToolsGrid(e.target.value));

function copyFieldValue(id){
  const el = document.getElementById(id);
  if(!el || !el.value){ showToast('Generate something first'); return; }
  navigator.clipboard.writeText(el.value).then(()=> showToast('Copied ✓'));
}
function printDoc(){
  window.print();
}
function fmtBytes(b){ if(b<1024) return b+' B'; if(b<1024*1024) return (b/1024).toFixed(1)+' KB'; return (b/1024/1024).toFixed(2)+' MB'; }
function hexToHsl(hex){
  let r=parseInt(hex.slice(1,3),16)/255, g=parseInt(hex.slice(3,5),16)/255, b=parseInt(hex.slice(5,7),16)/255;
  const max=Math.max(r,g,b), min=Math.min(r,g,b); let h,s,l=(max+min)/2;
  if(max===min){ h=s=0; } else {
    const d=max-min; s = l>0.5 ? d/(2-max-min) : d/(max+min);
    switch(max){ case r: h=(g-b)/d+(g<b?6:0); break; case g: h=(b-r)/d+2; break; default: h=(r-g)/d+4; }
    h*=60;
  }
  return [h, s*100, l*100];
}
function hslToHex(h,s,l){
  s/=100; l/=100;
  const c=(1-Math.abs(2*l-1))*s, x=c*(1-Math.abs((h/60)%2-1)), m=l-c/2;
  let r,g,b;
  if(h<60){r=c;g=x;b=0;} else if(h<120){r=x;g=c;b=0;} else if(h<180){r=0;g=c;b=x;}
  else if(h<240){r=0;g=x;b=c;} else if(h<300){r=x;g=0;b=c;} else {r=c;g=0;b=x;}
  const toHex = v=> Math.round((v+m)*255).toString(16).padStart(2,'0');
  return '#'+toHex(r)+toHex(g)+toHex(b);
}

const TOOL_HANDLERS = {
  qr:{
    render:()=>`
      <div class="field"><label>Text ya Link</label><textarea id="qrText" rows="2" placeholder="https://example.com ya koi bhi text"></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runQR()">Generate QR</button>
      <div id="qrOut" style="margin-top:16px; display:flex; flex-direction:column; align-items:center; gap:12px;"></div>`,
    init:()=>{}
  },
  image:{
    render:()=>`
      <label class="file-drop" for="imgFile">📁 Choose an image or drop it here</label>
      <input type="file" id="imgFile" accept="image/*" class="hidden">
      <div id="imgToolOut" class="hidden">
        <div class="range-row" style="margin-top:16px;"><label style="font-size:.82rem; font-weight:600; white-space:nowrap;">Quality</label><input type="range" id="imgQuality" min="10" max="95" value="70"><span id="imgQualityVal" style="font-size:.82rem; font-weight:700;">70%</span></div>
        <img id="imgPreview" class="tool-preview">
        <div class="tool-stats">
          <div class="tool-stat"><b id="origSize">-</b><span>Original</span></div>
          <div class="tool-stat"><b id="compSize">-</b><span>Compressed</span></div>
          <div class="tool-stat"><b id="savedPct">-</b><span>Saved</span></div>
          <div class="tool-stat"><b id="imgDims">-</b><span>Dimensions</span></div>
        </div>
        <button class="btn btn-primary" style="width:100%; margin-top:14px;" onclick="downloadCompressed()">⬇ Download Compressed Image</button>
      </div>`,
    init:()=>{
      let origImg = null, origBytes = 0, compBlob = null;
      const fileInput = document.getElementById('imgFile');
      fileInput.addEventListener('change', (e)=>{
        const file = e.target.files[0]; if(!file) return;
        origBytes = file.size;
        const reader = new FileReader();
        reader.onload = (ev)=>{
          const img = new Image();
          img.onload = ()=>{ origImg = img; document.getElementById('imgDims').textContent = img.width+'×'+img.height; document.getElementById('origSize').textContent = fmtBytes(origBytes); document.getElementById('imgToolOut').classList.remove('hidden'); compressNow(); };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
      document.getElementById('imgQuality').addEventListener('input', (e)=>{ document.getElementById('imgQualityVal').textContent = e.target.value+'%'; compressNow(); });
      function compressNow(){
        if(!origImg) return;
        const canvas = document.createElement('canvas');
        canvas.width = origImg.width; canvas.height = origImg.height;
        canvas.getContext('2d').drawImage(origImg,0,0);
        const q = document.getElementById('imgQuality').value/100;
        canvas.toBlob((blob)=>{
          compBlob = blob;
          document.getElementById('imgPreview').src = URL.createObjectURL(blob);
          document.getElementById('compSize').textContent = fmtBytes(blob.size);
          const saved = Math.max(0, Math.round((1 - blob.size/origBytes)*100));
          document.getElementById('savedPct').textContent = saved+'%';
        }, 'image/jpeg', q);
      }
      window.downloadCompressed = ()=>{
        if(!compBlob){ showToast('Choose an image first'); return; }
        const a = document.createElement('a'); a.href = URL.createObjectURL(compBlob); a.download = 'compressed.jpg'; a.click();
        showToast('Downloaded ✓');
      };
    }
  },
  pdf:{
    render:()=>`
      <label class="file-drop" for="pdfFile">📁 Choose the image you want as a PDF</label>
      <input type="file" id="pdfFile" accept="image/*" class="hidden">
      <img id="pdfPreview" class="tool-preview hidden">
      <button class="btn btn-primary hidden" id="pdfConvertBtn" style="width:100%; margin-top:14px;" onclick="runPdfConvert()">⬇ Convert & Download PDF</button>`,
    init:()=>{
      let dataUrl = null, ratio = 1;
      document.getElementById('pdfFile').addEventListener('change', (e)=>{
        const file = e.target.files[0]; if(!file) return;
        const reader = new FileReader();
        reader.onload = (ev)=>{
          dataUrl = ev.target.result;
          const img = new Image();
          img.onload = ()=>{ ratio = img.width/img.height; };
          img.src = dataUrl;
          document.getElementById('pdfPreview').src = dataUrl;
          document.getElementById('pdfPreview').classList.remove('hidden');
          document.getElementById('pdfConvertBtn').classList.remove('hidden');
        };
        reader.readAsDataURL(file);
      });
      window.runPdfConvert = ()=>{
        if(!dataUrl){ showToast('Choose an image first'); return; }
        if(typeof window.jspdf === 'undefined'){ showToast('⚠ PDF library did not load — check your internet connection'); return; }
        try{
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({orientation: ratio>1?'landscape':'portrait', unit:'pt', format:'a4'});
          const pageW = pdf.internal.pageSize.getWidth(), pageH = pdf.internal.pageSize.getHeight();
          let w = pageW-40, h = w/ratio;
          if(h > pageH-40){ h = pageH-40; w = h*ratio; }
          pdf.addImage(dataUrl, 'JPEG', (pageW-w)/2, (pageH-h)/2, w, h);
          pdf.save('scankaro-converted.pdf');
          showToast('PDF downloaded ✓');
        } catch(err){ showToast('Something went wrong, please try again'); }
      };
    }
  },
  text:{
    render:()=>`
      <div class="field"><label>Paste your text here</label><textarea id="wcInput" rows="7" placeholder="Type or paste your text here..."></textarea></div>
      <div class="tool-stats">
        <div class="tool-stat"><b id="wcWords">0</b><span>Words</span></div>
        <div class="tool-stat"><b id="wcChars">0</b><span>Characters</span></div>
        <div class="tool-stat"><b id="wcSentences">0</b><span>Sentences</span></div>
        <div class="tool-stat"><b id="wcRead">0 min</b><span>Reading time</span></div>
      </div>`,
    init:()=>{
      document.getElementById('wcInput').addEventListener('input', (e)=>{
        const v = e.target.value;
        const words = v.trim() ? v.trim().split(/\s+/).length : 0;
        const chars = v.length;
        const sentences = v.trim() ? (v.match(/[.!?]+/g)||[]).length || (v.trim()?1:0) : 0;
        document.getElementById('wcWords').textContent = words;
        document.getElementById('wcChars').textContent = chars;
        document.getElementById('wcSentences').textContent = sentences;
        document.getElementById('wcRead').textContent = Math.max(1, Math.ceil(words/200))+' min';
      });
    }
  },
  color:{
    render:()=>`
      <div class="field"><label>Choose a color</label><input type="color" id="colorPick" value="#4F46E5" style="height:52px; padding:4px; cursor:pointer;"></div>
      <div class="copy-row"><input id="colorHex" readonly value="#4F46E5"><button onclick="copyFieldValue('colorHex')">Copy HEX</button></div>
      <div class="copy-row" style="margin-top:8px;"><input id="colorRgb" readonly value="rgb(79,70,229)"><button onclick="copyFieldValue('colorRgb')">Copy RGB</button></div>
      <button class="btn btn-outline" style="width:100%; margin-top:14px;" onclick="genPalette()">🎲 Generate Matching Palette</button>
      <div class="swatch-row" id="paletteOut"></div>`,
    init:()=>{
      const pick = document.getElementById('colorPick');
      const update = ()=>{
        const hex = pick.value;
        document.getElementById('colorHex').value = hex;
        const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
        document.getElementById('colorRgb').value = `rgb(${r},${g},${b})`;
      };
      pick.addEventListener('input', update); update();
      window.genPalette = ()=>{
        const base = pick.value;
        const hsl = hexToHsl(base);
        const out = document.getElementById('paletteOut'); out.innerHTML='';
        [0, 30, 60, -30, 180].forEach(shift=>{
          const c = hslToHex((hsl[0]+shift+360)%360, hsl[1], hsl[2]);
          const sw = document.createElement('div'); sw.className='swatch'; sw.style.background=c; sw.title=c;
          sw.onclick = ()=>{ navigator.clipboard.writeText(c); showToast(c+' copy ho gaya ✓'); };
          out.appendChild(sw);
        });
      };
    }
  },
  unit:{
    render:()=>`
      <div class="chip-row" id="unitCats">
        <span class="chip active" data-cat="length">Length</span>
        <span class="chip" data-cat="weight">Weight</span>
        <span class="chip" data-cat="temp">Temperature</span>
      </div>
      <div class="field-row">
        <div class="field"><label>From</label><input type="number" id="unitFromVal" value="1"></div>
        <div class="field"><label>Unit</label><select id="unitFromSel"></select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Result</label><input type="text" id="unitToVal" readonly></div>
        <div class="field"><label>Unit</label><select id="unitToSel"></select></div>
      </div>`,
    init:()=>{
      const UNITS = {
        length:{m:1, km:1000, cm:0.01, mm:0.001, mile:1609.34, yard:0.9144, foot:0.3048, inch:0.0254},
        weight:{kg:1, g:0.001, lb:0.453592, oz:0.0283495}
      };
      const catEl = document.getElementById('unitCats');
      const fromSel = document.getElementById('unitFromSel'), toSel = document.getElementById('unitToSel');
      let cat = 'length';
      function fillSelects(){
        if(cat === 'temp'){
          fromSel.innerHTML = '<option value="C">Celsius</option><option value="F">Fahrenheit</option><option value="K">Kelvin</option>';
          toSel.innerHTML = '<option value="F">Fahrenheit</option><option value="C">Celsius</option><option value="K">Kelvin</option>';
        } else {
          const keys = Object.keys(UNITS[cat]);
          fromSel.innerHTML = keys.map(k=>`<option value="${k}">${k}</option>`).join('');
          toSel.innerHTML = keys.map((k,i)=>`<option value="${k}" ${i===1?'selected':''}>${k}</option>`).join('');
        }
        convert();
      }
      function convert(){
        const val = parseFloat(document.getElementById('unitFromVal').value) || 0;
        let result;
        if(cat === 'temp'){
          const f = fromSel.value, t = toSel.value;
          let celsius = f==='C'?val : f==='F'?(val-32)*5/9 : val-273.15;
          result = t==='C'?celsius : t==='F'?celsius*9/5+32 : celsius+273.15;
        } else {
          const base = val * UNITS[cat][fromSel.value];
          result = base / UNITS[cat][toSel.value];
        }
        document.getElementById('unitToVal').value = (Math.round(result*10000)/10000);
      }
      catEl.querySelectorAll('.chip').forEach(chip=>{
        chip.onclick = ()=>{
          catEl.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active'); cat = chip.dataset.cat; fillSelects();
        };
      });
      [fromSel, toSel].forEach(s=> s.addEventListener('change', convert));
      document.getElementById('unitFromVal').addEventListener('input', convert);
      fillSelects();
    }
  },
  password:{
    render:()=>`
      <div class="range-row"><label style="font-size:.82rem; font-weight:600; white-space:nowrap;">Length</label><input type="range" id="pwLen" min="6" max="32" value="14"><span id="pwLenVal" style="font-weight:700; font-size:.85rem;">14</span></div>
      <div class="chip-row">
        <span class="chip active" data-opt="upper">ABC</span>
        <span class="chip active" data-opt="lower">abc</span>
        <span class="chip active" data-opt="num">123</span>
        <span class="chip active" data-opt="sym">#$%</span>
      </div>
      <div class="copy-row"><input id="pwOut" readonly placeholder="Generate button dabao"><button onclick="copyFieldValue('pwOut')">Copy</button></div>
      <button class="btn btn-primary" style="width:100%; margin-top:14px;" onclick="genPassword()">🔐 Generate Password</button>`,
    init:()=>{
      document.getElementById('pwLen').addEventListener('input', (e)=> document.getElementById('pwLenVal').textContent = e.target.value);
      document.querySelectorAll('#tpBody .chip[data-opt]').forEach(chip=> chip.onclick = ()=> chip.classList.toggle('active'));
      window.genPassword = ()=>{
        const len = +document.getElementById('pwLen').value;
        const active = [...document.querySelectorAll('#tpBody .chip[data-opt].active')].map(c=>c.dataset.opt);
        const sets = {upper:'ABCDEFGHJKLMNPQRSTUVWXYZ', lower:'abcdefghjkmnpqrstuvwxyz', num:'23456789', sym:'!@#$%^&*'};
        let pool = active.map(a=>sets[a]).join('');
        if(!pool){ showToast('Choose at least one option'); return; }
        let pass = '';
        for(let i=0;i<len;i++){ pass += pool[Math.floor(Math.random()*pool.length)]; }
        document.getElementById('pwOut').value = pass;
      };
    }
  },
  age:{
    render:()=>`
      <div class="field"><label>Date of Birth (pick from calendar)</label><input type="date" id="ageDob"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="calcAge()">🎂 Calculate Age</button>
      <div class="tool-stats" id="ageOut" style="display:none;">
        <div class="tool-stat"><b id="ageY">0</b><span>Years</span></div>
        <div class="tool-stat"><b id="ageM">0</b><span>Months</span></div>
        <div class="tool-stat"><b id="ageW">0</b><span>Weeks</span></div>
        <div class="tool-stat"><b id="ageD">0</b><span>Days</span></div>
      </div>
      <div id="ageLiveWrap" style="display:none; margin-top:14px;">
        <p style="font-size:.78rem; color:var(--muted); text-align:center; margin:0 0 8px;">🔴 Live — total time since birth</p>
        <div class="tool-stats" style="grid-template-columns:repeat(3,1fr);">
          <div class="tool-stat"><b id="ageHr">0</b><span>Hours</span></div>
          <div class="tool-stat"><b id="ageMin">0</b><span>Minutes</span></div>
          <div class="tool-stat"><b id="ageSec">0</b><span>Seconds</span></div>
        </div>
      </div>`,
    init:()=>{
      let liveInterval = null;
      window.calcAge = ()=>{
        const dobVal = document.getElementById('ageDob').value;
        if(!dobVal){ showToast('Pick your date of birth from the calendar first'); return; }
        const dob = new Date(dobVal);
        const now0 = new Date();
        if(dob > now0){ showToast('That date is in the future'); return; }

        let y = now0.getFullYear()-dob.getFullYear(), m = now0.getMonth()-dob.getMonth(), d = now0.getDate()-dob.getDate();
        if(d<0){ m--; d += new Date(now0.getFullYear(), now0.getMonth(), 0).getDate(); }
        if(m<0){ y--; m += 12; }
        const totalDaysAtCalc = Math.floor((now0-dob)/86400000);
        document.getElementById('ageY').textContent = y;
        document.getElementById('ageM').textContent = m;
        document.getElementById('ageW').textContent = Math.floor(totalDaysAtCalc/7);
        document.getElementById('ageD').textContent = totalDaysAtCalc;
        document.getElementById('ageOut').style.display = 'grid';
        document.getElementById('ageLiveWrap').style.display = 'block';

        if(liveInterval) clearInterval(liveInterval);
        function tick(){
          const diffMs = new Date() - dob;
          document.getElementById('ageHr').textContent = Math.floor(diffMs/3600000).toLocaleString();
          document.getElementById('ageMin').textContent = Math.floor(diffMs/60000).toLocaleString();
          document.getElementById('ageSec').textContent = Math.floor(diffMs/1000).toLocaleString();
        }
        tick();
        liveInterval = setInterval(tick, 1000);
      };
    }
  },
  bmi:{
    render:()=>`
      <div class="field-row">
        <div class="field"><label>Height (cm)</label><input type="number" id="bmiHeight" placeholder="170"></div>
        <div class="field"><label>Weight (kg)</label><input type="number" id="bmiWeight" placeholder="65"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="calcBmi()">⚖️ Calculate BMI</button>
      <div id="bmiOut" style="display:none; margin-top:18px; text-align:center;">
        <div style="font-size:2.2rem; font-weight:800; font-family:'Sora',sans-serif;" id="bmiVal">0</div>
        <div class="chip active" id="bmiCat" style="display:inline-block;">Normal</div>
      </div>`,
    init:()=>{
      window.calcBmi = ()=>{
        const h = parseFloat(document.getElementById('bmiHeight').value)/100;
        const w = parseFloat(document.getElementById('bmiWeight').value);
        if(!h || !w){ showToast('Enter both height and weight'); return; }
        const bmi = w/(h*h);
        document.getElementById('bmiVal').textContent = bmi.toFixed(1);
        let cat = 'Normal', color = '#10B981';
        if(bmi < 18.5){ cat='Underweight'; color='#0EA5E9'; }
        else if(bmi >= 25 && bmi < 30){ cat='Overweight'; color='#F59E0B'; }
        else if(bmi >= 30){ cat='Obese'; color='#EF4444'; }
        const catEl = document.getElementById('bmiCat');
        catEl.textContent = cat; catEl.style.background = color; catEl.style.color = '#fff'; catEl.style.borderColor = color;
        document.getElementById('bmiOut').style.display = 'block';
      };
    }
  },
  percentage:{
    render:()=>`
      <h3 style="margin-top:0;">X% of Y</h3>
      <div class="field-row">
        <div class="field"><label>Percentage (%)</label><input type="number" id="pctX" placeholder="20"></div>
        <div class="field"><label>Of Value</label><input type="number" id="pctY" placeholder="500"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="calcPct1()">Calculate</button>
      <div class="copy-row" style="margin-top:10px;"><input id="pctOut1" readonly></div>
      <h3>X is what % of Y</h3>
      <div class="field-row">
        <div class="field"><label>Value X</label><input type="number" id="pctA" placeholder="100"></div>
        <div class="field"><label>Total Y</label><input type="number" id="pctB" placeholder="400"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="calcPct2()">Calculate</button>
      <div class="copy-row" style="margin-top:10px;"><input id="pctOut2" readonly></div>`,
    init:()=>{
      window.calcPct1 = ()=>{
        const x = parseFloat(document.getElementById('pctX').value), y = parseFloat(document.getElementById('pctY').value);
        if(isNaN(x)||isNaN(y)){ showToast('Enter both values'); return; }
        document.getElementById('pctOut1').value = `${x}% of ${y} = ${(x/100*y).toFixed(2)}`;
      };
      window.calcPct2 = ()=>{
        const a = parseFloat(document.getElementById('pctA').value), b = parseFloat(document.getElementById('pctB').value);
        if(isNaN(a)||isNaN(b)||b===0){ showToast('Enter both values correctly'); return; }
        document.getElementById('pctOut2').value = `${a} is ${(a/b*100).toFixed(2)}% of ${b}`;
      };
    }
  },
  textcase:{
    render:()=>`
      <div class="field"><label>Enter your text</label><textarea id="caseInput" rows="5" placeholder="Type or paste text..."></textarea></div>
      <div class="chip-row">
        <span class="chip active" onclick="convertCase('upper',this)">UPPERCASE</span>
        <span class="chip" onclick="convertCase('lower',this)">lowercase</span>
        <span class="chip" onclick="convertCase('title',this)">Title Case</span>
        <span class="chip" onclick="convertCase('sentence',this)">Sentence case</span>
      </div>
      <div class="field"><label>Result</label><textarea id="caseOutput" rows="5" readonly></textarea></div>
      <button class="btn btn-outline" style="width:100%;" onclick="copyFieldValue('caseOutput')">⧉ Copy Result</button>`,
    init:()=>{
      window.convertCase = (mode, el)=>{
        document.querySelectorAll('#tpBody .chip').forEach(c=>c.classList.remove('active'));
        if(el) el.classList.add('active');
        const v = document.getElementById('caseInput').value;
        let out = v;
        if(mode==='upper') out = v.toUpperCase();
        else if(mode==='lower') out = v.toLowerCase();
        else if(mode==='title') out = v.replace(/\w\S*/g, t=> t.charAt(0).toUpperCase()+t.substr(1).toLowerCase());
        else if(mode==='sentence') out = v.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c=>c.toUpperCase());
        document.getElementById('caseOutput').value = out;
      };
      document.getElementById('caseInput').addEventListener('input', ()=>{
        const active = document.querySelector('#tpBody .chip.active');
        const t = active ? active.textContent.toLowerCase() : 'uppercase';
        window.convertCase(t.includes('upper') ? 'upper' : t.includes('lower') ? 'lower' : t.includes('title') ? 'title' : 'sentence', null);
      });
    }
  },
  emi:{
    render:()=>`
      <div class="field"><label>Loan Amount (₹)</label><input type="number" id="emiP" placeholder="500000"></div>
      <div class="field-row">
        <div class="field"><label>Interest Rate (% per year)</label><input type="number" id="emiR" placeholder="9"></div>
        <div class="field"><label>Tenure (months)</label><input type="number" id="emiN" placeholder="60"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="calcEmi()">🏦 Calculate EMI</button>
      <div class="tool-stats" id="emiOut" style="display:none;">
        <div class="tool-stat"><b id="emiMonthly">-</b><span>Monthly EMI</span></div>
        <div class="tool-stat"><b id="emiTotal">-</b><span>Total Payment</span></div>
        <div class="tool-stat"><b id="emiInterest">-</b><span>Total Interest</span></div>
      </div>`,
    init:()=>{
      window.calcEmi = ()=>{
        const p = parseFloat(document.getElementById('emiP').value);
        const annual = parseFloat(document.getElementById('emiR').value);
        const n = parseFloat(document.getElementById('emiN').value);
        if(!p || !annual || !n){ showToast('Enter all values correctly'); return; }
        const r = annual/12/100;
        const emi = p * r * Math.pow(1+r,n) / (Math.pow(1+r,n)-1);
        const total = emi*n;
        document.getElementById('emiMonthly').textContent = '₹'+emi.toFixed(0);
        document.getElementById('emiTotal').textContent = '₹'+total.toFixed(0);
        document.getElementById('emiInterest').textContent = '₹'+(total-p).toFixed(0);
        document.getElementById('emiOut').style.display = 'grid';
      };
    }
  },
  random:{
    render:()=>`
      <div class="field-row">
        <div class="field"><label>Minimum</label><input type="number" id="randMin" value="1"></div>
        <div class="field"><label>Maximum</label><input type="number" id="randMax" value="100"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="genRandom()">🎲 Generate Number</button>
      <div style="text-align:center; margin-top:20px; font-size:2.6rem; font-weight:800; font-family:'Sora',sans-serif;" id="randOut">?</div>`,
    init:()=>{
      window.genRandom = ()=>{
        const min = parseInt(document.getElementById('randMin').value), max = parseInt(document.getElementById('randMax').value);
        if(isNaN(min)||isNaN(max)||min>max){ showToast('Enter Min and Max correctly'); return; }
        document.getElementById('randOut').textContent = Math.floor(Math.random()*(max-min+1))+min;
      };
    }
  },

  /* ---- 14. IMAGE TO QR (BATCH, DOWNLOAD ALL AS ZIP) ---- */
  imgqr:{
    render:()=>`
      <p style="font-size:.85rem; color:var(--muted); margin-top:0;">Select as many images as you like — 10, 20, 30, no limit. Each image is auto-compressed and turned into its own scannable QR code. Anyone can scan it with their phone camera to open the image directly. When you're done, download every QR code together in a single ZIP file.</p>
      <p class="imgqr-limit-note">⚠ Technical limit: a QR code can only hold about 3KB of data, so images are compressed to small previews — true HD photos cannot fit directly inside any QR code (even Google's own tools have this limit). For a full-HD image, upload your photo to a hosting site (like Google Drive or Imgur), then paste that link into the <b>QR Code Generator</b> tool instead.</p>
      <label class="file-drop" for="imgQrFile">📁 Select Images (multiple allowed)</label>
      <input type="file" id="imgQrFile" accept="image/*" multiple class="hidden">
      <div id="imgQrStatus" style="font-size:.8rem; color:var(--muted); margin-top:10px;"></div>
      <div id="imgQrGrid" class="imgqr-grid"></div>
      <button class="btn btn-primary hidden" id="imgQrDownloadAll" style="width:100%; margin-top:16px;">⬇ Download All as ZIP</button>`,
    init:()=>{
      const zipEntries = [];
      const grid = document.getElementById('imgQrGrid');
      const statusEl = document.getElementById('imgQrStatus');
      const downloadAllBtn = document.getElementById('imgQrDownloadAll');

      function loadImage(file){
        return new Promise((resolve, reject)=>{
          const reader = new FileReader();
          reader.onload = (ev)=>{
            const img = new Image();
            img.onload = ()=> resolve(img);
            img.onerror = reject;
            img.src = ev.target.result;
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }

      function compressToFit(img){
        const MAX_CHARS = 2200;
        let size = 220, quality = 0.6;
        for(let attempt=0; attempt<7; attempt++){
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, size / Math.max(img.width, img.height));
          canvas.width = Math.max(1, Math.round(img.width*scale));
          canvas.height = Math.max(1, Math.round(img.height*scale));
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          if(dataUrl.length <= MAX_CHARS) return dataUrl;
          size = Math.round(size*0.8);
          quality = Math.max(0.25, quality-0.1);
        }
        return null;
      }

      async function handleFiles(fileList){
        const files = Array.from(fileList);
        if(!files.length) return;
        grid.innerHTML = '';
        zipEntries.length = 0;
        downloadAllBtn.classList.add('hidden');
        statusEl.textContent = `Processing ${files.length} image(s)...`;

        for(let i=0;i<files.length;i++){
          const label = `Image ${i+1}`;
          const card = document.createElement('div');
          card.className = 'imgqr-card';
          card.innerHTML = `<div class="imgqr-title">${label}</div><div class="imgqr-qrbox"></div>`;
          grid.appendChild(card);
          try{
            const img = await loadImage(files[i]);
            const dataUrl = compressToFit(img);
            const qrBox = card.querySelector('.imgqr-qrbox');
            if(!dataUrl){
              qrBox.innerHTML = '<p style="font-size:.78rem; color:var(--danger);">⚠ Too large to fit in a QR code, even after compression. Try a smaller or simpler image.</p>';
              continue;
            }
            if(typeof QRCode === 'undefined'){
              qrBox.innerHTML = '<p style="font-size:.78rem; color:var(--danger);">⚠ QR library did not load — check your internet connection.</p>';
              continue;
            }
            new QRCode(qrBox, { text: dataUrl, width: 140, height: 140, correctLevel: QRCode.CorrectLevel.L });
            await new Promise(r=> setTimeout(r, 60));
            const canvas = qrBox.querySelector('canvas');
            if(canvas){
              const dlBtn = document.createElement('button');
              dlBtn.className = 'btn btn-outline'; dlBtn.style.width='100%'; dlBtn.style.marginTop='8px';
              dlBtn.textContent = '⬇ Download';
              dlBtn.onclick = ()=>{
                const a = document.createElement('a'); a.download = `image-qr-${i+1}.png`; a.href = canvas.toDataURL('image/png'); a.click();
              };
              card.appendChild(dlBtn);
              const blobData = canvas.toDataURL('image/png').split(',')[1];
              zipEntries.push({ name: `image-qr-${i+1}.png`, base64: blobData });
            }
          } catch(err){
            const qrBox = card.querySelector('.imgqr-qrbox');
            qrBox.innerHTML = '<p style="font-size:.78rem; color:var(--danger);">⚠ Could not process this image.</p>';
          }
        }
        statusEl.textContent = `${zipEntries.length} of ${files.length} image(s) converted to QR successfully.`;
        if(zipEntries.length) downloadAllBtn.classList.remove('hidden');
      }

      document.getElementById('imgQrFile').addEventListener('change', (e)=> handleFiles(e.target.files));

      downloadAllBtn.addEventListener('click', async ()=>{
        if(typeof JSZip === 'undefined'){ showToast('⚠ ZIP library did not load — check your internet connection'); return; }
        if(!zipEntries.length){ showToast('Generate some QR codes first'); return; }
        showToast('Preparing ZIP file...');
        const zip = new JSZip();
        zipEntries.forEach(e=> zip.file(e.name, e.base64, {base64:true}));
        const blob = await zip.generateAsync({type:'blob'});
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'scankaro-image-qr-codes.zip'; a.click();
        showToast('ZIP downloaded ✓ All QR codes are inside');
      });
    }
  },

  /* ---- 15. SOCIAL MEDIA QR (WHATSAPP / INSTAGRAM / FACEBOOK) ---- */
  socialqr:{
    render:()=>`
      <p style="font-size:.85rem; color:var(--muted); margin-top:0;">Pick a platform, enter the number or username, and get a ready-to-scan QR code.</p>
      <div class="chip-row" id="socialPlatforms">
        <span class="chip active" data-p="whatsapp">💬 WhatsApp</span>
        <span class="chip" data-p="instagram">📷 Instagram</span>
        <span class="chip" data-p="facebook">📘 Facebook</span>
      </div>
      <div id="socialFieldArea"></div>
      <button class="btn btn-primary" style="width:100%; margin-top:6px;" onclick="genSocialQr()">Generate QR Code</button>
      <div class="copy-row" style="margin-top:14px;"><input id="socialLinkOut" readonly placeholder="Your link will appear here"><button onclick="copyFieldValue('socialLinkOut')">Copy Link</button></div>
      <div id="socialQrOut" style="margin-top:16px; display:flex; flex-direction:column; align-items:center; gap:12px;"></div>`,
    init:()=>{
      let platform = 'whatsapp';
      const fieldArea = document.getElementById('socialFieldArea');
      function renderField(){
        if(platform === 'whatsapp'){
          fieldArea.innerHTML = `
            <div class="field"><label>WhatsApp Number (with country code)</label><input id="socialInput" placeholder="919876543210"></div>
            <div class="field"><label>Pre-filled Message (optional)</label><input id="socialMsg" placeholder="Hi! I'd like to know more..."></div>`;
        } else if(platform === 'instagram'){
          fieldArea.innerHTML = `<div class="field"><label>Instagram Username</label><input id="socialInput" placeholder="yourusername"></div>`;
        } else {
          fieldArea.innerHTML = `<div class="field"><label>Facebook Username or Page Name</label><input id="socialInput" placeholder="yourpage"></div>`;
        }
      }
      renderField();
      document.querySelectorAll('#socialPlatforms .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#socialPlatforms .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active');
          platform = chip.dataset.p;
          renderField();
        };
      });
      window.genSocialQr = ()=>{
        const raw = (document.getElementById('socialInput').value || '').trim();
        if(!raw){ showToast('Please enter a number or username'); return; }
        let link = '';
        if(platform === 'whatsapp'){
          const num = raw.replace(/[^0-9]/g,'');
          const msg = (document.getElementById('socialMsg').value || '').trim();
          link = `https://wa.me/${num}${msg ? '?text='+encodeURIComponent(msg) : ''}`;
        } else if(platform === 'instagram'){
          link = `https://instagram.com/${raw.replace('@','')}`;
        } else {
          link = `https://facebook.com/${raw.replace('@','')}`;
        }
        document.getElementById('socialLinkOut').value = link;
        if(typeof QRCode === 'undefined'){ showToast('⚠ QR library did not load — check your internet connection'); return; }
        const out = document.getElementById('socialQrOut');
        out.innerHTML = '';
        const box = document.createElement('div');
        box.style.background = '#fff'; box.style.padding = '14px'; box.style.borderRadius = '14px';
        out.appendChild(box);
        new QRCode(box, { text: link, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.H });
        const dl = document.createElement('button');
        dl.className = 'btn btn-primary'; dl.textContent = '⬇ Download QR PNG';
        dl.onclick = ()=>{
          const canvas = box.querySelector('canvas');
          if(!canvas){ showToast('QR is still rendering, try again'); return; }
          const a = document.createElement('a'); a.download = `${platform}-qr.png`; a.href = canvas.toDataURL('image/png'); a.click();
        };
        out.appendChild(dl);
      };
    }
  },

  /* ---- 16. GST CALCULATOR ---- */
  gst:{
    render:()=>`
      <div class="chip-row" id="gstMode">
        <span class="chip active" data-m="add">Add GST</span>
        <span class="chip" data-m="remove">Remove GST</span>
      </div>
      <div class="field-row">
        <div class="field"><label>Amount (₹)</label><input type="number" id="gstAmount" placeholder="1000"></div>
        <div class="field"><label>GST Rate (%)</label><select id="gstRate"><option value="5">5%</option><option value="12">12%</option><option value="18" selected>18%</option><option value="28">28%</option></select></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="calcGst()">🧾 Calculate</button>
      <div class="tool-stats" id="gstOut" style="display:none; grid-template-columns:repeat(3,1fr);">
        <div class="tool-stat"><b id="gstBase">-</b><span>Base Amount</span></div>
        <div class="tool-stat"><b id="gstAmt">-</b><span>GST Amount</span></div>
        <div class="tool-stat"><b id="gstTotal">-</b><span>Total Amount</span></div>
      </div>`,
    init:()=>{
      let mode = 'add';
      document.querySelectorAll('#gstMode .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#gstMode .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active'); mode = chip.dataset.m;
        };
      });
      window.calcGst = ()=>{
        const amount = parseFloat(document.getElementById('gstAmount').value);
        const rate = parseFloat(document.getElementById('gstRate').value);
        if(!amount || amount<=0){ showToast('Enter a valid amount'); return; }
        let base, gstAmt, total;
        if(mode === 'add'){
          base = amount; gstAmt = base*rate/100; total = base+gstAmt;
        } else {
          total = amount; base = total/(1+rate/100); gstAmt = total-base;
        }
        document.getElementById('gstBase').textContent = '₹'+base.toFixed(2);
        document.getElementById('gstAmt').textContent = '₹'+gstAmt.toFixed(2);
        document.getElementById('gstTotal').textContent = '₹'+total.toFixed(2);
        document.getElementById('gstOut').style.display = 'grid';
      };
    }
  },

  /* ---- 17. DISCOUNT CALCULATOR ---- */
  discount:{
    render:()=>`
      <div class="field-row">
        <div class="field"><label>Original Price (₹)</label><input type="number" id="discPrice" placeholder="1500"></div>
        <div class="field"><label>Discount (%)</label><input type="number" id="discPct" placeholder="20"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="calcDiscount()">🏷️ Calculate</button>
      <div class="tool-stats" id="discOut" style="display:none; grid-template-columns:repeat(3,1fr);">
        <div class="tool-stat"><b id="discSaved">-</b><span>You Save</span></div>
        <div class="tool-stat"><b id="discFinal">-</b><span>Final Price</span></div>
        <div class="tool-stat"><b id="discPctOut">-</b><span>Discount</span></div>
      </div>`,
    init:()=>{
      window.calcDiscount = ()=>{
        const price = parseFloat(document.getElementById('discPrice').value);
        const pct = parseFloat(document.getElementById('discPct').value);
        if(!price || price<=0 || isNaN(pct)){ showToast('Enter valid price and discount'); return; }
        const saved = price*pct/100;
        const final = price-saved;
        document.getElementById('discSaved').textContent = '₹'+saved.toFixed(2);
        document.getElementById('discFinal').textContent = '₹'+final.toFixed(2);
        document.getElementById('discPctOut').textContent = pct+'%';
        document.getElementById('discOut').style.display = 'grid';
      };
    }
  },

  /* ---- 18. BASE64 ENCODE / DECODE ---- */
  base64:{
    render:()=>`
      <div class="chip-row" id="b64Mode">
        <span class="chip active" data-m="encode">Encode</span>
        <span class="chip" data-m="decode">Decode</span>
      </div>
      <div class="field"><label>Input</label><textarea id="b64Input" rows="4" placeholder="Type or paste text here..."></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runBase64()">Convert</button>
      <div class="field" style="margin-top:14px;"><label>Output</label><textarea id="b64Output" rows="4" readonly></textarea></div>
      <button class="btn btn-outline" style="width:100%;" onclick="copyFieldValue('b64Output')">⧉ Copy Result</button>`,
    init:()=>{
      let mode = 'encode';
      document.querySelectorAll('#b64Mode .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#b64Mode .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active'); mode = chip.dataset.m;
        };
      });
      window.runBase64 = ()=>{
        const input = document.getElementById('b64Input').value;
        if(!input){ showToast('Enter some text first'); return; }
        try{
          const out = mode === 'encode'
            ? btoa(unescape(encodeURIComponent(input)))
            : decodeURIComponent(escape(atob(input)));
          document.getElementById('b64Output').value = out;
        } catch(err){
          showToast('⚠ Invalid Base64 input — cannot decode');
        }
      };
    }
  },

  /* ---- 19. LOREM IPSUM GENERATOR ---- */
  lorem:{
    render:()=>`
      <div class="field"><label>Number of Paragraphs</label><input type="number" id="loremCount" value="3" min="1" max="20"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genLorem()">📃 Generate Text</button>
      <div class="field" style="margin-top:14px;"><label>Result</label><textarea id="loremOutput" rows="8" readonly></textarea></div>
      <button class="btn btn-outline" style="width:100%;" onclick="copyFieldValue('loremOutput')">⧉ Copy Text</button>`,
    init:()=>{
      const WORDS = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ');
      function makeParagraph(){
        const len = 35 + Math.floor(Math.random()*25);
        let words = [];
        for(let i=0;i<len;i++) words.push(WORDS[Math.floor(Math.random()*WORDS.length)]);
        let text = words.join(' ');
        text = text.charAt(0).toUpperCase() + text.slice(1) + '.';
        return text;
      }
      window.genLorem = ()=>{
        const count = Math.min(20, Math.max(1, parseInt(document.getElementById('loremCount').value) || 3));
        const paras = [];
        for(let i=0;i<count;i++) paras.push(makeParagraph());
        document.getElementById('loremOutput').value = paras.join('\n\n');
      };
    }
  },

  /* ---- 20. BARCODE GENERATOR ---- */
  barcode:{
    render:()=>`
      <div class="field"><label>Text or Number</label><input id="barcodeInput" placeholder="123456789012"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runBarcode()">📇 Generate Barcode</button>
      <div id="barcodeOut" style="margin-top:16px; display:flex; flex-direction:column; align-items:center; gap:12px;">
        <svg id="barcodeSvg"></svg>
      </div>`,
    init:()=>{
      window.runBarcode = ()=>{
        const val = document.getElementById('barcodeInput').value.trim();
        if(!val){ showToast('Enter text or a number first'); return; }
        if(typeof JsBarcode === 'undefined'){ showToast('⚠ Barcode library did not load — check your internet connection'); return; }
        try{
          JsBarcode('#barcodeSvg', val, { format:'CODE128', width:2, height:80, displayValue:true, background:'#ffffff' });
          let dlBtn = document.getElementById('barcodeDlBtn');
          if(!dlBtn){
            dlBtn = document.createElement('button');
            dlBtn.id = 'barcodeDlBtn'; dlBtn.className = 'btn btn-primary'; dlBtn.textContent = '⬇ Download Barcode PNG';
            document.getElementById('barcodeOut').appendChild(dlBtn);
          }
          dlBtn.onclick = ()=>{
            const svg = document.getElementById('barcodeSvg');
            const svgData = new XMLSerializer().serializeToString(svg);
            const canvas = document.createElement('canvas');
            const img = new Image();
            const svgBlob = new Blob([svgData], {type:'image/svg+xml;charset=utf-8'});
            const url = URL.createObjectURL(svgBlob);
            img.onload = ()=>{
              canvas.width = img.width || 300; canvas.height = img.height || 100;
              const ctx = canvas.getContext('2d');
              ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height);
              ctx.drawImage(img, 0, 0);
              URL.revokeObjectURL(url);
              const a = document.createElement('a'); a.download = 'scankaro-barcode.png'; a.href = canvas.toDataURL('image/png'); a.click();
            };
            img.src = url;
          };
        } catch(err){
          showToast('⚠ Could not generate a barcode for this input');
        }
      };
    }
  },

  /* ---- 21. BATCH IMAGE COMPRESSOR (ZIP DOWNLOAD) ---- */
  batchcompress:{
    render:()=>`
      <p style="font-size:.85rem; color:var(--muted); margin-top:0;">Select as many images as you want, choose a quality level, and download every compressed image together in one ZIP file.</p>
      <label class="file-drop" for="batchFile">📁 Select Images (multiple allowed)</label>
      <input type="file" id="batchFile" accept="image/*" multiple class="hidden">
      <div class="range-row" style="margin-top:16px;"><label style="font-size:.82rem; font-weight:600; white-space:nowrap;">Quality</label><input type="range" id="batchQuality" min="10" max="95" value="70"><span id="batchQualityVal" style="font-size:.82rem; font-weight:700;">70%</span></div>
      <p id="batchStatus" style="font-size:.8rem; color:var(--muted); margin-top:10px;"></p>
      <div id="batchGrid" class="imgqr-grid"></div>
      <button class="btn btn-primary hidden" id="batchDownloadAll" style="width:100%; margin-top:16px;">⬇ Download All as ZIP</button>`,
    init:()=>{
      let lastFiles = [];
      const zipEntries = [];
      const grid = document.getElementById('batchGrid');
      const statusEl = document.getElementById('batchStatus');
      const downloadAllBtn = document.getElementById('batchDownloadAll');
      const qualitySlider = document.getElementById('batchQuality');

      function loadImage(file){
        return new Promise((resolve, reject)=>{
          const reader = new FileReader();
          reader.onload = (ev)=>{
            const img = new Image();
            img.onload = ()=> resolve(img);
            img.onerror = reject;
            img.src = ev.target.result;
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }

      async function processAll(){
        if(!lastFiles.length) return;
        grid.innerHTML = '';
        zipEntries.length = 0;
        downloadAllBtn.classList.add('hidden');
        statusEl.textContent = `Compressing ${lastFiles.length} image(s)...`;
        const q = qualitySlider.value/100;

        for(let i=0;i<lastFiles.length;i++){
          const card = document.createElement('div');
          card.className = 'imgqr-card';
          card.innerHTML = `<div class="imgqr-title">Image ${i+1}</div><div class="imgqr-qrbox"></div>`;
          grid.appendChild(card);
          try{
            const img = await loadImage(lastFiles[i]);
            const canvas = document.createElement('canvas');
            canvas.width = img.width; canvas.height = img.height;
            canvas.getContext('2d').drawImage(img, 0, 0);
            const dataUrl = canvas.toDataURL('image/jpeg', q);
            const box = card.querySelector('.imgqr-qrbox');
            box.innerHTML = `<img src="${dataUrl}" style="max-width:100%; border-radius:8px;">`;
            zipEntries.push({ name: `compressed-${i+1}.jpg`, base64: dataUrl.split(',')[1] });
          } catch(err){
            card.querySelector('.imgqr-qrbox').innerHTML = '<p style="font-size:.78rem; color:var(--danger);">⚠ Could not process this image.</p>';
          }
        }
        statusEl.textContent = `${zipEntries.length} of ${lastFiles.length} image(s) compressed successfully.`;
        if(zipEntries.length) downloadAllBtn.classList.remove('hidden');
      }

      document.getElementById('batchFile').addEventListener('change', (e)=>{
        lastFiles = Array.from(e.target.files);
        processAll();
      });
      qualitySlider.addEventListener('change', ()=>{
        document.getElementById('batchQualityVal').textContent = qualitySlider.value+'%';
        processAll();
      });
      qualitySlider.addEventListener('input', (e)=> document.getElementById('batchQualityVal').textContent = e.target.value+'%');

      downloadAllBtn.addEventListener('click', async ()=>{
        if(typeof JSZip === 'undefined'){ showToast('⚠ ZIP library did not load — check your internet connection'); return; }
        if(!zipEntries.length){ showToast('Compress some images first'); return; }
        showToast('Preparing ZIP file...');
        const zip = new JSZip();
        zipEntries.forEach(e=> zip.file(e.name, e.base64, {base64:true}));
        const blob = await zip.generateAsync({type:'blob'});
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'scankaro-compressed-images.zip'; a.click();
        showToast('ZIP downloaded ✓ All images are inside');
      });
    }
  },

  /* ---- 22. TEXT TO SPEECH ---- */
  tts:{
    render:()=>`
      <div class="field"><label>Text to read aloud</label><textarea id="ttsInput" rows="5" placeholder="Type something here..."></textarea></div>
      <div class="field"><label>Voice</label><select id="ttsVoice"></select></div>
      <div class="range-row"><label style="font-size:.82rem; font-weight:600; white-space:nowrap;">Speed</label><input type="range" id="ttsRate" min="0.5" max="2" step="0.1" value="1"><span id="ttsRateVal" style="font-size:.82rem; font-weight:700;">1x</span></div>
      <div class="field-row" style="margin-top:14px;">
        <button class="btn btn-primary" onclick="ttsPlay()">▶ Play</button>
        <button class="btn btn-outline" onclick="ttsStop()">⏹ Stop</button>
      </div>`,
    init:()=>{
      const voiceSel = document.getElementById('ttsVoice');
      function loadVoices(){
        const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
        voiceSel.innerHTML = voices.map((v,i)=> `<option value="${i}">${v.name} (${v.lang})</option>`).join('') || '<option>Default voice</option>';
      }
      if(window.speechSynthesis){
        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
      document.getElementById('ttsRate').addEventListener('input', (e)=> document.getElementById('ttsRateVal').textContent = e.target.value+'x');
      window.ttsPlay = ()=>{
        if(!window.speechSynthesis){ showToast('⚠ Text-to-speech is not supported in this browser'); return; }
        const text = document.getElementById('ttsInput').value.trim();
        if(!text){ showToast('Type something first'); return; }
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        const voices = window.speechSynthesis.getVoices();
        const idx = voiceSel.value;
        if(voices[idx]) utter.voice = voices[idx];
        utter.rate = parseFloat(document.getElementById('ttsRate').value);
        window.speechSynthesis.speak(utter);
      };
      window.ttsStop = ()=>{ if(window.speechSynthesis) window.speechSynthesis.cancel(); };
    }
  },

  /* ---- 23. URL SLUG GENERATOR ---- */
  slug:{
    render:()=>`
      <div class="field"><label>Title or Text</label><input id="slugInput" placeholder="My Awesome Blog Post!"></div>
      <div class="copy-row"><input id="slugOutput" readonly placeholder="your-slug-will-appear-here"><button onclick="copyFieldValue('slugOutput')">Copy</button></div>`,
    init:()=>{
      document.getElementById('slugInput').addEventListener('input', (e)=>{
        const slug = e.target.value.trim().toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '');
        document.getElementById('slugOutput').value = slug;
      });
    }
  },

  /* ---- 24. TIME ZONE CONVERTER ---- */
  timezone:{
    render:()=>`
      <div class="field"><label>Date & Time</label><input type="datetime-local" id="tzInput"></div>
      <div class="field-row">
        <div class="field"><label>From</label><select id="tzFrom"></select></div>
        <div class="field"><label>To</label><select id="tzTo"></select></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="convertTz()">🌐 Convert</button>
      <div class="copy-row" style="margin-top:14px;"><input id="tzOutput" readonly></div>
      <p style="font-size:.76rem; color:var(--muted); margin-top:10px;">Note: uses standard UTC offsets and does not adjust for daylight saving time.</p>`,
    init:()=>{
      const ZONES = [
        {label:'UTC', offset:0}, {label:'India (IST)', offset:5.5}, {label:'London (GMT)', offset:0},
        {label:'New York (EST)', offset:-5}, {label:'Los Angeles (PST)', offset:-8}, {label:'Berlin (CET)', offset:1},
        {label:'Dubai (GST)', offset:4}, {label:'Singapore (SGT)', offset:8}, {label:'Tokyo (JST)', offset:9},
        {label:'Sydney (AEST)', offset:10}
      ];
      const fromSel = document.getElementById('tzFrom'), toSel = document.getElementById('tzTo');
      fromSel.innerHTML = ZONES.map((z,i)=> `<option value="${z.offset}" ${i===1?'selected':''}>${z.label}</option>`).join('');
      toSel.innerHTML = ZONES.map((z,i)=> `<option value="${z.offset}" ${i===3?'selected':''}>${z.label}</option>`).join('');
      window.convertTz = ()=>{
        const val = document.getElementById('tzInput').value;
        if(!val){ showToast('Pick a date and time first'); return; }
        const fromOffset = parseFloat(fromSel.value), toOffset = parseFloat(toSel.value);
        const local = new Date(val);
        const utcMs = local.getTime() - fromOffset*3600000;
        const target = new Date(utcMs + toOffset*3600000);
        document.getElementById('tzOutput').value = target.toUTCString().replace(' GMT','') + ` (${toSel.options[toSel.selectedIndex].text})`;
      };
    }
  },

  /* ---- 25. INTEREST CALCULATOR ---- */
  interest:{
    render:()=>`
      <div class="chip-row" id="intMode">
        <span class="chip active" data-m="simple">Simple Interest</span>
        <span class="chip" data-m="compound">Compound Interest</span>
      </div>
      <div class="field"><label>Principal Amount (₹)</label><input type="number" id="intP" placeholder="100000"></div>
      <div class="field-row">
        <div class="field"><label>Rate (% per year)</label><input type="number" id="intR" placeholder="8"></div>
        <div class="field"><label>Time (years)</label><input type="number" id="intT" placeholder="5"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="calcInterest()">💰 Calculate</button>
      <div class="tool-stats" id="intOut" style="display:none; grid-template-columns:repeat(3,1fr);">
        <div class="tool-stat"><b id="intInterest">-</b><span>Interest Earned</span></div>
        <div class="tool-stat"><b id="intTotal">-</b><span>Total Amount</span></div>
        <div class="tool-stat"><b id="intPOut">-</b><span>Principal</span></div>
      </div>`,
    init:()=>{
      let mode = 'simple';
      document.querySelectorAll('#intMode .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#intMode .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active'); mode = chip.dataset.m;
        };
      });
      window.calcInterest = ()=>{
        const p = parseFloat(document.getElementById('intP').value);
        const r = parseFloat(document.getElementById('intR').value);
        const t = parseFloat(document.getElementById('intT').value);
        if(!p || !r || !t){ showToast('Fill in all fields with valid numbers'); return; }
        let interest, total;
        if(mode === 'simple'){
          interest = (p*r*t)/100; total = p+interest;
        } else {
          total = p*Math.pow(1+r/100, t); interest = total-p;
        }
        document.getElementById('intInterest').textContent = '₹'+interest.toFixed(2);
        document.getElementById('intTotal').textContent = '₹'+total.toFixed(2);
        document.getElementById('intPOut').textContent = '₹'+p.toFixed(2);
        document.getElementById('intOut').style.display = 'grid';
      };
    }
  },

  /* ---- 26. TEXT REVERSER ---- */
  reverse:{
    render:()=>`
      <div class="chip-row" id="revMode">
        <span class="chip active" data-m="letters">Reverse Letters</span>
        <span class="chip" data-m="words">Reverse Word Order</span>
      </div>
      <div class="field"><label>Input Text</label><textarea id="revInput" rows="4" placeholder="Type something..."></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runReverse()">🔁 Reverse</button>
      <div class="field" style="margin-top:14px;"><label>Result</label><textarea id="revOutput" rows="4" readonly></textarea></div>
      <button class="btn btn-outline" style="width:100%;" onclick="copyFieldValue('revOutput')">⧉ Copy Result</button>`,
    init:()=>{
      let mode = 'letters';
      document.querySelectorAll('#revMode .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#revMode .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active'); mode = chip.dataset.m;
        };
      });
      window.runReverse = ()=>{
        const input = document.getElementById('revInput').value;
        if(!input){ showToast('Type something first'); return; }
        const out = mode === 'letters' ? input.split('').reverse().join('') : input.split(/\s+/).reverse().join(' ');
        document.getElementById('revOutput').value = out;
      };
    }
  },

  /* ---- 27. TIP & BILL SPLITTER ---- */
  tip:{
    render:()=>`
      <div class="field"><label>Bill Amount (₹)</label><input type="number" id="tipBill" placeholder="1200"></div>
      <div class="field-row">
        <div class="field"><label>Tip (%)</label><input type="number" id="tipPct" placeholder="10"></div>
        <div class="field"><label>Number of People</label><input type="number" id="tipPeople" value="1" min="1"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="calcTip()">🍽️ Calculate</button>
      <div class="tool-stats" id="tipOut" style="display:none; grid-template-columns:repeat(3,1fr);">
        <div class="tool-stat"><b id="tipAmount">-</b><span>Tip Amount</span></div>
        <div class="tool-stat"><b id="tipTotal">-</b><span>Total Bill</span></div>
        <div class="tool-stat"><b id="tipPerPerson">-</b><span>Per Person</span></div>
      </div>`,
    init:()=>{
      window.calcTip = ()=>{
        const bill = parseFloat(document.getElementById('tipBill').value);
        const pct = parseFloat(document.getElementById('tipPct').value);
        const people = parseInt(document.getElementById('tipPeople').value) || 1;
        if(!bill || isNaN(pct)){ showToast('Enter a valid bill amount and tip %'); return; }
        const tipAmt = bill*pct/100;
        const total = bill+tipAmt;
        document.getElementById('tipAmount').textContent = '₹'+tipAmt.toFixed(2);
        document.getElementById('tipTotal').textContent = '₹'+total.toFixed(2);
        document.getElementById('tipPerPerson').textContent = '₹'+(total/people).toFixed(2);
        document.getElementById('tipOut').style.display = 'grid';
      };
    }
  },

  /* ---- 28. NUMBER TO WORDS ---- */
  numwords:{
    render:()=>`
      <div class="field"><label>Enter a Number</label><input type="number" id="numwordsInput" placeholder="12345"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runNumWords()">🔢 Convert to Words</button>
      <div class="field" style="margin-top:14px;"><label>Result</label><textarea id="numwordsOutput" rows="3" readonly></textarea></div>
      <button class="btn btn-outline" style="width:100%;" onclick="copyFieldValue('numwordsOutput')">⧉ Copy Result</button>`,
    init:()=>{
      const ones = ['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
      const tens = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
      function threeDigits(n){
        let s = '';
        if(n >= 100){ s += ones[Math.floor(n/100)] + ' hundred '; n %= 100; }
        if(n >= 20){ s += tens[Math.floor(n/10)] + ' '; n %= 10; }
        if(n > 0) s += ones[n] + ' ';
        return s.trim();
      }
      function numberToWords(num){
        if(num === 0) return 'zero';
        let negative = num < 0; num = Math.abs(num);
        const parts = [];
        const units = [['', 1], ['thousand', 1000], ['million', 1000000], ['billion', 1000000000]];
        let intPart = Math.floor(num);
        const chunks = [];
        if(intPart === 0) chunks.push([0,0]);
        let unitIdx = 0;
        while(intPart > 0){
          const chunk = intPart % 1000;
          if(chunk) chunks.push([chunk, unitIdx]);
          intPart = Math.floor(intPart/1000);
          unitIdx++;
        }
        chunks.reverse();
        const words = chunks.map(([val, idx])=> threeDigits(val) + (units[idx][0] ? ' '+units[idx][0] : '')).join(' ');
        return (negative ? 'negative ' : '') + words.trim();
      }
      window.runNumWords = ()=>{
        const val = document.getElementById('numwordsInput').value;
        if(val === ''){ showToast('Enter a number first'); return; }
        const num = parseFloat(val);
        if(isNaN(num)){ showToast('Please enter a valid number'); return; }
        document.getElementById('numwordsOutput').value = numberToWords(Math.round(num));
      };
    }
  },

  /* ---- 29. COUNTDOWN TIMER ---- */
  countdown:{
    render:()=>`
      <div class="field"><label>Target Date & Time</label><input type="datetime-local" id="cdInput"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="startCountdown()">⏳ Start Countdown</button>
      <div class="tool-stats" id="cdOut" style="display:none;">
        <div class="tool-stat"><b id="cdDays">0</b><span>Days</span></div>
        <div class="tool-stat"><b id="cdHours">0</b><span>Hours</span></div>
        <div class="tool-stat"><b id="cdMins">0</b><span>Minutes</span></div>
        <div class="tool-stat"><b id="cdSecs">0</b><span>Seconds</span></div>
      </div>
      <p id="cdMessage" style="text-align:center; font-weight:700; margin-top:14px;"></p>`,
    init:()=>{
      let cdInterval = null;
      window.startCountdown = ()=>{
        const val = document.getElementById('cdInput').value;
        if(!val){ showToast('Pick a target date and time'); return; }
        const target = new Date(val).getTime();
        if(cdInterval) clearInterval(cdInterval);
        document.getElementById('cdOut').style.display = 'grid';
        document.getElementById('cdMessage').textContent = '';
        function tick(){
          const diff = target - Date.now();
          if(diff <= 0){
            clearInterval(cdInterval);
            document.getElementById('cdDays').textContent = '0';
            document.getElementById('cdHours').textContent = '0';
            document.getElementById('cdMins').textContent = '0';
            document.getElementById('cdSecs').textContent = '0';
            document.getElementById('cdMessage').textContent = '🎉 Time reached!';
            return;
          }
          document.getElementById('cdDays').textContent = Math.floor(diff/86400000);
          document.getElementById('cdHours').textContent = Math.floor((diff/3600000)%24);
          document.getElementById('cdMins').textContent = Math.floor((diff/60000)%60);
          document.getElementById('cdSecs').textContent = Math.floor((diff/1000)%60);
        }
        tick();
        cdInterval = setInterval(tick, 1000);
      };
    }
  },

  /* ---- 30. TEXT COMPARE (DIFF) ---- */
  textdiff:{
    render:()=>`
      <div class="field"><label>Text A</label><textarea id="diffA" rows="4" placeholder="Paste the original text..."></textarea></div>
      <div class="field"><label>Text B</label><textarea id="diffB" rows="4" placeholder="Paste the changed text..."></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runDiff()">📝 Compare</button>
      <div id="diffOut" style="margin-top:16px; line-height:1.9; font-size:.9rem;"></div>
      <p style="font-size:.76rem; color:var(--muted); margin-top:10px;"><span style="background:#FCA5A5; padding:1px 4px; border-radius:3px;">red strikethrough</span> = removed from A, <span style="background:#86EFAC; padding:1px 4px; border-radius:3px;">green</span> = added in B.</p>`,
    init:()=>{
      function diffWords(a, b){
        const dp = Array.from({length:a.length+1}, ()=> new Array(b.length+1).fill(0));
        for(let i=1;i<=a.length;i++){
          for(let j=1;j<=b.length;j++){
            dp[i][j] = a[i-1]===b[j-1] ? dp[i-1][j-1]+1 : Math.max(dp[i-1][j], dp[i][j-1]);
          }
        }
        const result = [];
        let i=a.length, j=b.length;
        while(i>0 && j>0){
          if(a[i-1]===b[j-1]){ result.unshift({type:'same', word:a[i-1]}); i--; j--; }
          else if(dp[i-1][j] >= dp[i][j-1]){ result.unshift({type:'removed', word:a[i-1]}); i--; }
          else { result.unshift({type:'added', word:b[j-1]}); j--; }
        }
        while(i>0){ result.unshift({type:'removed', word:a[i-1]}); i--; }
        while(j>0){ result.unshift({type:'added', word:b[j-1]}); j--; }
        return result;
      }
      window.runDiff = ()=>{
        const a = document.getElementById('diffA').value.trim().split(/\s+/).filter(Boolean);
        const b = document.getElementById('diffB').value.trim().split(/\s+/).filter(Boolean);
        if(!a.length && !b.length){ showToast('Enter some text in both boxes'); return; }
        const diff = diffWords(a, b);
        document.getElementById('diffOut').innerHTML = diff.map(d=>{
          if(d.type==='same') return `<span>${d.word}</span>`;
          if(d.type==='removed') return `<span style="background:#FCA5A5; text-decoration:line-through; padding:1px 4px; border-radius:3px;">${d.word}</span>`;
          return `<span style="background:#86EFAC; padding:1px 4px; border-radius:3px;">${d.word}</span>`;
        }).join(' ');
      };
    }
  },

  /* ---- 31. WI-FI QR GENERATOR ---- */
  wifiqr:{
    render:()=>`
      <div class="field"><label>Network Name (SSID)</label><input id="wifiSsid" placeholder="MyHomeWiFi"></div>
      <div class="field"><label>Password</label><input id="wifiPass" placeholder="••••••••"></div>
      <div class="field"><label>Security Type</label><select id="wifiEnc"><option value="WPA">WPA/WPA2</option><option value="WEP">WEP</option><option value="nopass">No Password</option></select></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genWifiQr()">📶 Generate QR</button>
      <div id="wifiQrOut" style="margin-top:16px; display:flex; flex-direction:column; align-items:center; gap:12px;"></div>`,
    init:()=>{
      window.genWifiQr = ()=>{
        const ssid = document.getElementById('wifiSsid').value.trim();
        if(!ssid){ showToast('Enter the network name first'); return; }
        const pass = document.getElementById('wifiPass').value;
        const enc = document.getElementById('wifiEnc').value;
        const payload = `WIFI:T:${enc};S:${ssid};P:${enc==='nopass'?'':pass};;`;
        if(typeof QRCode === 'undefined'){ showToast('⚠ QR library did not load — check your internet connection'); return; }
        const out = document.getElementById('wifiQrOut');
        out.innerHTML = '';
        const box = document.createElement('div');
        box.style.background = '#fff'; box.style.padding = '14px'; box.style.borderRadius = '14px';
        out.appendChild(box);
        new QRCode(box, { text: payload, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.H });
        const dl = document.createElement('button');
        dl.className = 'btn btn-primary'; dl.textContent = '⬇ Download QR PNG';
        dl.onclick = ()=>{
          const canvas = box.querySelector('canvas');
          if(!canvas){ showToast('QR is still rendering, try again'); return; }
          const a = document.createElement('a'); a.download = 'wifi-qr.png'; a.href = canvas.toDataURL('image/png'); a.click();
        };
        out.appendChild(dl);
      };
    }
  },

  /* ---- 32. CONTACT QR GENERATOR ---- */
  contactqr:{
    render:()=>`
      <div class="field"><label>Full Name</label><input id="cqName" placeholder="Roshan Kumar Yadav"></div>
      <div class="field"><label>Phone</label><input id="cqPhone" placeholder="+919876543210"></div>
      <div class="field"><label>Email (optional)</label><input id="cqEmail" placeholder="you@example.com"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genContactQr()">👤 Generate QR</button>
      <div id="cqOut" style="margin-top:16px; display:flex; flex-direction:column; align-items:center; gap:12px;"></div>`,
    init:()=>{
      window.genContactQr = ()=>{
        const name = document.getElementById('cqName').value.trim();
        const phone = document.getElementById('cqPhone').value.trim();
        if(!name || !phone){ showToast('Enter at least a name and phone number'); return; }
        const email = document.getElementById('cqEmail').value.trim();
        const vcard = `BEGIN:VCARD\nVERSION:3.0\nN:${name}\nFN:${name}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`;
        if(typeof QRCode === 'undefined'){ showToast('⚠ QR library did not load — check your internet connection'); return; }
        const out = document.getElementById('cqOut');
        out.innerHTML = '';
        const box = document.createElement('div');
        box.style.background = '#fff'; box.style.padding = '14px'; box.style.borderRadius = '14px';
        out.appendChild(box);
        new QRCode(box, { text: vcard, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.H });
        const dl = document.createElement('button');
        dl.className = 'btn btn-primary'; dl.textContent = '⬇ Download QR PNG';
        dl.onclick = ()=>{
          const canvas = box.querySelector('canvas');
          if(!canvas){ showToast('QR is still rendering, try again'); return; }
          const a = document.createElement('a'); a.download = 'contact-qr.png'; a.href = canvas.toDataURL('image/png'); a.click();
        };
        out.appendChild(dl);
      };
    }
  },

  /* ---- 33. WHATSAPP MESSAGE GENERATOR ---- */
  whatsappgen:{
    render:()=>`
      <div class="field"><label>WhatsApp Number (with country code)</label><input id="waNumber" placeholder="919876543210"></div>
      <div class="field"><label>Pre-filled Message</label><textarea id="waMsg" rows="3" placeholder="Hi! I'd like to know more..."></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genWhatsappLink()">💬 Generate Link</button>
      <div class="copy-row" style="margin-top:14px;"><input id="waOut" readonly placeholder="Your link will appear here"><button onclick="copyFieldValue('waOut')">Copy</button></div>`,
    init:()=>{
      window.genWhatsappLink = ()=>{
        const num = document.getElementById('waNumber').value.replace(/[^0-9]/g,'');
        if(!num){ showToast('Enter a valid number first'); return; }
        const msg = document.getElementById('waMsg').value.trim();
        document.getElementById('waOut').value = `https://wa.me/${num}${msg ? '?text='+encodeURIComponent(msg) : ''}`;
      };
    }
  },

  /* ---- 34. EMAIL SIGNATURE GENERATOR ---- */
  emailsig:{
    render:()=>`
      <div class="field"><label>Full Name</label><input id="sigName" placeholder="Roshan Kumar Yadav"></div>
      <div class="field-row">
        <div class="field"><label>Job Title</label><input id="sigTitle" placeholder="Frontend Developer"></div>
        <div class="field"><label>Company</label><input id="sigCompany" placeholder="ScanKaro"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Phone</label><input id="sigPhone" placeholder="+91 8505815996"></div>
        <div class="field"><label>Email</label><input id="sigEmail" placeholder="you@example.com"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="genSignature()">✉️ Generate Signature</button>
      <div id="sigPreview" class="doc-preview" style="display:none; text-align:left; padding:18px;"></div>
      <button class="btn btn-outline hidden" id="sigCopyBtn" style="width:100%; margin-top:10px;" onclick="copySignatureHtml()">⧉ Copy HTML</button>`,
    init:()=>{
      let lastHtml = '';
      window.genSignature = ()=>{
        const name = document.getElementById('sigName').value.trim();
        if(!name){ showToast('Enter your name first'); return; }
        const title = document.getElementById('sigTitle').value.trim();
        const company = document.getElementById('sigCompany').value.trim();
        const phone = document.getElementById('sigPhone').value.trim();
        const email = document.getElementById('sigEmail').value.trim();
        lastHtml = `<div style="font-family:Arial,sans-serif;"><b style="font-size:15px;">${name}</b><br>${title ? title+(company?' at '+company:'')+'<br>' : ''}${phone ? '📞 '+phone+'<br>' : ''}${email ? '✉️ '+email : ''}</div>`;
        const prev = document.getElementById('sigPreview');
        prev.innerHTML = lastHtml;
        prev.style.display = 'block';
        document.getElementById('sigCopyBtn').classList.remove('hidden');
      };
      window.copySignatureHtml = ()=>{
        if(!lastHtml){ showToast('Generate a signature first'); return; }
        navigator.clipboard.writeText(lastHtml).then(()=> showToast('Signature HTML copied ✓'));
      };
    }
  },

  /* ---- 35. DIGITAL VISITING CARD GENERATOR ---- */
  viscard:{
    render:()=>`
      <label class="file-drop" for="vcPhotoInput">📁 Add a Photo (optional)</label>
      <input type="file" id="vcPhotoInput" accept="image/*" class="hidden">
      <div class="field" style="margin-top:14px;"><label>Full Name</label><input id="vcName" placeholder="Roshan Kumar Yadav"></div>
      <div class="field-row">
        <div class="field"><label>Title</label><input id="vcTitle" placeholder="Frontend Developer"></div>
        <div class="field"><label>Company</label><input id="vcCompany" placeholder="ScanKaro"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Phone</label><input id="vcPhone" placeholder="+91 8505815996"></div>
        <div class="field"><label>Email</label><input id="vcEmail" placeholder="you@example.com"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="genVisCard()">🪪 Generate Card</button>
      <div id="vcPreview" class="doc-preview viscard-card" style="display:none;">
        <div class="viscard-blob"></div>
        <div class="viscard-top">
          <div class="viscard-avatar" id="vcAvatarBox"></div>
          <div>
            <p class="viscard-name" id="vcNameOut"></p>
            <p class="viscard-title" id="vcTitleOut"></p>
          </div>
        </div>
        <div class="viscard-contacts">
          <span id="vcPhoneOut"></span>
          <span id="vcEmailOut"></span>
        </div>
        <div class="viscard-qr" id="vcQrBox"></div>
      </div>
      <button class="btn btn-outline hidden" id="vcPrintBtn" style="width:100%; margin-top:14px;" onclick="printDoc()">🖨️ Print / Save as PDF</button>`,
    init:()=>{
      let vcPhotoData = null;
      document.getElementById('vcPhotoInput').addEventListener('change', (e)=>{
        const file = e.target.files[0]; if(!file) return;
        const reader = new FileReader();
        reader.onload = (ev)=>{
          vcPhotoData = ev.target.result;
          const box = document.getElementById('vcAvatarBox');
          box.style.backgroundImage = `url(${vcPhotoData})`;
          box.textContent = '';
          showToast('Photo added ✓');
        };
        reader.readAsDataURL(file);
      });
      window.genVisCard = ()=>{
        const name = document.getElementById('vcName').value.trim();
        if(!name){ showToast('Enter your name first'); return; }
        const title = document.getElementById('vcTitle').value.trim();
        const company = document.getElementById('vcCompany').value.trim();
        const phone = document.getElementById('vcPhone').value.trim();
        const email = document.getElementById('vcEmail').value.trim();

        document.getElementById('vcNameOut').textContent = name;
        document.getElementById('vcTitleOut').textContent = title + (company ? ' · ' + company : '');
        document.getElementById('vcPhoneOut').textContent = phone ? '📞 ' + phone : '';
        document.getElementById('vcEmailOut').textContent = email ? '✉️ ' + email : '';

        const avatarBox = document.getElementById('vcAvatarBox');
        if(!vcPhotoData){
          avatarBox.style.backgroundImage = 'none';
          avatarBox.textContent = name.charAt(0).toUpperCase();
        }

        const qrBox = document.getElementById('vcQrBox');
        qrBox.innerHTML = '';
        if(typeof QRCode !== 'undefined'){
          const vcard = `BEGIN:VCARD\nVERSION:3.0\nN:${name}\nFN:${name}\nORG:${company}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`;
          new QRCode(qrBox, { text: vcard, width: 56, height: 56, correctLevel: QRCode.CorrectLevel.M });
        }

        document.getElementById('vcPreview').style.display = 'flex';
        document.getElementById('vcPrintBtn').classList.remove('hidden');
      };
    }
  },

  /* ---- 36. FAVICON GENERATOR ---- */
  favicon:{
    render:()=>`
      <label class="file-drop" for="favFile">📁 Select an Image</label>
      <input type="file" id="favFile" accept="image/*" class="hidden">
      <div id="favOut" class="api-result" style="text-align:center;"></div>`,
    init:()=>{
      document.getElementById('favFile').addEventListener('change', (e)=>{
        const file = e.target.files[0]; if(!file) return;
        const reader = new FileReader();
        reader.onload = (ev)=>{
          const img = new Image();
          img.onload = ()=>{
            const sizes = [16, 32, 48];
            const out = document.getElementById('favOut');
            out.innerHTML = '<p style="margin-bottom:10px; font-size:.85rem; color:var(--muted);">Preview & download each size:</p>';
            const row = document.createElement('div');
            row.style.display = 'flex'; row.style.gap = '14px'; row.style.justifyContent = 'center'; row.style.alignItems = 'flex-end';
            sizes.forEach(size=>{
              const canvas = document.createElement('canvas');
              canvas.width = size; canvas.height = size;
              canvas.getContext('2d').drawImage(img, 0, 0, size, size);
              const wrap = document.createElement('div');
              wrap.style.textAlign = 'center';
              const imgEl = document.createElement('img');
              imgEl.src = canvas.toDataURL('image/png');
              imgEl.style.width = size+'px'; imgEl.style.height = size+'px'; imgEl.style.border = '1px solid var(--border)'; imgEl.style.borderRadius='4px';
              const label = document.createElement('div');
              label.textContent = size+'×'+size; label.style.fontSize = '.72rem'; label.style.color = 'var(--muted)'; label.style.margin = '6px 0';
              const btn = document.createElement('button');
              btn.className = 'btn btn-outline'; btn.textContent = '⬇'; btn.style.padding = '4px 10px'; btn.style.fontSize = '.75rem';
              btn.onclick = ()=>{ const a = document.createElement('a'); a.download = `favicon-${size}.png`; a.href = canvas.toDataURL('image/png'); a.click(); };
              wrap.appendChild(imgEl); wrap.appendChild(label); wrap.appendChild(btn);
              row.appendChild(wrap);
            });
            out.appendChild(row);
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    }
  },

  /* ---- 37. WEBSITE QR GENERATOR ---- */
  websiteqr:{
    render:()=>`
      <div class="field"><label>Website URL</label><input id="siteUrl" placeholder="https://example.com"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genWebsiteQr()">🌐 Generate QR</button>
      <div id="siteQrOut" style="margin-top:16px; display:flex; flex-direction:column; align-items:center; gap:12px;"></div>`,
    init:()=>{
      window.genWebsiteQr = ()=>{
        let url = document.getElementById('siteUrl').value.trim();
        if(!url){ showToast('Enter a website URL first'); return; }
        if(!/^https?:\/\//i.test(url)) url = 'https://' + url;
        if(typeof QRCode === 'undefined'){ showToast('⚠ QR library did not load — check your internet connection'); return; }
        const out = document.getElementById('siteQrOut');
        out.innerHTML = '';
        const box = document.createElement('div');
        box.style.background = '#fff'; box.style.padding = '14px'; box.style.borderRadius = '14px';
        out.appendChild(box);
        new QRCode(box, { text: url, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.H });
        const dl = document.createElement('button');
        dl.className = 'btn btn-primary'; dl.textContent = '⬇ Download QR PNG';
        dl.onclick = ()=>{
          const canvas = box.querySelector('canvas');
          if(!canvas){ showToast('QR is still rendering, try again'); return; }
          const a = document.createElement('a'); a.download = 'website-qr.png'; a.href = canvas.toDataURL('image/png'); a.click();
        };
        out.appendChild(dl);
      };
    }
  },

  /* ---- 38. LINK-IN-BIO PAGE GENERATOR ---- */
  linkbio:{
    render:()=>`
      <div class="field"><label>Your Name / Bio Title</label><input id="bioTitle" placeholder="Roshan Kumar Yadav"></div>
      <div id="bioLinksList"></div>
      <button class="btn btn-outline" style="width:100%; margin-bottom:14px;" onclick="addBioLink()">+ Add a Link</button>
      <button class="btn btn-primary" style="width:100%;" onclick="genBioPage()">🔗 Build Preview</button>
      <div id="bioPreview" class="doc-preview" style="display:none; text-align:center;"></div>`,
    init:()=>{
      let linkCount = 0;
      window.addBioLink = ()=>{
        linkCount++;
        const row = document.createElement('div');
        row.className = 'field-row';
        row.innerHTML = `<div class="field"><input placeholder="Link title" class="bio-title-input"></div><div class="field"><input placeholder="https://..." class="bio-url-input"></div>`;
        document.getElementById('bioLinksList').appendChild(row);
      };
      window.addBioLink();
      window.addBioLink();
      window.genBioPage = ()=>{
        const title = document.getElementById('bioTitle').value.trim() || 'My Links';
        const titles = [...document.querySelectorAll('.bio-title-input')].map(i=>i.value.trim());
        const urls = [...document.querySelectorAll('.bio-url-input')].map(i=>i.value.trim());
        const links = titles.map((t,i)=> t && urls[i] ? {t, u:urls[i]} : null).filter(Boolean);
        if(!links.length){ showToast('Add at least one link with a title and URL'); return; }
        const prev = document.getElementById('bioPreview');
        prev.innerHTML = `<h2 style="margin:0 0 18px;">${title}</h2>` + links.map(l=> `<a href="${l.u}" target="_blank" style="display:block; background:var(--bg-soft); padding:12px; border-radius:10px; margin-bottom:10px; font-weight:600; color:var(--ink);">${l.t}</a>`).join('');
        prev.style.display = 'block';
      };
    }
  },

  /* ---- 39. CLIPBOARD MANAGER ---- */
  clipboard:{
    render:()=>`
      <div class="field"><label>New Snippet</label><textarea id="clipInput" rows="2" placeholder="Paste or type text to save..."></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="addClip()">📋 Save Snippet</button>
      <div id="clipList" style="margin-top:16px;"></div>`,
    init:()=>{
      const clips = [];
      function renderClips(){
        const list = document.getElementById('clipList');
        list.innerHTML = clips.length ? '' : '<p style="color:var(--muted); font-size:.85rem; text-align:center;">No snippets saved yet.</p>';
        clips.forEach((c,i)=>{
          const row = document.createElement('div');
          row.style.cssText = 'display:flex; gap:8px; align-items:center; background:var(--bg-soft); border-radius:10px; padding:10px 12px; margin-bottom:8px;';
          row.innerHTML = `<span style="flex:1; font-size:.85rem; word-break:break-word;">${c}</span>`;
          const copyBtn = document.createElement('button'); copyBtn.className='btn btn-outline'; copyBtn.style.padding='6px 10px'; copyBtn.style.fontSize='.75rem'; copyBtn.textContent='Copy';
          copyBtn.onclick = ()=>{ navigator.clipboard.writeText(c); showToast('Copied ✓'); };
          const delBtn = document.createElement('button'); delBtn.className='btn btn-outline'; delBtn.style.padding='6px 10px'; delBtn.style.fontSize='.75rem'; delBtn.textContent='✕';
          delBtn.onclick = ()=>{ clips.splice(i,1); renderClips(); };
          row.appendChild(copyBtn); row.appendChild(delBtn);
          list.appendChild(row);
        });
      }
      window.addClip = ()=>{
        const val = document.getElementById('clipInput').value.trim();
        if(!val){ showToast('Type something first'); return; }
        clips.unshift(val);
        document.getElementById('clipInput').value = '';
        renderClips();
      };
      renderClips();
    }
  },

  /* ---- 40. INVOICE GENERATOR ---- */
  invoice:{
    render:()=>`
      <div class="field-row">
        <div class="field"><label>Your Business Name</label><input id="invBiz" placeholder="ScanKaro Pvt Ltd"></div>
        <div class="field"><label>Client Name</label><input id="invClient" placeholder="Client Name"></div>
      </div>
      <div id="invItemsList"></div>
      <button class="btn btn-outline" style="width:100%; margin-bottom:14px;" onclick="addInvoiceItem()">+ Add Item</button>
      <button class="btn btn-primary" style="width:100%;" onclick="genInvoice()">🧾 Build Invoice</button>
      <div id="invPreview" class="doc-preview" style="display:none;"></div>
      <button class="btn btn-outline hidden" id="invPrintBtn" style="width:100%; margin-top:10px;" onclick="printDoc()">🖨️ Print / Save as PDF</button>`,
    init:()=>{
      window.addInvoiceItem = ()=>{
        const row = document.createElement('div');
        row.className = 'field-row inv-item-row';
        row.innerHTML = `<div class="field"><input placeholder="Item description" class="inv-desc"></div><div class="field"><input type="number" placeholder="Qty × Price" class="inv-qty" style="width:70px; display:inline-block;"> <input type="number" placeholder="Price" class="inv-price" style="width:90px; display:inline-block;"></div>`;
        document.getElementById('invItemsList').appendChild(row);
      };
      window.addInvoiceItem();
      window.addInvoiceItem();
      window.genInvoice = ()=>{
        const biz = document.getElementById('invBiz').value.trim() || 'Your Business';
        const client = document.getElementById('invClient').value.trim() || 'Client';
        const descs = [...document.querySelectorAll('.inv-desc')].map(i=>i.value.trim());
        const qtys = [...document.querySelectorAll('.inv-qty')].map(i=>parseFloat(i.value)||0);
        const prices = [...document.querySelectorAll('.inv-price')].map(i=>parseFloat(i.value)||0);
        let total = 0;
        const rows = descs.map((d,i)=>{
          if(!d) return '';
          const line = qtys[i]*prices[i]; total += line;
          return `<tr><td style="padding:8px; border-bottom:1px solid var(--border);">${d}</td><td style="padding:8px; border-bottom:1px solid var(--border); text-align:center;">${qtys[i]}</td><td style="padding:8px; border-bottom:1px solid var(--border); text-align:right;">₹${prices[i].toFixed(2)}</td><td style="padding:8px; border-bottom:1px solid var(--border); text-align:right;">₹${line.toFixed(2)}</td></tr>`;
        }).join('');
        if(!rows.trim()){ showToast('Add at least one item with a description'); return; }
        const prev = document.getElementById('invPreview');
        prev.innerHTML = `<h2 style="margin:0;">INVOICE</h2><p style="color:var(--muted); margin:4px 0 18px;">${biz} → ${client}</p>
          <table style="width:100%; border-collapse:collapse; font-size:.88rem;"><thead><tr><th style="text-align:left; padding:8px; border-bottom:2px solid var(--ink);">Item</th><th style="padding:8px; border-bottom:2px solid var(--ink);">Qty</th><th style="text-align:right; padding:8px; border-bottom:2px solid var(--ink);">Price</th><th style="text-align:right; padding:8px; border-bottom:2px solid var(--ink);">Total</th></tr></thead><tbody>${rows}</tbody></table>
          <p style="text-align:right; font-weight:800; font-size:1.2rem; margin-top:16px;">Grand Total: ₹${total.toFixed(2)}</p>`;
        prev.style.display = 'block';
        document.getElementById('invPrintBtn').classList.remove('hidden');
      };
    }
  },

  /* ---- 41. QUOTATION GENERATOR ---- */
  quotation:{
    render:()=>`
      <div class="field-row">
        <div class="field"><label>Your Business Name</label><input id="quoBiz" placeholder="ScanKaro Pvt Ltd"></div>
        <div class="field"><label>Client Name</label><input id="quoClient" placeholder="Client Name"></div>
      </div>
      <div class="field"><label>Valid Until</label><input type="date" id="quoValid"></div>
      <div id="quoItemsList"></div>
      <button class="btn btn-outline" style="width:100%; margin-bottom:14px;" onclick="addQuoteItem()">+ Add Item</button>
      <button class="btn btn-primary" style="width:100%;" onclick="genQuotation()">🧮 Build Quotation</button>
      <div id="quoPreview" class="doc-preview" style="display:none;"></div>
      <button class="btn btn-outline hidden" id="quoPrintBtn" style="width:100%; margin-top:10px;" onclick="printDoc()">🖨️ Print / Save as PDF</button>`,
    init:()=>{
      window.addQuoteItem = ()=>{
        const row = document.createElement('div');
        row.className = 'field-row quo-item-row';
        row.innerHTML = `<div class="field"><input placeholder="Item / Service" class="quo-desc"></div><div class="field"><input type="number" placeholder="Estimated Price" class="quo-price"></div>`;
        document.getElementById('quoItemsList').appendChild(row);
      };
      window.addQuoteItem();
      window.addQuoteItem();
      window.genQuotation = ()=>{
        const biz = document.getElementById('quoBiz').value.trim() || 'Your Business';
        const client = document.getElementById('quoClient').value.trim() || 'Client';
        const valid = document.getElementById('quoValid').value || '—';
        const descs = [...document.querySelectorAll('.quo-desc')].map(i=>i.value.trim());
        const prices = [...document.querySelectorAll('.quo-price')].map(i=>parseFloat(i.value)||0);
        let total = 0;
        const rows = descs.map((d,i)=>{
          if(!d) return '';
          total += prices[i];
          return `<tr><td style="padding:8px; border-bottom:1px solid var(--border);">${d}</td><td style="padding:8px; border-bottom:1px solid var(--border); text-align:right;">₹${prices[i].toFixed(2)}</td></tr>`;
        }).join('');
        if(!rows.trim()){ showToast('Add at least one item'); return; }
        const prev = document.getElementById('quoPreview');
        prev.innerHTML = `<h2 style="margin:0;">QUOTATION</h2><p style="color:var(--muted); margin:4px 0 4px;">${biz} → ${client}</p><p style="color:var(--muted); font-size:.8rem; margin:0 0 18px;">Valid until: ${valid}</p>
          <table style="width:100%; border-collapse:collapse; font-size:.88rem;"><tbody>${rows}</tbody></table>
          <p style="text-align:right; font-weight:800; font-size:1.2rem; margin-top:16px;">Estimated Total: ₹${total.toFixed(2)}</p>`;
        prev.style.display = 'block';
        document.getElementById('quoPrintBtn').classList.remove('hidden');
      };
    }
  },

  /* ---- 42. ID CARD GENERATOR ---- */
  idcard:{
    render:()=>`
      <label class="file-drop" for="idcPhoto">📁 Upload Photo</label>
      <input type="file" id="idcPhoto" accept="image/*" class="hidden">
      <div class="field" style="margin-top:14px;"><label>Full Name</label><input id="idcName" placeholder="Roshan Kumar Yadav"></div>
      <div class="field-row">
        <div class="field"><label>Designation</label><input id="idcRole" placeholder="Frontend Developer"></div>
        <div class="field"><label>ID Number</label><input id="idcNum" placeholder="EMP-001"></div>
      </div>
      <div class="field"><label>Organization</label><input id="idcOrg" placeholder="ScanKaro"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genIdCard()">🎫 Generate Card</button>
      <div id="idcPreview" class="doc-preview idcard-style" style="display:none;"></div>
      <button class="btn btn-outline hidden" id="idcPrintBtn" style="width:100%; margin-top:10px;" onclick="printDoc()">🖨️ Print / Save as PDF</button>`,
    init:()=>{
      let photoData = '';
      document.getElementById('idcPhoto').addEventListener('change', (e)=>{
        const file = e.target.files[0]; if(!file) return;
        const reader = new FileReader();
        reader.onload = (ev)=>{ photoData = ev.target.result; showToast('Photo added ✓'); };
        reader.readAsDataURL(file);
      });
      window.genIdCard = ()=>{
        const name = document.getElementById('idcName').value.trim();
        if(!name){ showToast('Enter a name first'); return; }
        const role = document.getElementById('idcRole').value.trim();
        const num = document.getElementById('idcNum').value.trim();
        const org = document.getElementById('idcOrg').value.trim();
        const prev = document.getElementById('idcPreview');
        prev.innerHTML = `${photoData ? `<img src="${photoData}" style="width:80px; height:80px; border-radius:50%; object-fit:cover; margin:0 auto 12px; display:block;">` : ''}
          <h3 style="margin:0; text-align:center;">${name}</h3>
          <p style="text-align:center; color:var(--muted); margin:4px 0 14px;">${role}</p>
          <p style="text-align:center; font-size:.82rem; margin:2px 0;">${org}</p>
          <p style="text-align:center; font-size:.82rem; margin:2px 0; font-weight:700;">${num}</p>`;
        prev.style.display = 'block';
        document.getElementById('idcPrintBtn').classList.remove('hidden');
      };
    }
  },

  /* ---- 43. CERTIFICATE GENERATOR ---- */
  certificate:{
    render:()=>`
      <div class="field"><label>Recipient Name</label><input id="certName" placeholder="Roshan Kumar Yadav"></div>
      <div class="field"><label>For Completing / Achieving</label><input id="certReason" placeholder="Web Development Bootcamp"></div>
      <div class="field-row">
        <div class="field"><label>Issued By</label><input id="certIssuer" placeholder="ScanKaro Academy"></div>
        <div class="field"><label>Date</label><input type="date" id="certDate"></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="genCertificate()">📜 Generate Certificate</button>
      <div id="certPreview" class="doc-preview cert-style" style="display:none;"></div>
      <button class="btn btn-outline hidden" id="certPrintBtn" style="width:100%; margin-top:10px;" onclick="printDoc()">🖨️ Print / Save as PDF</button>`,
    init:()=>{
      window.genCertificate = ()=>{
        const name = document.getElementById('certName').value.trim();
        if(!name){ showToast('Enter the recipient name first'); return; }
        const reason = document.getElementById('certReason').value.trim() || 'their achievement';
        const issuer = document.getElementById('certIssuer').value.trim() || 'ScanKaro';
        const date = document.getElementById('certDate').value || new Date().toLocaleDateString();
        const prev = document.getElementById('certPreview');
        prev.innerHTML = `<p style="text-align:center; letter-spacing:.1em; color:var(--muted); font-size:.8rem;">CERTIFICATE OF ACHIEVEMENT</p>
          <h2 style="text-align:center; margin:14px 0;">${name}</h2>
          <p style="text-align:center; color:var(--muted);">has successfully completed</p>
          <p style="text-align:center; font-weight:700; font-size:1.1rem; margin:8px 0 20px;">${reason}</p>
          <p style="text-align:center; font-size:.82rem; color:var(--muted);">Issued by ${issuer} on ${date}</p>`;
        prev.style.display = 'block';
        document.getElementById('certPrintBtn').classList.remove('hidden');
      };
    }
  },

  /* ---- 44. RESUME/CV GENERATOR ---- */
  resume:{
    render:()=>`
      <div class="field-row">
        <div class="field"><label>Full Name</label><input id="resName" placeholder="Roshan Kumar Yadav"></div>
        <div class="field"><label>Title</label><input id="resTitle" placeholder="Frontend Developer"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Phone</label><input id="resPhone" placeholder="+91 8505815996"></div>
        <div class="field"><label>Email</label><input id="resEmail" placeholder="you@example.com"></div>
      </div>
      <div class="field"><label>Summary</label><textarea id="resSummary" rows="3" placeholder="A short summary about yourself..."></textarea></div>
      <div class="field"><label>Education</label><textarea id="resEdu" rows="2" placeholder="BCA, Final Year — Your College"></textarea></div>
      <div class="field"><label>Skills</label><textarea id="resSkills" rows="2" placeholder="HTML, CSS, JavaScript..."></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genResume()">📝 Build Resume</button>
      <div id="resPreview" class="doc-preview" style="display:none;"></div>
      <button class="btn btn-outline hidden" id="resPrintBtn" style="width:100%; margin-top:10px;" onclick="printDoc()">🖨️ Print / Save as PDF</button>`,
    init:()=>{
      window.genResume = ()=>{
        const name = document.getElementById('resName').value.trim();
        if(!name){ showToast('Enter your name first'); return; }
        const title = document.getElementById('resTitle').value.trim();
        const phone = document.getElementById('resPhone').value.trim();
        const email = document.getElementById('resEmail').value.trim();
        const summary = document.getElementById('resSummary').value.trim();
        const edu = document.getElementById('resEdu').value.trim();
        const skills = document.getElementById('resSkills').value.trim();
        const prev = document.getElementById('resPreview');
        prev.innerHTML = `<h2 style="margin:0;">${name}</h2><p style="color:var(--primary); font-weight:600; margin:2px 0 10px;">${title}</p>
          <p style="font-size:.82rem; color:var(--muted);">${phone}${phone&&email?' · ':''}${email}</p>
          ${summary?`<h4 style="margin:16px 0 4px;">Summary</h4><p style="font-size:.88rem;">${summary}</p>`:''}
          ${edu?`<h4 style="margin:16px 0 4px;">Education</h4><p style="font-size:.88rem;">${edu}</p>`:''}
          ${skills?`<h4 style="margin:16px 0 4px;">Skills</h4><p style="font-size:.88rem;">${skills}</p>`:''}`;
        prev.style.display = 'block';
        document.getElementById('resPrintBtn').classList.remove('hidden');
      };
    }
  },

  /* ---- 45. BIRTHDAY INVITATION GENERATOR ---- */
  birthdayinvite:{
    render:()=>`
      <div class="field"><label>Name of the Birthday Person</label><input id="bdName" placeholder="Roshan"></div>
      <div class="field-row">
        <div class="field"><label>Date</label><input type="date" id="bdDate"></div>
        <div class="field"><label>Time</label><input type="time" id="bdTime"></div>
      </div>
      <div class="field"><label>Venue</label><input id="bdVenue" placeholder="Home / Party Hall"></div>
      <div class="field"><label>Message</label><textarea id="bdMsg" rows="2" placeholder="Join us for a fun celebration!"></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genBirthdayInvite()">🎂 Generate Invitation</button>
      <div id="bdPreview" class="doc-preview invite-style" style="display:none;"></div>
      <button class="btn btn-outline hidden" id="bdPrintBtn" style="width:100%; margin-top:10px;" onclick="printDoc()">🖨️ Print / Save as PDF</button>`,
    init:()=>{
      window.genBirthdayInvite = ()=>{
        const name = document.getElementById('bdName').value.trim();
        if(!name){ showToast('Enter a name first'); return; }
        const date = document.getElementById('bdDate').value || '—';
        const time = document.getElementById('bdTime').value || '—';
        const venue = document.getElementById('bdVenue').value.trim() || '—';
        const msg = document.getElementById('bdMsg').value.trim();
        const prev = document.getElementById('bdPreview');
        prev.innerHTML = `<p style="text-align:center; letter-spacing:.1em; color:var(--muted); font-size:.8rem;">YOU'RE INVITED</p>
          <h2 style="text-align:center; margin:10px 0;">${name}'s Birthday</h2>
          <p style="text-align:center;">${msg}</p>
          <p style="text-align:center; margin-top:16px;">📅 ${date} &nbsp; ⏰ ${time}</p>
          <p style="text-align:center;">📍 ${venue}</p>`;
        prev.style.display = 'block';
        document.getElementById('bdPrintBtn').classList.remove('hidden');
      };
    }
  },

  /* ---- 46. WEDDING INVITATION GENERATOR ---- */
  weddinginvite:{
    render:()=>`
      <div class="field-row">
        <div class="field"><label>Bride's Name</label><input id="wdBride" placeholder="Bride Name"></div>
        <div class="field"><label>Groom's Name</label><input id="wdGroom" placeholder="Groom Name"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Date</label><input type="date" id="wdDate"></div>
        <div class="field"><label>Time</label><input type="time" id="wdTime"></div>
      </div>
      <div class="field"><label>Venue</label><input id="wdVenue" placeholder="Wedding Venue"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genWeddingInvite()">💍 Generate Invitation</button>
      <div id="wdPreview" class="doc-preview invite-style" style="display:none;"></div>
      <button class="btn btn-outline hidden" id="wdPrintBtn" style="width:100%; margin-top:10px;" onclick="printDoc()">🖨️ Print / Save as PDF</button>`,
    init:()=>{
      window.genWeddingInvite = ()=>{
        const bride = document.getElementById('wdBride').value.trim();
        const groom = document.getElementById('wdGroom').value.trim();
        if(!bride || !groom){ showToast('Enter both names first'); return; }
        const date = document.getElementById('wdDate').value || '—';
        const time = document.getElementById('wdTime').value || '—';
        const venue = document.getElementById('wdVenue').value.trim() || '—';
        const prev = document.getElementById('wdPreview');
        prev.innerHTML = `<p style="text-align:center; letter-spacing:.1em; color:var(--muted); font-size:.8rem;">TOGETHER WITH THEIR FAMILIES</p>
          <h2 style="text-align:center; margin:10px 0;">${bride} &amp; ${groom}</h2>
          <p style="text-align:center;">request the honor of your presence</p>
          <p style="text-align:center; margin-top:16px;">📅 ${date} &nbsp; ⏰ ${time}</p>
          <p style="text-align:center;">📍 ${venue}</p>`;
        prev.style.display = 'block';
        document.getElementById('wdPrintBtn').classList.remove('hidden');
      };
    }
  },

  /* ---- 47. EVENT INVITATION GENERATOR ---- */
  eventinvite:{
    render:()=>`
      <div class="field"><label>Event Name</label><input id="evName" placeholder="Annual Tech Meetup"></div>
      <div class="field-row">
        <div class="field"><label>Date</label><input type="date" id="evDate"></div>
        <div class="field"><label>Time</label><input type="time" id="evTime"></div>
      </div>
      <div class="field"><label>Venue</label><input id="evVenue" placeholder="Venue"></div>
      <div class="field"><label>Description</label><textarea id="evDesc" rows="2" placeholder="A short description of the event..."></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genEventInvite()">🎉 Generate Invitation</button>
      <div id="evPreview" class="doc-preview invite-style" style="display:none;"></div>
      <button class="btn btn-outline hidden" id="evPrintBtn" style="width:100%; margin-top:10px;" onclick="printDoc()">🖨️ Print / Save as PDF</button>`,
    init:()=>{
      window.genEventInvite = ()=>{
        const name = document.getElementById('evName').value.trim();
        if(!name){ showToast('Enter the event name first'); return; }
        const date = document.getElementById('evDate').value || '—';
        const time = document.getElementById('evTime').value || '—';
        const venue = document.getElementById('evVenue').value.trim() || '—';
        const desc = document.getElementById('evDesc').value.trim();
        const prev = document.getElementById('evPreview');
        prev.innerHTML = `<h2 style="text-align:center; margin:10px 0;">${name}</h2>
          <p style="text-align:center;">${desc}</p>
          <p style="text-align:center; margin-top:16px;">📅 ${date} &nbsp; ⏰ ${time}</p>
          <p style="text-align:center;">📍 ${venue}</p>`;
        prev.style.display = 'block';
        document.getElementById('evPrintBtn').classList.remove('hidden');
      };
    }
  },

  /* ---- 48. PRINT PAGE MAKER ---- */
  printmaker:{
    render:()=>`
      <div class="field"><label>Title</label><input id="pmTitle" placeholder="Document Title"></div>
      <div class="field"><label>Content</label><textarea id="pmContent" rows="8" placeholder="Paste or type any text here..."></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genPrintPage()">🖨️ Build Page</button>
      <div id="pmPreview" class="doc-preview" style="display:none; text-align:left;"></div>
      <button class="btn btn-outline hidden" id="pmPrintBtn" style="width:100%; margin-top:10px;" onclick="printDoc()">🖨️ Print / Save as PDF</button>`,
    init:()=>{
      window.genPrintPage = ()=>{
        const title = document.getElementById('pmTitle').value.trim();
        const content = document.getElementById('pmContent').value;
        if(!content.trim()){ showToast('Type or paste some content first'); return; }
        const prev = document.getElementById('pmPreview');
        prev.innerHTML = `${title?`<h2>${title}</h2>`:''}<p style="white-space:pre-wrap; line-height:1.7;">${content.replace(/</g,'&lt;')}</p>`;
        prev.style.display = 'block';
        document.getElementById('pmPrintBtn').classList.remove('hidden');
      };
    }
  },

  /* ---- 49. FILE RENAMER TOOL ---- */
  filerenamer:{
    render:()=>`
      <label class="file-drop" for="renFiles">📁 Select Files (multiple allowed)</label>
      <input type="file" id="renFiles" multiple class="hidden">
      <div class="field-row" style="margin-top:14px;">
        <div class="field"><label>New Base Name</label><input id="renBase" placeholder="document"></div>
        <div class="field"><label>Start Number</label><input type="number" id="renStart" value="1"></div>
      </div>
      <p id="renStatus" style="font-size:.8rem; color:var(--muted);"></p>
      <button class="btn btn-primary hidden" id="renDownloadAll" style="width:100%; margin-top:10px;" onclick="downloadRenamedZip()">⬇ Download Renamed Files as ZIP</button>`,
    init:()=>{
      let files = [];
      document.getElementById('renFiles').addEventListener('change', (e)=>{
        files = Array.from(e.target.files);
        document.getElementById('renStatus').textContent = `${files.length} file(s) selected.`;
        document.getElementById('renDownloadAll').classList.toggle('hidden', !files.length);
      });
      window.downloadRenamedZip = async ()=>{
        if(!files.length){ showToast('Select some files first'); return; }
        if(typeof JSZip === 'undefined'){ showToast('⚠ ZIP library did not load — check your internet connection'); return; }
        const base = document.getElementById('renBase').value.trim() || 'file';
        const start = parseInt(document.getElementById('renStart').value) || 1;
        showToast('Preparing ZIP file...');
        const zip = new JSZip();
        for(let i=0;i<files.length;i++){
          const ext = files[i].name.includes('.') ? files[i].name.split('.').pop() : '';
          const newName = `${base}-${start+i}${ext?'.'+ext:''}`;
          zip.file(newName, files[i]);
        }
        const blob = await zip.generateAsync({type:'blob'});
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'renamed-files.zip'; a.click();
        showToast('ZIP downloaded ✓');
      };
    }
  },

  /* ---- 50. FILE EXTENSION CHECKER ---- */
  extchecker:{
    render:()=>`
      <label class="file-drop" for="extFile">📁 Select a File</label>
      <input type="file" id="extFile" class="hidden">
      <div id="extOut" class="api-result"></div>`,
    init:()=>{
      const TYPES = {
        pdf:'PDF Document', doc:'Word Document', docx:'Word Document', xls:'Excel Spreadsheet', xlsx:'Excel Spreadsheet',
        jpg:'JPEG Image', jpeg:'JPEG Image', png:'PNG Image', gif:'GIF Image', svg:'SVG Vector Image', webp:'WebP Image',
        mp4:'MP4 Video', mp3:'MP3 Audio', wav:'WAV Audio', zip:'ZIP Archive', rar:'RAR Archive',
        txt:'Plain Text', csv:'CSV Data File', json:'JSON Data File', html:'HTML File', css:'CSS Stylesheet', js:'JavaScript File'
      };
      document.getElementById('extFile').addEventListener('change', (e)=>{
        const file = e.target.files[0]; if(!file) return;
        const ext = file.name.includes('.') ? file.name.split('.').pop().toLowerCase() : '';
        const typeName = TYPES[ext] || 'Unrecognized / uncommon file type';
        document.getElementById('extOut').innerHTML = `<p style="font-weight:700;">${file.name}</p>
          <div class="tool-stats" style="grid-template-columns:repeat(2,1fr); margin-top:10px;">
            <div class="tool-stat"><b>.${ext || '—'}</b><span>Extension</span></div>
            <div class="tool-stat"><b>${(file.size/1024).toFixed(1)} KB</b><span>File Size</span></div>
          </div>
          <p style="margin-top:10px; color:var(--muted); font-size:.85rem;">Likely type: ${typeName}</p>
          <p style="margin-top:4px; color:var(--muted); font-size:.78rem;">Browser MIME type: ${file.type || 'unknown'}</p>`;
      });
    }
  },

  /* ---- 51. TEXT TO BINARY CONVERTER ---- */
  binary:{
    render:()=>`
      <div class="chip-row" id="binMode">
        <span class="chip active" data-m="encode">Text → Binary</span>
        <span class="chip" data-m="decode">Binary → Text</span>
      </div>
      <div class="field"><label>Input</label><textarea id="binInput" rows="4" placeholder="Type text, or paste binary like 01001000 01101001"></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runBinary()">Convert</button>
      <div class="field" style="margin-top:14px;"><label>Result</label><textarea id="binOutput" rows="4" readonly></textarea></div>
      <button class="btn btn-outline" style="width:100%;" onclick="copyFieldValue('binOutput')">⧉ Copy Result</button>`,
    init:()=>{
      let mode = 'encode';
      document.querySelectorAll('#binMode .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#binMode .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active'); mode = chip.dataset.m;
        };
      });
      window.runBinary = ()=>{
        const input = document.getElementById('binInput').value;
        if(!input.trim()){ showToast('Type something first'); return; }
        try{
          if(mode === 'encode'){
            document.getElementById('binOutput').value = input.split('').map(c=> c.charCodeAt(0).toString(2).padStart(8,'0')).join(' ');
          } else {
            const out = input.trim().split(/\s+/).map(b=> String.fromCharCode(parseInt(b,2))).join('');
            document.getElementById('binOutput').value = out;
          }
        } catch(err){
          showToast('⚠ Could not convert — check your input format');
        }
      };
    }
  },

  /* ---- 52. MORSE CODE TRANSLATOR ---- */
  morse:{
    render:()=>`
      <div class="chip-row" id="morseMode">
        <span class="chip active" data-m="encode">Text → Morse</span>
        <span class="chip" data-m="decode">Morse → Text</span>
      </div>
      <div class="field"><label>Input</label><textarea id="morseInput" rows="4" placeholder="Type text, or paste morse like .... .."></textarea></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runMorse()">Convert</button>
      <div class="field" style="margin-top:14px;"><label>Result</label><textarea id="morseOutput" rows="4" readonly></textarea></div>
      <button class="btn btn-outline" style="width:100%;" onclick="copyFieldValue('morseOutput')">⧉ Copy Result</button>`,
    init:()=>{
      const MAP = {A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.'};
      const REV = Object.fromEntries(Object.entries(MAP).map(([k,v])=>[v,k]));
      let mode = 'encode';
      document.querySelectorAll('#morseMode .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#morseMode .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active'); mode = chip.dataset.m;
        };
      });
      window.runMorse = ()=>{
        const input = document.getElementById('morseInput').value;
        if(!input.trim()){ showToast('Type something first'); return; }
        if(mode === 'encode'){
          document.getElementById('morseOutput').value = input.toUpperCase().split('').map(c=> c===' ' ? '/' : (MAP[c] || '')).filter(Boolean).join(' ');
        } else {
          document.getElementById('morseOutput').value = input.trim().split(' ').map(c=> c==='/' ? ' ' : (REV[c] || '')).join('');
        }
      };
    }
  },

  /* ---- 53. PALINDROME CHECKER ---- */
  palindrome:{
    render:()=>`
      <div class="field"><label>Word or Phrase</label><input id="palInput" placeholder="A man a plan a canal Panama"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="checkPalindrome()">🔄 Check</button>
      <div id="palOut" class="api-result"></div>`,
    init:()=>{
      window.checkPalindrome = ()=>{
        const raw = document.getElementById('palInput').value;
        if(!raw.trim()){ showToast('Type something first'); return; }
        const cleaned = raw.toLowerCase().replace(/[^a-z0-9]/g, '');
        const isPal = cleaned === cleaned.split('').reverse().join('');
        const out = document.getElementById('palOut');
        out.innerHTML = isPal
          ? `<p style="text-align:center; color:var(--accent); font-weight:700;">✓ Yes, that's a palindrome!</p>`
          : `<p style="text-align:center; color:var(--danger); font-weight:700;">✗ No, that's not a palindrome.</p>`;
      };
    }
  },

  /* ---- 54. ROMAN NUMERAL CONVERTER ---- */
  roman:{
    render:()=>`
      <div class="chip-row" id="romanMode">
        <span class="chip active" data-m="toRoman">Number → Roman</span>
        <span class="chip" data-m="toNum">Roman → Number</span>
      </div>
      <div class="field"><label id="romanLabel">Number (1–3999)</label><input id="romanInput" placeholder="1994"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runRoman()">Convert</button>
      <div class="copy-row" style="margin-top:14px;"><input id="romanOutput" readonly><button onclick="copyFieldValue('romanOutput')">Copy</button></div>`,
    init:()=>{
      const VALUES = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
      const ROMAN_MAP = {I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
      function toRoman(num){
        let res = '';
        for(const [v,s] of VALUES){ while(num>=v){ res+=s; num-=v; } }
        return res;
      }
      function toNumber(str){
        str = str.toUpperCase();
        let total = 0;
        for(let i=0;i<str.length;i++){
          const cur = ROMAN_MAP[str[i]], next = ROMAN_MAP[str[i+1]];
          if(!cur) return null;
          if(next && cur < next) total -= cur; else total += cur;
        }
        return total;
      }
      let mode = 'toRoman';
      document.querySelectorAll('#romanMode .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#romanMode .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active'); mode = chip.dataset.m;
          document.getElementById('romanLabel').textContent = mode==='toRoman' ? 'Number (1–3999)' : 'Roman Numeral';
          document.getElementById('romanInput').placeholder = mode==='toRoman' ? '1994' : 'MCMXCIV';
        };
      });
      window.runRoman = ()=>{
        const val = document.getElementById('romanInput').value.trim();
        if(!val){ showToast('Enter a value first'); return; }
        if(mode === 'toRoman'){
          const num = parseInt(val);
          if(!num || num<1 || num>3999){ showToast('Enter a number between 1 and 3999'); return; }
          document.getElementById('romanOutput').value = toRoman(num);
        } else {
          const num = toNumber(val);
          if(num === null){ showToast('⚠ That is not a valid Roman numeral'); return; }
          document.getElementById('romanOutput').value = num;
        }
      };
    }
  },

  /* ---- 55. QR CODE DECODER ---- */
  qrdecode:{
    render:()=>`
      <p style="font-size:.85rem; color:var(--muted); margin-top:0;">Upload an image containing a QR code and instantly read what it says.</p>
      <label class="file-drop" for="qrDecodeFile">📁 Select a QR Code Image</label>
      <input type="file" id="qrDecodeFile" accept="image/*" class="hidden">
      <img id="qrDecodePreview" class="tool-preview hidden">
      <div id="qrDecodeOut" class="api-result"></div>`,
    init:()=>{
      document.getElementById('qrDecodeFile').addEventListener('change', (e)=>{
        const file = e.target.files[0]; if(!file) return;
        const out = document.getElementById('qrDecodeOut');
        out.innerHTML = '<p class="api-loading">Reading QR code...</p>';
        const reader = new FileReader();
        reader.onload = (ev)=>{
          const img = new Image();
          img.onload = ()=>{
            document.getElementById('qrDecodePreview').src = ev.target.result;
            document.getElementById('qrDecodePreview').classList.remove('hidden');
            const canvas = document.createElement('canvas');
            canvas.width = img.width; canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            if(typeof jsQR === 'undefined'){ out.innerHTML = '<p class="api-error">⚠ QR decoder library did not load — check your internet connection.</p>'; return; }
            const result = jsQR(imageData.data, imageData.width, imageData.height);
            if(result){
              out.innerHTML = `<p style="font-weight:600; word-break:break-all;">${result.data}</p><button class="btn btn-outline" style="width:100%; margin-top:10px;" onclick="navigator.clipboard.writeText('${result.data.replace(/'/g,"\\'")}'); showToast('Copied ✓')">⧉ Copy</button>`;
            } else {
              out.innerHTML = '<p class="api-error">⚠ No QR code was found in that image.</p>';
            }
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    }
  },

  /* ---- 56. CHARACTER TYPE ANALYZER ---- */
  charanalyzer:{
    render:()=>`
      <div class="field"><label>Text</label><textarea id="charInput" rows="5" placeholder="Type or paste text..."></textarea></div>
      <div class="tool-stats">
        <div class="tool-stat"><b id="charLetters">0</b><span>Letters</span></div>
        <div class="tool-stat"><b id="charDigits">0</b><span>Digits</span></div>
        <div class="tool-stat"><b id="charSpaces">0</b><span>Spaces</span></div>
        <div class="tool-stat"><b id="charSymbols">0</b><span>Symbols</span></div>
      </div>`,
    init:()=>{
      document.getElementById('charInput').addEventListener('input', (e)=>{
        const v = e.target.value;
        let letters=0, digits=0, spaces=0, symbols=0;
        for(const ch of v){
          if(/[a-zA-Z]/.test(ch)) letters++;
          else if(/[0-9]/.test(ch)) digits++;
          else if(/\s/.test(ch)) spaces++;
          else symbols++;
        }
        document.getElementById('charLetters').textContent = letters;
        document.getElementById('charDigits').textContent = digits;
        document.getElementById('charSpaces').textContent = spaces;
        document.getElementById('charSymbols').textContent = symbols;
      });
    }
  },

  /* ---- 57. TEXT REPEATER ---- */
  textrepeat:{
    render:()=>`
      <div class="field"><label>Text to Repeat</label><input id="repeatInput" placeholder="Hello World"></div>
      <div class="field"><label>Number of Times</label><input type="number" id="repeatCount" value="5" min="1" max="1000"></div>
      <div class="field"><label>Separator (optional)</label><input id="repeatSep" placeholder="new line by default"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runRepeat()">♻️ Repeat</button>
      <div class="field" style="margin-top:14px;"><label>Result</label><textarea id="repeatOutput" rows="6" readonly></textarea></div>
      <button class="btn btn-outline" style="width:100%;" onclick="copyFieldValue('repeatOutput')">⧉ Copy Result</button>`,
    init:()=>{
      window.runRepeat = ()=>{
        const text = document.getElementById('repeatInput').value;
        const count = Math.min(1000, Math.max(1, parseInt(document.getElementById('repeatCount').value) || 1));
        const sep = document.getElementById('repeatSep').value || '\n';
        if(!text){ showToast('Enter some text first'); return; }
        document.getElementById('repeatOutput').value = new Array(count).fill(text).join(sep);
      };
    }
  },

  /* ---- 58. FIBONACCI GENERATOR ---- */
  fibonacci:{
    render:()=>`
      <div class="field"><label>How many numbers?</label><input type="number" id="fibCount" value="10" min="1" max="200"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runFibonacci()">🌀 Generate</button>
      <div class="field" style="margin-top:14px;"><label>Result</label><textarea id="fibOutput" rows="4" readonly></textarea></div>
      <button class="btn btn-outline" style="width:100%;" onclick="copyFieldValue('fibOutput')">⧉ Copy Result</button>`,
    init:()=>{
      window.runFibonacci = ()=>{
        const count = Math.min(200, Math.max(1, parseInt(document.getElementById('fibCount').value) || 10));
        const seq = [];
        let a = 0n, b = 1n;
        for(let i=0;i<count;i++){ seq.push(a.toString()); [a,b] = [b, a+b]; }
        document.getElementById('fibOutput').value = seq.join(', ');
      };
    }
  },

  /* ---- 59. PRIME NUMBER CHECKER ---- */
  prime:{
    render:()=>`
      <div class="chip-row" id="primeMode">
        <span class="chip active" data-m="check">Check a Number</span>
        <span class="chip" data-m="list">List Primes Up To</span>
      </div>
      <div class="field"><label>Number</label><input type="number" id="primeInput" placeholder="97"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="runPrime()">🔢 Run</button>
      <div id="primeOut" class="api-result"></div>`,
    init:()=>{
      let mode = 'check';
      document.querySelectorAll('#primeMode .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#primeMode .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active'); mode = chip.dataset.m;
        };
      });
      function isPrime(n){
        if(n<2) return false;
        for(let i=2;i*i<=n;i++){ if(n%i===0) return false; }
        return true;
      }
      window.runPrime = ()=>{
        const num = parseInt(document.getElementById('primeInput').value);
        if(!num || num<1){ showToast('Enter a valid positive number'); return; }
        const out = document.getElementById('primeOut');
        if(mode === 'check'){
          out.innerHTML = isPrime(num)
            ? `<p style="text-align:center; color:var(--accent); font-weight:700;">✓ ${num} is a prime number.</p>`
            : `<p style="text-align:center; color:var(--danger); font-weight:700;">✗ ${num} is not a prime number.</p>`;
        } else {
          if(num > 100000){ showToast('Please choose a smaller upper limit'); return; }
          const primes = [];
          for(let i=2;i<=num;i++){ if(isPrime(i)) primes.push(i); }
          out.innerHTML = `<p style="font-size:.85rem; word-break:break-word;">${primes.join(', ')}</p><p style="color:var(--muted); font-size:.78rem; margin-top:8px;">${primes.length} primes found.</p>`;
        }
      };
    }
  },

  /* ---- 60. IDEAL WEIGHT CALCULATOR ---- */
  idealweight:{
    render:()=>`
      <div class="field"><label>Height (cm)</label><input type="number" id="idwHeight" placeholder="170"></div>
      <div class="chip-row" id="idwGender">
        <span class="chip active" data-g="male">Male</span>
        <span class="chip" data-g="female">Female</span>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="calcIdealWeight()">⚖️ Calculate</button>
      <div id="idwOut" class="api-result"></div>
      <p style="font-size:.76rem; color:var(--muted); margin-top:10px;">Estimated using the Devine formula — a general guideline, not medical advice.</p>`,
    init:()=>{
      let gender = 'male';
      document.querySelectorAll('#idwGender .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#idwGender .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active'); gender = chip.dataset.g;
        };
      });
      window.calcIdealWeight = ()=>{
        const heightCm = parseFloat(document.getElementById('idwHeight').value);
        if(!heightCm || heightCm < 100){ showToast('Enter a valid height in cm'); return; }
        const heightInches = heightCm/2.54;
        const overInches = Math.max(0, heightInches - 60);
        const base = gender === 'male' ? 50 : 45.5;
        const idealKg = base + 2.3*overInches;
        document.getElementById('idwOut').innerHTML = `<p style="text-align:center; font-size:1.5rem; font-weight:800; font-family:'Sora',sans-serif;">${idealKg.toFixed(1)} kg</p>`;
      };
    }
  },

  /* ---- 61. UPI APP QR GENERATOR (PhonePe / Paytm / Google Pay / Navi) ---- */
  upiappqr:{
    render:()=>`
      <p style="font-size:.85rem; color:var(--muted); margin-top:0;">Pick an app and enter just your phone number — a standard UPI QR code will be generated. Any UPI app can scan it to pay you, no matter which app you picked here.</p>
      <div class="chip-row" id="upiAppList">
        <span class="chip active" data-app="phonepe" data-handle="ybl">PhonePe</span>
        <span class="chip" data-app="paytm" data-handle="paytm">Paytm</span>
        <span class="chip" data-app="gpay" data-handle="okaxis">Google Pay</span>
        <span class="chip" data-app="navi" data-handle="yesbank">Navi</span>
      </div>
      <div class="field"><label>Phone Number (10 digits)</label><input id="upiAppNumber" placeholder="9876543210"></div>
      <div class="field"><label>UPI Handle</label><input id="upiAppHandle" value="ybl"></div>
      <p style="font-size:.76rem; color:var(--muted); margin-top:-8px;">⚠ We've filled in the handle most commonly used with this app, but it depends on your bank. Not sure? Open the app → Profile / My QR Code, and check your UPI ID — it looks like <b>yourphone@handle</b>. Edit the field above if it's different.</p>
      <div class="field"><label>Your Name (optional, shown to payer)</label><input id="upiAppName" placeholder="Your Name"></div>
      <button class="btn btn-primary" style="width:100%;" onclick="genUpiAppQr()">💳 Generate QR Code</button>
      <div class="copy-row" style="margin-top:14px;"><input id="upiAppLinkOut" readonly placeholder="Your UPI link will appear here"><button onclick="copyFieldValue('upiAppLinkOut')">Copy Link</button></div>
      <div id="upiAppQrOut" style="margin-top:16px; display:flex; flex-direction:column; align-items:center; gap:12px;"></div>`,
    init:()=>{
      let selectedApp = 'phonepe';
      document.querySelectorAll('#upiAppList .chip').forEach(chip=>{
        chip.onclick = ()=>{
          document.querySelectorAll('#upiAppList .chip').forEach(c=>c.classList.remove('active'));
          chip.classList.add('active');
          selectedApp = chip.dataset.app;
          document.getElementById('upiAppHandle').value = chip.dataset.handle;
        };
      });
      window.genUpiAppQr = ()=>{
        const number = document.getElementById('upiAppNumber').value.replace(/[^0-9]/g,'');
        if(number.length < 10){ showToast('Enter a valid 10-digit phone number'); return; }
        const handle = document.getElementById('upiAppHandle').value.trim().replace('@','');
        if(!handle){ showToast('Enter a UPI handle'); return; }
        const name = document.getElementById('upiAppName').value.trim() || 'ScanKaro User';
        const upiId = `${number}@${handle}`;
        const link = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&cu=INR`;
        document.getElementById('upiAppLinkOut').value = link;
        if(typeof QRCode === 'undefined'){ showToast('⚠ QR library did not load — check your internet connection'); return; }
        const out = document.getElementById('upiAppQrOut');
        out.innerHTML = '';
        const box = document.createElement('div');
        box.style.background = '#fff'; box.style.padding = '14px'; box.style.borderRadius = '14px';
        out.appendChild(box);
        new QRCode(box, { text: link, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.H });
        const dl = document.createElement('button');
        dl.className = 'btn btn-primary'; dl.textContent = '⬇ Download QR PNG';
        dl.onclick = ()=>{
          const canvas = box.querySelector('canvas');
          if(!canvas){ showToast('QR is still rendering, try again'); return; }
          const a = document.createElement('a'); a.download = `${selectedApp}-upi-qr.png`; a.href = canvas.toDataURL('image/png'); a.click();
        };
        out.appendChild(dl);
      };
    }
  }
};

let pendingToolKey = null;
function authOnLoginSuccess(){
  if(pendingToolKey){
    const key = pendingToolKey;
    pendingToolKey = null;
    openToolPanel(key);
  }
}
function openToolPanel(key){
  if(!authIsLoggedIn()){
    showToast('Please login to use this tool');
    authOpenModal();
    pendingToolKey = key;
    return;
  }
  const t = TOOLS.find(x=>x.key===key);
  if(!t) return;
  document.getElementById('tpIcon').textContent = t.icon;
  document.getElementById('tpTitle').textContent = t.name;
  document.getElementById('tpDesc').textContent = t.desc;
  document.getElementById('toolPanel').style.borderTopColor = t.accent;
  const body = document.getElementById('tpBody');
  body.innerHTML = TOOL_HANDLERS[key].render();
  document.getElementById('toolPanelSection').style.display = 'block';
  if(TOOL_HANDLERS[key].init) TOOL_HANDLERS[key].init();
  document.getElementById('toolPanelSection').scrollIntoView({behavior:'smooth', block:'start'});
}
document.getElementById('tpClose').addEventListener('click', ()=>{
  document.getElementById('toolPanelSection').style.display = 'none';
});

function runQR(){
  const val = document.getElementById('qrText').value.trim();
  const out = document.getElementById('qrOut');
  if(!val){ showToast('Enter text or a link first'); return; }
  if(typeof QRCode === 'undefined'){ showToast('⚠ QR library did not load — check your internet connection'); return; }
  out.innerHTML = '';
  const box = document.createElement('div');
  box.style.background = '#fff'; box.style.padding = '14px'; box.style.borderRadius = '14px';
  out.appendChild(box);
  new QRCode(box, { text: val, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.H });
  const dl = document.createElement('button');
  dl.className = 'btn btn-primary'; dl.textContent = '⬇ Download QR PNG';
  dl.onclick = ()=>{
    const canvas = box.querySelector('canvas');
    if(!canvas){ showToast('QR is still rendering, try again'); return; }
    const a = document.createElement('a'); a.download='scankaro-qr.png'; a.href = canvas.toDataURL('image/png'); a.click();
  };
  out.appendChild(dl);
}

/* Open a specific tool automatically if the URL has ?tool=key */
const urlParams = new URLSearchParams(window.location.search);
if(urlParams.get('tool') && TOOLS.some(t=>t.key===urlParams.get('tool'))){
  openToolPanel(urlParams.get('tool'));
}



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
