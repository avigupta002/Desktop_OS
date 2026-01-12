
const desktop = document.getElementById('desktop'); let z = 10; const apps = {};
const wallpapers = [
    "wallpaper/wall1.png",
    "wallpaper/wall2.png",
    "wallpaper/wall3.png",
    "wallpaper/wall4.png",
];
function setWallpaper(url) { desktop.style.backgroundImage = `url(${url})`; localStorage.setItem('webos_wallpaper', url); }
setWallpaper(localStorage.getItem('webos_wallpaper') || wallpapers[0]);

// Desktop icons
const icons = [
    { id: 'notes', name: 'Notes', left: 24, top: 32, icon: 'asstes/notes.png' },
    { id: 'calculator', name: 'Calculator', left: 24, top: 150, icon: 'asstes/calculator.png' },
    { id: 'gallery', name: 'Gallery', left: 24, top: 268, icon: 'asstes/gallery.png' },
    { id: 'browser', name: 'Chrome', left: 24, top: 386, icon: 'asstes/brower.png' },
    { id: 'settings', name: 'Settings', left: 24, top: 500, icon: 'asstes/setting.png' },
];
icons.forEach(ic => {
    const el = document.createElement('div');
    el.className = 'icon'; el.style.left = ic.left + 'px'; el.style.top = ic.top + 'px';
    el.innerHTML = `<img src="${ic.icon}"/><span>${ic.name}</span>`;
    el.onclick = () => openApp(ic.id);
    desktop.appendChild(el);
});

// Clock with date
function updateClock() {
    const d = new Date();
    const time = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const date = d.toLocaleDateString([], { month: 'short', day: 'numeric' });
    document.getElementById('clock').innerHTML = `${time}<br>${date}`;
}
setInterval(updateClock, 1000); updateClock();

// Notifications
const notif = document.getElementById('notifIcon');
const notifBox = document.getElementById('notifBox');
notif.onclick = () => {
    notifBox.style.display = notifBox.style.display === 'block' ? 'none' : 'block';
    notif.classList.remove('active');
};
setTimeout(() => { notif.classList.add('active'); }, 5000);

// Start menu
const startBtn = document.getElementById('startBtn');
const startMenu = document.getElementById('startMenu');
startBtn.onclick = () => startMenu.classList.toggle('hidden');
startMenu.addEventListener('click', (e) => {
    const app = e.target.dataset.app;
    if (app) openApp(app);
    if (e.target.id === 'lockWallpaper') setWallpaper(wallpapers[Math.floor(Math.random() * wallpapers.length)]);
    startMenu.classList.add('hidden');
});

// Task buttons with icons only
const taskButtons = document.getElementById('taskButtons');
function addTaskButton(id, icon) {
    if (document.getElementById('task-' + id)) return;
    const btn = document.createElement('button');
    btn.className = 'task-btn'; btn.id = 'task-' + id;
    btn.innerHTML = `<img src="${icon}"/>`;
    btn.onclick = () => { const w = document.getElementById('win-' + id); if (w) focusWindow(w); }
    taskButtons.appendChild(btn);
}
function removeTaskButton(id) { const b = document.getElementById('task-' + id); if (b) b.remove(); }

// Window system
function makeWindow(win) {
    const header = win.querySelector('.win-header');
    let offsetX = 0, offsetY = 0, drag = false;
    header.addEventListener('mousedown', e => {
        drag = true; header.style.cursor = 'grabbing';
        offsetX = e.clientX - win.offsetLeft; offsetY = e.clientY - win.offsetTop;
        focusWindow(win);
        const move = ev => { if (!drag) return; win.style.left = (ev.clientX - offsetX) + 'px'; win.style.top = (ev.clientY - offsetY) + 'px'; };
        const up = () => { drag = false; header.style.cursor = 'grab'; window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up); };
        window.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
    });
}
function focusWindow(win) { z++; win.style.zIndex = z; win.classList.remove('hidden'); }

// App launcher
function openApp(id) {
    if (apps[id]) { focusWindow(apps[id]); return; }
    let win;
    if (id === 'notes') win = createNotesApp();
    if (id === 'calculator') win = createCalculatorApp();
    if (id === 'gallery') win = createGalleryApp();
    if (id === 'settings') win = createSettingsApp();
    if (id === 'browser') win = createBrowserApp();
    if (!win) return;
    desktop.appendChild(win); apps[id] = win;
    const icon = icons.find(i => i.id === id).icon;
    addTaskButton(id, icon);
    focusWindow(win);
}
function closeApp(id) { const w = apps[id]; if (!w) return; w.remove(); delete apps[id]; removeTaskButton(id); }
function createWindowSkeleton(id, title) {
    const w = document.createElement('div');
    w.className = 'window'; w.id = 'win-' + id; w.style.left = '120px'; w.style.top = '80px';
    w.innerHTML = `
 <div class="win-header"><div>${title}</div><div class="controls">
 <button class="ctrl btn-yellow">_</button>
 <button class="ctrl btn-green">[ ]</button>
 <button class="ctrl btn-red">×</button>
 </div></div>
 <div class="win-body"></div>`;
    const body = w.querySelector('.win-body');
    w.querySelector('.btn-red').onclick = () => closeApp(id);
    w.querySelector('.btn-yellow').onclick = () => w.classList.toggle('hidden');
    w.querySelector('.btn-green').onclick = () => {
        if (w.dataset.max === '1') { w.style.width = '420px'; w.style.height = '320px'; w.dataset.max = '0'; }
        else { w.style.left = '20px'; w.style.top = '20px'; w.style.width = 'calc(100% - 40px)'; w.style.height = 'calc(100% - 120px)'; w.dataset.max = '1'; }
    };
    makeWindow(w);
    return { win: w, body: body };
}

// Notes App
function createNotesApp() {
    const obj = createWindowSkeleton('notes', 'Notes'); const w = obj.win, body = obj.body;
    body.innerHTML = `<textarea id="notesArea" class="notes-text" placeholder="Write notes here..."></textarea>`;
    const ta = body.querySelector('#notesArea');
    ta.value = localStorage.getItem('webos_notes') || '';
    ta.addEventListener('input', () => localStorage.setItem('webos_notes', ta.value));
    return w;
}

// Calculator App
function createCalculatorApp() {
    const obj = createWindowSkeleton('calculator', 'Calculator'); const w = obj.win, body = obj.body;
    body.innerHTML = `<div class="calc-screen center" id="calcScreen">0</div>
 <div class="calc-keys">
 <button class="key">7</button><button class="key">8</button><button class="key">9</button><button class="key">/</button>
 <button class="key">4</button><button class="key">5</button><button class="key">6</button><button class="key">*</button>
 <button class="key">1</button><button class="key">2</button><button class="key">3</button><button class="key">-</button>
 <button class="key">0</button><button class="key">.</button><button class="key">=</button><button class="key">+</button></div>`;
    const screen = body.querySelector('#calcScreen'); const keys = body.querySelectorAll('.key'); let exp = '';
    keys.forEach(k => k.onclick = () => {
        const v = k.textContent;
        if (v === '=') { try { exp = String(eval(exp)); screen.textContent = exp; } catch { screen.textContent = 'Err'; exp = ''; } return; }
        exp += v; screen.textContent = exp;
    });
    return w;
}

// Gallery App
function createGalleryApp() {
    const obj = createWindowSkeleton('gallery', 'Gallery'); const w = obj.win, body = obj.body;
    body.innerHTML = `<input type="file" id="imgInput" accept="image/*" multiple />
 <button id="clearGallery" class="task-btn">Clear</button>
 <div class="gallery-grid" id="galleryGrid"></div>`;
    const input = body.querySelector('#imgInput'), grid = body.querySelector('#galleryGrid');
    const clearBtn = body.querySelector('#clearGallery');
    function loadGallery() {
        const arr = JSON.parse(localStorage.getItem('webos_gallery') || '[]');
        grid.innerHTML = ''; arr.forEach(src => { const img = document.createElement('img'); img.src = src; grid.appendChild(img); });
    }
    input.onchange = async (e) => {
        const files = Array.from(e.target.files);
        const arr = JSON.parse(localStorage.getItem('webos_gallery') || '[]');
        for (const f of files) { const b = await toBase64(f); arr.unshift(b); if (arr.length > 30) arr.pop(); }
        localStorage.setItem('webos_gallery', JSON.stringify(arr)); loadGallery();
    };
    clearBtn.onclick = () => { if (confirm('Clear gallery?')) { localStorage.removeItem('webos_gallery'); loadGallery(); } };
    loadGallery();
    return w;
}
function toBase64(file) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); }); }

// Settings App
function createSettingsApp() {
    const obj = createWindowSkeleton('settings', 'Settings'); const w = obj.win, body = obj.body;
    body.innerHTML = `<div><label class="small">Wallpaper:</label>
 <select id="wallSelect"><option value="">--select--</option></select>
 <button id="applyWall" class="task-btn">Apply</button></div>
 <button id="clearAll" class="task-btn" style="margin-top:8px">Clear Data</button>`;
    const sel = body.querySelector('#wallSelect');
    wallpapers.forEach((u, i) => { const o = document.createElement('option'); o.value = u; o.textContent = 'Wallpaper ' + (i + 1); sel.appendChild(o); });
    body.querySelector('#applyWall').onclick = () => { if (sel.value) setWallpaper(sel.value); };
    body.querySelector('#clearAll').onclick = () => { if (confirm('Clear all saved data?')) { localStorage.clear(); location.reload(); } };
    return w;
}

// Browser App
function createBrowserApp() {
    const obj = createWindowSkeleton('browser', 'Google Chrome');
    const w = obj.win, body = obj.body;

    body.innerHTML = `
    <div style="text-align:center;margin-bottom:12px;">
      <h2 style="margin:0;color:blue;font-family:Segoe UI,Roboto;font-weight:600;">
        WELCOME TO INDO SEARCH
      </h2>
      <p style="margin:4px 0 10px;font-size:13px;color:#555;">Search or visit any website below</p>
    </div>

    <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;">
      <img src="https://www.freeiconspng.com/thumbs/google-chrome-icon/google-chrome-icon-blue-black-33.png"
           alt="Chrome" width="28" height="28" style="border-radius:6px">
      <input type="text" id="urlInput" placeholder="Search or type a URL"
             style="flex:1;padding:8px 10px;font-size:14px;border-radius:6px;
             border:1px solid #ccc;outline:none;transition:0.3s;border:none;
             box-shadow:0 0 0 1px rgba(0,0,0,0.1);">
      <button id="goBtn" class="task-btn"
              style="background:#4285F4;color:#fff;font-weight:600;">Go</button>
    </div>

    <iframe id="browserFrame"
            style="width:100%;height:80%;border:none;border-radius:8px;
            box-shadow:inset 0 0 6px rgba(0,0,0,0.1)" src="https://www.google.com">
</iframe>
  `;

    const urlInput = body.querySelector('#urlInput');
    const frame = body.querySelector('#browserFrame');
    const go = body.querySelector('#goBtn');

    function navigate() {
  let query = urlInput.value.trim();
  if (!query) return;

  let url;
  if (query.startsWith('http')) {
    url = query;
  } else if (query.includes('.') && !query.includes(' ')) {
    url = 'https://' + query;
  } else {
    url = 'https://www.google.com/search?q=' + encodeURIComponent(query);
  }   
  window.open(url,"_blank");
}

    go.onclick = navigate;
    urlInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') navigate();
    });

    return w;

}


// Close start menu on outside click
window.addEventListener('click', e => { if (!startMenu.contains(e.target) && e.target !== startBtn) startMenu.classList.add('hidden'); });
