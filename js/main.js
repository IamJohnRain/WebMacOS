/* ================================================================
   macOS Web - Complete JavaScript
   ================================================================ */

// ==============================
// GLOBAL STATE
// ==============================
const state = {
  activeApp: 'finder',
  windows: {},
  windowOrder: [],
  highestZ: 10,
  notes: [
    { id: 1, title: 'Welcome Note', content: 'Welcome to macOS Web!\n\nThis is a browser-based macOS simulator. Try out all the apps and features.\n\n- Double-click desktop icons to open apps\n- Use the Dock to launch apps\n- Right-click for context menu\n- Click the Apple logo for system menu', date: 'Today' },
    { id: 2, title: 'Shopping List', content: 'Milk\nEggs\nBread\nApples\nCoffee', date: 'Yesterday' },
    { id: 3, title: 'Meeting Notes', content: 'Q2 Planning Meeting\n\n- Review targets\n- Budget discussion\n- Timeline update\n- Action items', date: 'Apr 24' }
  ],
  activeNoteId: 1,
  musicPlaying: false,
  musicTrack: 0,
  musicTracks: [
    { title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20' },
    { title: 'Shape of You', artist: 'Ed Sheeran', duration: '3:54' },
    { title: 'Bohemian Rhapsody', artist: 'Queen', duration: '5:55' },
    { title: 'Hotel California', artist: 'Eagles', duration: '6:30' },
    { title: 'Stairway to Heaven', artist: 'Led Zeppelin', duration: '8:02' },
    { title: 'Imagine', artist: 'John Lennon', duration: '3:03' },
    { title: 'Billie Jean', artist: 'Michael Jackson', duration: '4:54' },
    { title: 'Sweet Child O\' Mine', artist: 'Guns N\' Roses', duration: '5:56' }
  ],
  calcExpression: '',
  calcResult: '',
  terminalHistory: [],
  finderPath: ['Macintosh HD'],
  finderView: 'icon',
  finderFiles: {
    'Macintosh HD': [
      { name: 'Applications', type: 'folder', icon: '📁' },
      { name: 'Desktop', type: 'folder', icon: '📁' },
      { name: 'Documents', type: 'folder', icon: '📁' },
      { name: 'Downloads', type: 'folder', icon: '📁' },
      { name: 'Movies', type: 'folder', icon: '📁' },
      { name: 'Music', type: 'folder', icon: '📁' },
      { name: 'Pictures', type: 'folder', icon: '📁' }
    ],
    'Desktop': [
      { name: 'resume.pdf', type: 'file', icon: '📄' },
      { name: 'screenshot.png', type: 'file', icon: '🖼️' },
      { name: 'project_notes.txt', type: 'file', icon: '📝' },
      { name: 'readme.md', type: 'file', icon: '📄' }
    ],
    'Documents': [
      { name: 'Work', type: 'folder', icon: '📁' },
      { name: 'Personal', type: 'folder', icon: '📁' },
      { name: 'budget.xlsx', type: 'file', icon: '📊' },
      { name: 'presentation.key', type: 'file', icon: '📊' }
    ],
    'Downloads': [
      { name: 'photo.jpg', type: 'file', icon: '🖼️' },
      { name: 'installer.dmg', type: 'file', icon: '💿' },
      { name: 'archive.zip', type: 'file', icon: '🗜️' }
    ],
    'Applications': [
      { name: 'Safari.app', type: 'app', icon: '🧭' },
      { name: 'Notes.app', type: 'app', icon: '📝' },
      { name: 'Calculator.app', type: 'app', icon: '🔢' },
      { name: 'Terminal.app', type: 'app', icon: '⬛' },
      { name: 'Music.app', type: 'app', icon: '🎵' },
      { name: 'System Settings.app', type: 'app', icon: '⚙️' }
    ],
    'Movies': [],
    'Music': [
      { name: 'playlist.m3u', type: 'file', icon: '🎵' }
    ],
    'Pictures': [
      { name: 'wallpaper.png', type: 'file', icon: '🖼️' },
      { name: 'photo1.jpg', type: 'file', icon: '🖼️' },
      { name: 'photo2.jpg', type: 'file', icon: '🖼️' }
    ]
  },
  wallpaper: 0,
  wallpapers: [
    'linear-gradient(135deg, #1a1a3e 0%, #2d1b4e 20%, #4a2c6e 35%, #7b4fa0 50%, #c47ab0 70%, #f5a0b5 85%, #fdd4b8 100%)',
    'linear-gradient(135deg, #0d1b2a 0%, #1b2838 25%, #1a3a4a 50%, #2d6a8a 75%, #5b9ea6 100%)',
    'linear-gradient(135deg, #1a1a2e 0%, #16213e 30%, #0f3460 60%, #533483 100%)',
    'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    'linear-gradient(135deg, #2c1b18 0%, #3d2c1e 30%, #5c3a2e 60%, #8b5e3c 100%)'
  ]
};

// Cache references
let openMenus = [];

// ==============================
// BOOT SEQUENCE
// ==============================
function bootSequence() {
  const bootScreen = document.getElementById('boot-screen');
  const progressFill = document.querySelector('.boot-progress-fill');
  const loadingText = document.querySelector('.boot-loading-text');

  const steps = [
    { pct: 30, text: 'Loading kernel...', delay: 400 },
    { pct: 55, text: 'Starting services...', delay: 500 },
    { pct: 75, text: 'Initializing desktop...', delay: 400 },
    { pct: 92, text: 'Launching Finder...', delay: 300 },
    { pct: 100, text: 'Welcome to macOS Web', delay: 300 }
  ];

  let i = 0;
  function next() {
    if (i >= steps.length) {
      setTimeout(() => {
        bootScreen.classList.add('hidden');
        setTimeout(() => { bootScreen.remove(); startDesktop(); }, 600);
      }, 400);
      return;
    }
    const s = steps[i];
    progressFill.style.width = s.pct + '%';
    loadingText.textContent = s.text;
    i++;
    setTimeout(next, s.delay);
  }
  next();
}

function startDesktop() {
  updateClock();
  setInterval(updateClock, 10000);
  positionDesktopIcons();
  initMenuBar();
  initDock();
  setupGlobalListeners();
  updateDockIndicators();
}

// ==============================
// CLOCK
// ==============================
function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const mins = now.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  document.getElementById('menubar-time').textContent = `${h}:${mins} ${ampm}`;

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  document.getElementById('menubar-date').textContent = `${days[now.getDay()]} ${months[now.getMonth()]} ${now.getDate()}`;
}

// ==============================
// DESKTOP ICONS
// ==============================
function positionDesktopIcons() {
  // Already positioned via CSS, but allows for dynamic repositioning
}

// ==============================
// WINDOW MANAGEMENT
// ==============================
function openApp(appId) {
  // If already open, focus it
  if (state.windows[appId]) {
    focusWindow(appId);
    return;
  }

  state.activeApp = appId;
  document.getElementById('menubar-app-name').textContent = getAppName(appId);

  const win = createWindow(appId);
  state.windows[appId] = win;
  state.windowOrder.push(appId);
  state.highestZ += 1;
  win.style.zIndex = state.highestZ;

  document.getElementById('windows-container').appendChild(win);
  positionWindow(win, appId);
  buildAppContent(win, appId);
  makeDraggable(win);
  makeResizable(win);
  updateDockIndicators();

  // Special case: finder opens by default
  if (appId === 'finder') {
    renderFinder();
  }
}

function getAppName(appId) {
  const names = {
    finder: 'Finder', safari: 'Safari', notes: 'Notes',
    calculator: 'Calculator', terminal: 'Terminal', music: 'Music',
    settings: 'System Settings', calendar: 'Calendar', weather: 'Weather'
  };
  return names[appId] || appId;
}

function createWindow(appId) {
  const win = document.createElement('div');
  win.className = 'window';
  win.setAttribute('data-app', appId);
  win.innerHTML = `
    <div class="window-titlebar" data-window="${appId}">
      <div class="traffic-lights">
        <button class="traffic-light tl-close" title="Close"></button>
        <button class="traffic-light tl-minimize" title="Minimize"></button>
        <button class="traffic-light tl-maximize" title="Maximize"></button>
      </div>
      <div class="window-title-text">${getAppName(appId)}</div>
    </div>
    <div class="window-content" id="content-${appId}"></div>
  `;

  // Traffic light events
  win.querySelector('.tl-close').addEventListener('click', (e) => { e.stopPropagation(); closeApp(appId); });
  win.querySelector('.tl-minimize').addEventListener('click', (e) => { e.stopPropagation(); minimizeApp(appId); });
  win.querySelector('.tl-maximize').addEventListener('click', (e) => { e.stopPropagation(); maximizeApp(appId); });

  // Focus on mousedown
  win.addEventListener('mousedown', () => focusWindow(appId));

  return win;
}

let windowCascadeOffset = 0;
function positionWindow(win, appId) {
  const positions = {
    finder: { top: 50, left: 80, width: 750, height: 480 },
    safari: { top: 56, left: 110, width: 800, height: 500 },
    notes: { top: 62, left: 140, width: 650, height: 420 },
    calculator: { top: 80, left: 540, width: 260, height: 400 },
    terminal: { top: 70, left: 180, width: 620, height: 380 },
    music: { top: 68, left: 160, width: 600, height: 420 },
    settings: { top: 50, left: 130, width: 680, height: 460 },
    calendar: { top: 60, left: 600, width: 340, height: 380 },
    weather: { top: 55, left: 620, width: 360, height: 420 }
  };

  const pos = positions[appId] || { top: 100, left: 200, width: 500, height: 350 };
  const cascade = windowCascadeOffset * 25;
  windowCascadeOffset = (windowCascadeOffset + 1) % 10;
  win.style.top = (pos.top + cascade) + 'px';
  win.style.left = (pos.left + cascade) + 'px';
  win.style.width = pos.width + 'px';
  win.style.height = pos.height + 'px';
}

function focusWindow(appId) {
  if (!state.windows[appId]) return;
  state.activeApp = appId;
  document.getElementById('menubar-app-name').textContent = getAppName(appId);

  // Increase z-index
  state.highestZ += 1;
  state.windows[appId].style.zIndex = state.highestZ;

  // Update active/inactive state
  Object.keys(state.windows).forEach(id => {
    state.windows[id].classList.toggle('inactive', id !== appId);
  });

  updateDockIndicators();
}

function closeApp(appId) {
  const win = state.windows[appId];
  if (!win) return;
  win.style.opacity = '0';
  win.style.transform = 'scale(0.9)';
  win.style.transition = 'opacity 0.15s, transform 0.15s';
  setTimeout(() => {
    win.remove();
    delete state.windows[appId];
    state.windowOrder = state.windowOrder.filter(id => id !== appId);
    if (state.activeApp === appId) {
      state.activeApp = 'finder';
      document.getElementById('menubar-app-name').textContent = 'Finder';
    }
    updateDockIndicators();
  }, 150);
}

function minimizeApp(appId) {
  const win = state.windows[appId];
  if (!win) return;
  win.classList.add('minimizing');
  setTimeout(() => {
    win.style.display = 'none';
    win.classList.remove('minimizing');
  }, 350);
}

function maximizeApp(appId) {
  const win = state.windows[appId];
  if (!win) return;
  const desktop = document.getElementById('desktop');
  if (win.classList.contains('maximized')) {
    win.classList.remove('maximized');
    win.style.top = '50px';
    win.style.left = '100px';
    win.style.width = '500px';
    win.style.height = '350px';
  } else {
    win.classList.add('maximized');
    // Store original position for restoration
    win.dataset.origTop = win.style.top;
    win.dataset.origLeft = win.style.left;
    win.dataset.origWidth = win.style.width;
    win.dataset.origHeight = win.style.height;
  }
}

// ==============================
// DRAG
// ==============================
function makeDraggable(win) {
  const titlebar = win.querySelector('.window-titlebar');
  let isDragging = false;
  let startX, startY, origLeft, origTop;

  titlebar.addEventListener('mousedown', (e) => {
    if (e.target.closest('.traffic-light')) return;
    if (win.classList.contains('maximized')) return;
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origLeft = win.offsetLeft;
    origTop = win.offsetTop;
    document.body.style.cursor = 'grabbing';
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    win.style.left = Math.max(0, Math.min(origLeft + dx, window.innerWidth - 200)) + 'px';
    win.style.top = Math.max(25, Math.min(origTop + dy, window.innerHeight - 60)) + 'px';
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    document.body.style.cursor = '';
  });
}

// ==============================
// RESIZE
// ==============================
function makeResizable(win) {
  let isResizing = false;
  let direction = '';
  let startX, startY, startW, startH, startL, startT;

  win.addEventListener('mousedown', (e) => {
    if (e.target !== win) return;
    if (win.classList.contains('maximized')) return;
    const rect = win.getBoundingClientRect();
    const edge = 8;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    direction = '';
    if (x > rect.width - edge) direction += 'e';
    if (x < edge) direction += 'w';
    if (y > rect.height - edge) direction += 's';
    if (y < edge) direction += 'n';

    if (direction) {
      isResizing = true;
      startX = e.clientX;
      startY = e.clientY;
      startW = rect.width;
      startH = rect.height;
      startL = rect.left;
      startT = rect.top;
      e.preventDefault();
      e.stopPropagation();
    }
  });

  document.addEventListener('mousemove', (e) => {
    if (!isResizing) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (direction.includes('e')) win.style.width = Math.max(280, startW + dx) + 'px';
    if (direction.includes('s')) win.style.height = Math.max(200, startH + dy) + 'px';
    if (direction.includes('w')) { win.style.width = Math.max(280, startW - dx) + 'px'; win.style.left = (startL + dx) + 'px'; }
    if (direction.includes('n')) { win.style.height = Math.max(200, startH - dy) + 'px'; win.style.top = (startT + dy) + 'px'; }
  });

  document.addEventListener('mouseup', () => { isResizing = false; });

  // Update cursor on edge hover
  win.addEventListener('mousemove', (e) => {
    if (isResizing) return;
    if (win.classList.contains('maximized')) { win.style.cursor = ''; return; }
    const rect = win.getBoundingClientRect();
    const edge = 8;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    let c = '';
    if (x > rect.width - edge && y > rect.height - edge) c = 'nwse-resize';
    else if (x < edge && y > rect.height - edge) c = 'nesw-resize';
    else if (x > rect.width - edge && y < edge) c = 'nesw-resize';
    else if (x < edge && y < edge) c = 'nwse-resize';
    else if (x > rect.width - edge) c = 'ew-resize';
    else if (x < edge) c = 'ew-resize';
    else if (y > rect.height - edge) c = 'ns-resize';
    else if (y < edge) c = 'ns-resize';
    win.style.cursor = c || '';
  });
}

// ==============================
// DOCK
// ==============================
function initDock() {
  // Dock items already have onclick handlers in HTML
}

function updateDockIndicators() {
  document.querySelectorAll('.dock-indicator').forEach(ind => {
    const app = ind.parentElement.dataset.app;
    if (state.windows[app]) {
      ind.classList.add('visible');
      if (app === state.activeApp) ind.style.background = 'rgba(0,0,0,0.7)';
      else ind.style.background = 'rgba(0,0,0,0.35)';
    } else {
      ind.classList.remove('visible');
    }
  });
}

// ==============================
// MENU BAR
// ==============================
function initMenuBar() {
  const appleBtn = document.getElementById('apple-menu-btn');
  const appleMenu = document.getElementById('apple-menu');

  appleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu(appleMenu, appleBtn);
  });

  // Other menu bar menus
  document.querySelectorAll('.menubar-menu').forEach(menu => {
    const menuId = 'menu-' + menu.dataset.menu;
    const dropdown = document.getElementById(menuId);
    if (!dropdown) return;

    menu.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu(dropdown, menu);
    });

    menu.addEventListener('mouseenter', () => {
      // Open this menu if another menu is already open
      const anyOpen = document.querySelector('.menu-dropdown.visible');
      if (anyOpen) {
        closeAllMenus();
        dropdown.classList.add('visible');
        menu.classList.add('active');
        positionMenu(dropdown, menu);
      }
    });
  });

  // Control Center
  document.getElementById('control-center-btn').addEventListener('click', toggleControlCenter);
  // Notification Center
  document.getElementById('notification-btn').addEventListener('click', toggleNotificationCenter);

  // Close menus on click elsewhere
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.menu-dropdown') && !e.target.closest('.menubar-menu') && !e.target.closest('#apple-menu-btn')) {
      closeAllMenus();
    }
  });
}

function toggleMenu(menu, anchor) {
  const isVisible = menu.classList.contains('visible');
  closeAllMenus();
  if (!isVisible) {
    menu.classList.add('visible');
    anchor.classList.add('active');
    positionMenu(menu, anchor);
  }
}

function positionMenu(menu, anchor) {
  const rect = anchor.getBoundingClientRect();
  menu.style.top = rect.bottom + 'px';
  menu.style.left = rect.left + 'px';
}

function closeAllMenus() {
  document.querySelectorAll('.menu-dropdown.visible').forEach(m => m.classList.remove('visible'));
  document.querySelectorAll('.menubar-menu.active').forEach(m => m.classList.remove('active'));
}

// ==============================
// APP CONTENT BUILDERS
// ==============================
function buildAppContent(win, appId) {
  const content = win.querySelector(`#content-${appId}`);
  content.innerHTML = '';

  switch (appId) {
    case 'finder': buildFinder(content, win); break;
    case 'safari': buildSafari(content, win); break;
    case 'notes': buildNotes(content); break;
    case 'calculator': buildCalculator(content); break;
    case 'terminal': buildTerminal(content); break;
    case 'music': buildMusic(content); break;
    case 'settings': buildSettings(content); break;
    case 'calendar': buildCalendar(content); break;
    case 'weather': buildWeather(content); break;
  }
}

// ---- FINDER ----
function buildFinder(content, win) {
  content.innerHTML = `
    <div class="finder-container">
      <div class="finder-sidebar" id="finder-sidebar">
        <div class="finder-sidebar-section">Favorites</div>
        <div class="finder-sidebar-item active" data-path="Macintosh HD">
          <span>💻</span><span>Macintosh HD</span>
        </div>
        <div class="finder-sidebar-item" data-path="Desktop">
          <span>🖥️</span><span>Desktop</span>
        </div>
        <div class="finder-sidebar-item" data-path="Documents">
          <span>📁</span><span>Documents</span>
        </div>
        <div class="finder-sidebar-item" data-path="Downloads">
          <span>⬇️</span><span>Downloads</span>
        </div>
        <div class="finder-sidebar-section">iCloud</div>
        <div class="finder-sidebar-item" data-path="Desktop">
          <span>☁️</span><span>iCloud Drive</span>
        </div>
        <div class="finder-sidebar-section">Locations</div>
        <div class="finder-sidebar-item" data-path="Macintosh HD">
          <span>💻</span><span>Macintosh HD</span>
        </div>
      </div>
      <div class="finder-main">
        <div class="finder-toolbar">
          <button class="finder-nav-btn" id="finder-back" disabled>◀</button>
          <button class="finder-nav-btn" id="finder-fwd" disabled>▶</button>
          <div class="finder-path" id="finder-path">Macintosh HD</div>
          <div class="finder-view-btns">
            <button class="finder-view-btn active" data-view="icon" title="Icons">▦</button>
            <button class="finder-view-btn" data-view="list" title="List">☰</button>
          </div>
        </div>
        <div class="finder-files" id="finder-files"></div>
      </div>
    </div>
  `;
  renderFinder();
  initFinderEvents(win);
}

function renderFinder() {
  const path = state.finderPath[state.finderPath.length - 1];
  const files = state.finderFiles[path] || [];
  const container = document.getElementById('finder-files');
  const pathDisplay = document.getElementById('finder-path');
  if (!container || !pathDisplay) return;

  pathDisplay.textContent = state.finderPath.join(' > ');

  container.innerHTML = '';

  if (state.finderPath.length > 1) {
    const backItem = document.createElement('div');
    backItem.className = state.finderView === 'list' ? 'finder-file list-item' : 'finder-file';
    backItem.innerHTML = `<div class="finder-file-icon" style="font-size:${state.finderView === 'list' ? '20px' : '32px'}">↩</div><span class="finder-file-name">..</span>`;
    backItem.addEventListener('dblclick', () => {
      state.finderPath.pop();
      renderFinder();
    });
    container.appendChild(backItem);
  }

  files.forEach((file, idx) => {
    const item = document.createElement('div');
    item.className = state.finderView === 'list' ? 'finder-file list-item' : 'finder-file';
    item.innerHTML = `
      <div class="finder-file-icon" style="font-size:${state.finderView === 'list' ? '20px' : '32px'}">${file.icon}</div>
      <span class="finder-file-name">${file.name}</span>
    `;
    if (file.type === 'folder') {
      item.addEventListener('dblclick', () => {
        state.finderPath.push(file.name);
        renderFinder();
        updateFinderSidebar(file.name);
      });
    }
    if (file.type === 'app') {
      item.addEventListener('dblclick', () => {
        const appId = file.name.replace('.app', '').toLowerCase().replace(' ', '');
        const appMap = { 'safari': 'safari', 'notes': 'notes', 'calculator': 'calculator', 'terminal': 'terminal', 'music': 'music', 'systemsettings': 'settings' };
        openApp(appMap[appId] || appId);
      });
    }
    item.addEventListener('click', () => {
      container.querySelectorAll('.finder-file.selected').forEach(el => el.classList.remove('selected'));
      item.classList.add('selected');
    });
    container.appendChild(item);
  });
}

function updateFinderSidebar(name) {
  const sidebar = document.getElementById('finder-sidebar');
  if (!sidebar) return;
  sidebar.querySelectorAll('.finder-sidebar-item').forEach(item => {
    item.classList.toggle('active', item.dataset.path === name);
  });
}

function initFinderEvents() {
  const sidebar = document.getElementById('finder-sidebar');
  if (!sidebar) return;
  sidebar.querySelectorAll('.finder-sidebar-item').forEach(item => {
    item.addEventListener('click', () => {
      sidebar.querySelectorAll('.finder-sidebar-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      state.finderPath = [item.dataset.path];
      renderFinder();
    });
  });

  const viewBtns = document.querySelectorAll('.finder-view-btn');
  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.finderView = btn.dataset.view;
      const filesContainer = document.getElementById('finder-files');
      if (filesContainer) filesContainer.className = 'finder-files' + (state.finderView === 'list' ? ' list-view' : '');
      renderFinder();
    });
  });

  // Back/forward buttons
  document.getElementById('finder-back')?.addEventListener('click', () => {
    if (state.finderPath.length > 1) { state.finderPath.pop(); renderFinder(); }
  });
}

// ---- SAFARI ----
function buildSafari(content) {
  content.innerHTML = `
    <div style="display:flex;flex-direction:column;height:100%;">
      <div class="safari-toolbar">
        <button class="safari-nav-btn saf-back">◀</button>
        <button class="safari-nav-btn saf-fwd">▶</button>
        <div class="safari-url-bar">
          <span style="color:#999">🔒</span>
          <input type="text" id="safari-url" value="https://www.wikipedia.org" placeholder="Search or enter website name">
          <button class="safari-nav-btn" id="safari-go" style="font-size:12px;font-weight:700;color:#007AFF;">Go</button>
        </div>
        <button class="safari-nav-btn saf-refresh" title="Refresh">↻</button>
      </div>
      <iframe class="safari-iframe" id="safari-iframe" src="https://www.wikipedia.org" sandbox="allow-same-origin allow-scripts allow-popups allow-forms"></iframe>
    </div>
  `;

  const urlInput = document.getElementById('safari-url');
  const iframe = document.getElementById('safari-iframe');

  function navigate() {
    let url = urlInput.value.trim();
    if (!url.includes('.')) url = 'https://www.google.com/search?q=' + encodeURIComponent(url);
    if (!url.startsWith('http')) url = 'https://' + url;
    iframe.src = url;
  }

  document.getElementById('safari-go')?.addEventListener('click', navigate);
  urlInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') navigate(); });
}

// ---- NOTES ----
function buildNotes(content) {
  content.innerHTML = `
    <div class="notes-container">
      <div class="notes-sidebar" id="notes-sidebar">
        <button class="notes-new-btn" id="notes-new">+ New Note</button>
        <div id="notes-list"></div>
      </div>
      <div class="notes-editor">
        <div class="notes-toolbar">
          <button class="notes-tool-btn" data-style="bold"><b>B</b></button>
          <button class="notes-tool-btn" data-style="italic"><i>I</i></button>
          <button class="notes-tool-btn" data-style="underline"><u>U</u></button>
        </div>
        <textarea class="notes-textarea" id="notes-textarea" placeholder="Start writing..."></textarea>
      </div>
    </div>
  `;

  renderNotesList();
  loadNote(state.activeNoteId);

  document.getElementById('notes-new')?.addEventListener('click', () => {
    const newNote = { id: Date.now(), title: 'New Note', content: '', date: 'Now' };
    state.notes.unshift(newNote);
    state.activeNoteId = newNote.id;
    renderNotesList();
    loadNote(state.activeNoteId);
  });

  document.getElementById('notes-textarea')?.addEventListener('input', (e) => {
    const note = state.notes.find(n => n.id === state.activeNoteId);
    if (note) {
      note.content = e.target.value;
      note.title = e.target.value.split('\n')[0] || 'New Note';
      note.date = 'Now';
      renderNotesList();
    }
  });
}

function renderNotesList() {
  const list = document.getElementById('notes-list');
  if (!list) return;
  list.innerHTML = state.notes.map(n => `
    <div class="notes-list-item ${n.id === state.activeNoteId ? 'active' : ''}" data-id="${n.id}">
      <div class="notes-list-title">${n.title}</div>
      <div class="notes-list-preview">${n.content.split('\n')[1] || ''}</div>
      <div class="notes-list-date">${n.date}</div>
    </div>
  `).join('');

  list.querySelectorAll('.notes-list-item').forEach(item => {
    item.addEventListener('click', () => {
      state.activeNoteId = parseInt(item.dataset.id);
      loadNote(state.activeNoteId);
      renderNotesList();
    });
  });
}

function loadNote(id) {
  const note = state.notes.find(n => n.id === id);
  const textarea = document.getElementById('notes-textarea');
  if (note && textarea) textarea.value = note.content;
}

// ---- CALCULATOR ----
function buildCalculator(content) {
  content.innerHTML = `
    <div class="calc-container">
      <div class="calc-display" id="calc-display">0</div>
      <div class="calc-grid" id="calc-grid">
        <button class="calc-btn function" data-action="clear">AC</button>
        <button class="calc-btn function" data-action="sign">±</button>
        <button class="calc-btn function" data-action="percent">%</button>
        <button class="calc-btn operator" data-action="operator" data-value="/">÷</button>
        <button class="calc-btn" data-action="digit" data-value="7">7</button>
        <button class="calc-btn" data-action="digit" data-value="8">8</button>
        <button class="calc-btn" data-action="digit" data-value="9">9</button>
        <button class="calc-btn operator" data-action="operator" data-value="*">×</button>
        <button class="calc-btn" data-action="digit" data-value="4">4</button>
        <button class="calc-btn" data-action="digit" data-value="5">5</button>
        <button class="calc-btn" data-action="digit" data-value="6">6</button>
        <button class="calc-btn operator" data-action="operator" data-value="-">−</button>
        <button class="calc-btn" data-action="digit" data-value="1">1</button>
        <button class="calc-btn" data-action="digit" data-value="2">2</button>
        <button class="calc-btn" data-action="digit" data-value="3">3</button>
        <button class="calc-btn operator" data-action="operator" data-value="+">+</button>
        <button class="calc-btn zero" data-action="digit" data-value="0">0</button>
        <button class="calc-btn" data-action="digit" data-value=".">.</button>
        <button class="calc-btn equals" data-action="equals">=</button>
      </div>
    </div>
  `;

  const display = document.getElementById('calc-display');
  document.getElementById('calc-grid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.calc-btn');
    if (!btn) return;
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === 'clear') {
      state.calcExpression = ''; state.calcResult = ''; display.textContent = '0';
    } else if (action === 'sign') {
      if (state.calcResult || state.calcExpression) {
        const num = parseFloat(state.calcResult || state.calcExpression);
        state.calcExpression = String(-num);
        state.calcResult = '';
        display.textContent = state.calcExpression;
      }
    } else if (action === 'percent') {
      if (state.calcResult || state.calcExpression) {
        const num = parseFloat(state.calcResult || state.calcExpression);
        state.calcExpression = String(num / 100);
        state.calcResult = '';
        display.textContent = state.calcExpression;
      }
    } else if (action === 'operator') {
      if (state.calcResult) {
        state.calcExpression = state.calcResult + value;
        state.calcResult = '';
      } else {
        state.calcExpression += value;
      }
      display.textContent = state.calcExpression;
    } else if (action === 'digit') {
      if (state.calcResult) { state.calcExpression = ''; state.calcResult = ''; }
      state.calcExpression += value;
      display.textContent = state.calcExpression;
    } else if (action === 'equals') {
      try {
        const result = eval(state.calcExpression);
        state.calcResult = String(result);
        display.textContent = state.calcResult;
      } catch(e) {
        display.textContent = 'Error';
        state.calcExpression = '';
        state.calcResult = '';
      }
    }
  });
}

// ---- TERMINAL ----
function buildTerminal(content) {
  content.innerHTML = `
    <div class="terminal-container" id="terminal-body">
      <div class="term-output" id="term-output"></div>
      <div class="terminal-input-line">
        <span id="term-prompt">macos:~ user$ </span>
        <input type="text" id="term-input" autofocus>
      </div>
    </div>
  `;
  const output = document.getElementById('term-output');
  output.innerHTML = `macOS Web Terminal — Type "help" for available commands.<br><br>`;

  const input = document.getElementById('term-input');
  const body = document.getElementById('terminal-body');

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = input.value.trim();
      const prompt = document.getElementById('term-prompt').textContent;
      output.innerHTML += `<div>${prompt}${cmd}</div>`;
      executeTerminal(cmd, output);
      input.value = '';
    }
  });

  // Focus input on click
  body.addEventListener('click', () => input.focus());
}

function executeTerminal(cmd, output) {
  const parts = cmd.split(/\s+/);
  const command = parts[0].toLowerCase();
  const args = parts.slice(1);
  let result = '';

  switch (command) {
    case 'help':
      result = `Available commands:
  help      - Show this help
  ls        - List directory contents
  pwd       - Print working directory
  whoami    - Display current user
  date      - Show current date/time
  echo      - Display text
  clear     - Clear terminal
  neofetch  - System information
  cal       - Display calendar
  uptime    - Show system uptime
  uname     - System info
  df        - Disk usage
  ps        - Process list
  history   - Command history
  exit      - Close terminal`;
      break;
    case 'ls':
      result = `Desktop    Documents  Downloads  Movies  Music  Pictures  Public`;
      break;
    case 'pwd':
      result = `/Users/user`;
      break;
    case 'whoami':
      result = `user`;
      break;
    case 'date':
      result = new Date().toString();
      break;
    case 'echo':
      result = args.join(' ');
      break;
    case 'clear':
      output.innerHTML = '';
      return;
    case 'neofetch':
      result = `                    -` + '`'.repeat(3) + `
                   .o+\`                   user@macOS-Web
                  \`ooo/                   --------------------
                 \`+oooo:                  OS: macOS Web 15.0
                \`+oooooo:                 Kernel: WebKit
                -+oooooo+:                Shell: web-term 1.0
              \`/:-:++oooo+:               Resolution: 1920x1080
             \`/++++/+++++++:              RAM: 8192MB / 16384MB
            \`/++++++++++++++:             CPU: Apple M4 Pro
           \`/+++o` + '`'.repeat(3) + `oooooooo/             Disk: 256GB / 512GB
          \`./ooosssso++osssssso+\`
         \`.oossssso-\`\`\`\`/ossssss+\`
        -osssssso.      :ssssssso.
       :osssssss/        osssso+++.
      /ossssssss/        +ssssooo/-
    \`/ossssso+/:-        -:/+osssso+-
   \`+sso+:-\`                 \`.-/+oso:
  \`++:.                           \`-/+/
  .\`                                 \`/`;
      break;
    case 'uname':
      result = args.includes('-a') ? `Darwin macOS-Web 24.0.0 WebKit Kernel x86_64` : `macOS-Web`;
      break;
    case 'uptime':
      const up = Math.floor((Date.now() - performance.timeOrigin) / 1000);
      const h = Math.floor(up / 3600); const m = Math.floor((up % 3600) / 60);
      result = `up ${h > 0 ? h + ' hours, ' : ''}${m} minutes`;
      break;
    case 'cal':
      result = generateCalendar();
      break;
    case 'df':
      result = `Filesystem   Size   Used  Avail Use% Mounted on
/dev/disk0   512G   256G   256G   50% /`;
      break;
    case 'ps':
      result = `PID TTY   TIME CMD
  1 ??   0:00.01 kernel_task
 42 ??   0:00.05 WindowServer
 89 ??   0:00.02 Finder
 91 ??   0:00.01 Safari
 95 ??   0:00.00 Terminal`;
      break;
    case 'history':
      result = `  1  ls
  2  pwd
  3  whoami
  4  neofetch
  5  history`;
      break;
    case 'exit':
      result = 'logout';
      setTimeout(() => closeApp('terminal'), 500);
      break;
    case '':
      break;
    default:
      result = `zsh: command not found: ${command}`;
  }
  if (result) output.innerHTML += `<div style="white-space:pre-wrap">${result}</div>`;
  output.scrollTop = output.scrollHeight;
}

function generateCalendar() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  let cal = `    ${monthNames[m]} ${y}\nSu Mo Tu We Th Fr Sa\n`;
  let line = '   '.repeat(firstDay);
  for (let d = 1; d <= daysInMonth; d++) {
    const dayStr = d === now.getDate() ? `[${String(d).padStart(2)}]` : String(d).padStart(2);
    line += dayStr + ' ';
    if ((d + firstDay) % 7 === 0) { cal += line + '\n'; line = ''; }
  }
  if (line.trim()) cal += line;
  return cal;
}

// ---- MUSIC ----
function buildMusic(content) {
  content.innerHTML = `
    <div class="music-container">
      <div class="music-header">
        <div>🎵</div>
        <div>
          <small>PLAYLIST</small>
          <h2>Favorites Mix</h2>
          <small>${state.musicTracks.length} songs</small>
        </div>
      </div>
      <div class="music-toolbar">
        <button class="music-play-btn" id="music-play">▶</button>
      </div>
      <div class="music-list" id="music-list">
        ${state.musicTracks.map((t, i) => `
          <div class="music-track ${i === state.musicTrack ? 'active' : ''}" data-track="${i}">
            <span class="music-track-num">${i + 1}</span>
            <div class="music-track-info">
              <div class="music-track-title">${t.title}</div>
              <div class="music-track-artist">${t.artist}</div>
            </div>
            <span class="music-track-duration">${t.duration}</span>
          </div>
        `).join('')}
      </div>
      <div class="music-now-playing">
        <div class="music-np-info">
          <div class="music-np-title" id="music-np-title">${state.musicTracks[state.musicTrack].title}</div>
          <div class="music-np-artist" id="music-np-artist">${state.musicTracks[state.musicTrack].artist}</div>
        </div>
        <div class="music-np-controls">
          <button class="music-np-btn" id="music-prev">⏮</button>
          <button class="music-np-btn" id="music-np-play">▶</button>
          <button class="music-np-btn" id="music-next">⏭</button>
        </div>
      </div>
    </div>
  `;

  const playBtn = document.getElementById('music-np-play');
  const mainPlay = document.getElementById('music-play');

  function updatePlayBtn() {
    const icon = state.musicPlaying ? '⏸' : '▶';
    if (playBtn) playBtn.textContent = icon;
    if (mainPlay) mainPlay.textContent = icon;
  }

  function selectTrack(idx) {
    state.musicTrack = idx;
    state.musicPlaying = true;
    updateNowPlaying();
    updateTrackList();
    updatePlayBtn();
  }

  function updateNowPlaying() {
    const t = state.musicTracks[state.musicTrack];
    const titleEl = document.getElementById('music-np-title');
    const artistEl = document.getElementById('music-np-artist');
    if (titleEl) titleEl.textContent = t.title;
    if (artistEl) artistEl.textContent = t.artist;
  }

  function updateTrackList() {
    document.querySelectorAll('.music-track').forEach((el, i) => {
      el.classList.toggle('active', i === state.musicTrack);
    });
  }

  playBtn?.addEventListener('click', () => { state.musicPlaying = !state.musicPlaying; updatePlayBtn(); });
  mainPlay?.addEventListener('click', () => { state.musicPlaying = !state.musicPlaying; updatePlayBtn(); });

  document.getElementById('music-prev')?.addEventListener('click', () => {
    state.musicTrack = (state.musicTrack - 1 + state.musicTracks.length) % state.musicTracks.length;
    updateNowPlaying(); updateTrackList();
  });
  document.getElementById('music-next')?.addEventListener('click', () => {
    state.musicTrack = (state.musicTrack + 1) % state.musicTracks.length;
    updateNowPlaying(); updateTrackList();
  });

  document.querySelectorAll('.music-track').forEach(track => {
    track.addEventListener('click', () => selectTrack(parseInt(track.dataset.track)));
    track.addEventListener('dblclick', () => selectTrack(parseInt(track.dataset.track)));
  });
}

// ---- SETTINGS ----
function buildSettings(content) {
  content.innerHTML = `
    <div class="settings-container">
      <div class="settings-sidebar" id="settings-sidebar">
        <input class="settings-search" type="text" placeholder="Search settings">
        <div class="settings-sidebar-item active" data-section="general"><span>⚙️</span> General</div>
        <div class="settings-sidebar-item" data-section="appearance"><span>🎨</span> Appearance</div>
        <div class="settings-sidebar-item" data-section="desktop"><span>🖥️</span> Desktop & Dock</div>
        <div class="settings-sidebar-item" data-section="wifi"><span>📶</span> Wi-Fi</div>
        <div class="settings-sidebar-item" data-section="bluetooth"><span>🔵</span> Bluetooth</div>
        <div class="settings-sidebar-item" data-section="sound"><span>🔊</span> Sound</div>
        <div class="settings-sidebar-item" data-section="battery"><span>🔋</span> Battery</div>
      </div>
      <div class="settings-main" id="settings-main"></div>
    </div>
  `;

  showSettingsSection('general');

  document.getElementById('settings-sidebar')?.querySelectorAll('.settings-sidebar-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.settings-sidebar-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      showSettingsSection(item.dataset.section);
    });
  });
}

function showSettingsSection(section) {
  const main = document.getElementById('settings-main');
  if (!main) return;

  const sections = {
    general: {
      title: 'General',
      content: `
        <div class="settings-group">
          <div class="settings-row"><span>About</span><span style="color:#999;">macOS Web 15.0</span></div>
          <div class="settings-row"><span>Software Update</span><span style="color:#999;">Up to date →</span></div>
          <div class="settings-row"><span>Storage</span><span style="color:#999;">256 GB of 512 GB used →</span></div>
        </div>
        <div class="settings-group">
          <div class="settings-row"><span>Default web browser</span><span style="color:#999;">Safari</span></div>
          <div class="settings-row"><span>Language & Region</span><span style="color:#999;">English →</span></div>
          <div class="settings-row"><span>Date & Time</span><span style="color:#999;">Auto →</span></div>
        </div>
        <div class="settings-group">
          <div class="settings-row"><span>Auto-hide menu bar</span><label class="switch"><input type="checkbox"><span class="slider"></span></label></div>
          <div class="settings-row"><span>Close windows when quitting</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>
        </div>
      `
    },
    appearance: {
      title: 'Appearance',
      content: `
        <div class="settings-group">
          <div class="settings-row"><span>Appearance</span><span style="color:#999;">Light</span></div>
          <div class="settings-row"><span>Accent color</span><span style="color:#007AFF;">🔵 Blue</span></div>
          <div class="settings-row"><span>Highlight color</span><span style="color:#007AFF;">🔵 Blue</span></div>
        </div>
        <div class="settings-group">
          <div class="settings-row"><span>Show scroll bars</span><span style="color:#999;">Automatically</span></div>
          <div class="settings-row"><span>Click in scroll bar to</span><span style="color:#999;">Jump to spot</span></div>
          <div class="settings-row"><span>Default web browser</span><span style="color:#999;">Safari</span></div>
        </div>
      `
    },
    desktop: {
      title: 'Desktop & Dock',
      content: `
        <div class="settings-group">
          <div class="settings-row"><span>Wallpaper</span><button onclick="changeWallpaper()" style="background:#007AFF;color:#fff;border:none;padding:4px 12px;border-radius:5px;cursor:pointer;">Change</button></div>
          <div class="settings-row"><span>Show desktop icons</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>
          <div class="settings-row"><span>Stage Manager</span><label class="switch"><input type="checkbox"><span class="slider"></span></label></div>
        </div>
        <div class="settings-group">
          <div class="settings-row"><span>Dock size</span><input type="range" style="width:120px" min="30" max="80" value="44"></div>
          <div class="settings-row"><span>Magnification</span><label class="switch"><input type="checkbox"><span class="slider"></span></label></div>
          <div class="settings-row"><span>Position on screen</span><span style="color:#999;">Bottom</span></div>
          <div class="settings-row"><span>Auto-hide Dock</span><label class="switch"><input type="checkbox"><span class="slider"></span></label></div>
          <div class="settings-row"><span>Animate opening apps</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>
        </div>
      `
    },
    wifi: {
      title: 'Wi-Fi',
      content: `
        <div class="settings-group">
          <div class="settings-row"><span>Wi-Fi</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>
          <div class="settings-row"><span>HomeNetwork</span><span style="color:#34C759;">Connected ✓</span></div>
          <div class="settings-row"><span>Guest Network</span><span style="color:#999;">🔒</span></div>
          <div class="settings-row"><span>Office Wi-Fi</span><span style="color:#999;">🔒</span></div>
        </div>
        <div class="settings-group">
          <div class="settings-row"><span>Ask to join networks</span><label class="switch"><input type="checkbox"><span class="slider"></span></label></div>
          <div class="settings-row"><span>Ask to join hotspots</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>
        </div>
      `
    },
    bluetooth: {
      title: 'Bluetooth',
      content: `
        <div class="settings-group">
          <div class="settings-row"><span>Bluetooth</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>
          <div class="settings-row"><span>AirPods Pro</span><span style="color:#34C759;">Connected</span></div>
          <div class="settings-row"><span>Magic Mouse</span><span style="color:#34C759;">Connected</span></div>
          <div class="settings-row"><span>Magic Keyboard</span><span style="color:#34C759;">Connected</span></div>
        </div>
      `
    },
    sound: {
      title: 'Sound',
      content: `
        <div class="settings-group">
          <div class="settings-row"><span>Output volume</span><input type="range" style="width:120px" value="75"></div>
          <div class="settings-row"><span>Alert volume</span><input type="range" style="width:120px" value="50"></div>
          <div class="settings-row"><span>Play sound on startup</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>
          <div class="settings-row"><span>Play feedback when volume changed</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>
        </div>
      `
    },
    battery: {
      title: 'Battery',
      content: `
        <div class="settings-group">
          <div class="settings-row"><span>Battery Level</span><span>100% 🔋</span></div>
          <div class="settings-row"><span>Power Source</span><span>Power Adapter</span></div>
          <div class="settings-row"><span>Low power mode</span><label class="switch"><input type="checkbox"><span class="slider"></span></label></div>
        </div>
        <div class="settings-group">
          <div class="settings-row"><span>Show battery in menu bar</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>
          <div class="settings-row"><span>Show percentage</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>
        </div>
      `
    }
  };

  const s = sections[section] || sections.general;
  main.innerHTML = `<h2>${s.title}</h2>${s.content}`;
}

function changeWallpaper() {
  state.wallpaper = (state.wallpaper + 1) % state.wallpapers.length;
  document.getElementById('desktop').style.background = state.wallpapers[state.wallpaper];
}

// ---- CALENDAR ----
function buildCalendar(content) {
  const now = new Date();
  renderCalendarHTML(content, now.getFullYear(), now.getMonth());
}

let calendarYear, calendarMonth;
function renderCalendarHTML(content, year, month) {
  calendarYear = year;
  calendarMonth = month;
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  const today = new Date();

  let html = `<div class="calendar-container">
    <div class="calendar-header">
      <button class="calendar-nav-btn" data-dir="prev">◀</button>
      <h2>${monthNames[month]} ${year}</h2>
      <button class="calendar-nav-btn" data-dir="next">▶</button>
    </div>
    <div class="calendar-grid">`;

  const headers = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  headers.forEach(d => { html += `<div class="calendar-day-header">${d}</div>`; });

  // Previous month
  for (let i = firstDay - 1; i >= 0; i--) {
    html += `<div class="calendar-day other-month">${daysInPrevMonth - i}</div>`;
  }
  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    const classes = ['calendar-day'];
    if (year === today.getFullYear() && month === today.getMonth() && d === today.getDate()) classes.push('today');
    html += `<div class="${classes.join(' ')}" data-day="${d}">${d}</div>`;
  }
  // Next month
  const remaining = 42 - (firstDay + daysInMonth); // 6 rows of 7
  for (let d = 1; d <= remaining; d++) {
    html += `<div class="calendar-day other-month">${d}</div>`;
  }

  html += `</div></div>`;
  content.innerHTML = html;

  // Navigation
  content.querySelectorAll('.calendar-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.dir === 'prev') { month--; if (month < 0) { month = 11; year--; } }
      else { month++; if (month > 11) { month = 0; year++; } }
      renderCalendarHTML(content, year, month);
    });
  });

  // Day selection
  content.querySelectorAll('.calendar-day:not(.other-month)').forEach(day => {
    day.addEventListener('click', () => {
      content.querySelectorAll('.calendar-day.selected').forEach(d => d.classList.remove('selected'));
      day.classList.add('selected');
    });
  });
}

// ---- WEATHER ----
function buildWeather(content) {
  content.innerHTML = `
    <div class="weather-container">
      <div class="weather-main">
        <div class="weather-city" id="weather-city">San Francisco, CA</div>
        <div class="weather-temp" id="weather-temp">72°</div>
        <div class="weather-condition" id="weather-cond">Partly Cloudy</div>
        <div class="weather-hilo">H:78°  L:62°</div>
      </div>
      <div class="weather-forecast" id="weather-forecast"></div>
    </div>
  `;

  const forecast = [
    { day: 'Today', icon: '⛅', hi: 78, lo: 62 },
    { day: 'Sun', icon: '☀️', hi: 82, lo: 65 },
    { day: 'Mon', icon: '⛅', hi: 76, lo: 60 },
    { day: 'Tue', icon: '🌧️', hi: 68, lo: 58 },
    { day: 'Wed', icon: '⛅', hi: 74, lo: 61 },
    { day: 'Thu', icon: '☀️', hi: 80, lo: 64 },
    { day: 'Fri', icon: '⛅', hi: 77, lo: 63 },
  ];

  const fcContainer = document.getElementById('weather-forecast');
  fcContainer.innerHTML = forecast.map(f => `
    <div class="weather-forecast-item">
      <div class="weather-forecast-day">${f.day}</div>
      <div class="weather-forecast-icon">${f.icon}</div>
      <div class="weather-forecast-temp">${f.hi}° ${f.lo}°</div>
    </div>
  `).join('');

  // Simulate weather update
  const cities = ['San Francisco, CA', 'New York, NY', 'London, UK', 'Tokyo, Japan', 'Sydney, AU'];
  const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rain', 'Clear', 'Windy'];
  const city = cities[Math.floor(Math.random() * cities.length)];
  const temp = Math.floor(Math.random() * 30) + 55; // 55-84
  const cond = conditions[Math.floor(Math.random() * conditions.length)];
  document.getElementById('weather-city').textContent = city;
  document.getElementById('weather-temp').textContent = temp + '°';
  document.getElementById('weather-cond').textContent = cond;
}

// ---- LAUNCHPAD ----
function toggleLaunchpad() {
  const lp = document.getElementById('launchpad');
  const overlay = document.getElementById('overlay');
  const isVisible = lp.classList.contains('visible');
  if (isVisible) {
    closeLaunchpad();
  } else {
    lp.classList.add('visible');
    overlay.classList.add('visible');
  }
}

function closeLaunchpad() {
  document.getElementById('launchpad').classList.remove('visible');
  document.getElementById('overlay').classList.remove('visible');
}

// ---- NOTIFICATION CENTER ----
function toggleNotificationCenter() {
  const nc = document.getElementById('notification-center');
  const cc = document.getElementById('control-center-panel');
  cc.classList.remove('visible');
  nc.classList.toggle('visible');
}

// ---- CONTROL CENTER ----
function toggleControlCenter() {
  const cc = document.getElementById('control-center-panel');
  const nc = document.getElementById('notification-center');
  nc.classList.remove('visible');
  cc.classList.toggle('visible');
}

function closeAllOverlays() {
  document.getElementById('launchpad').classList.remove('visible');
  document.getElementById('overlay').classList.remove('visible');
  document.getElementById('notification-center').classList.remove('visible');
  document.getElementById('control-center-panel').classList.remove('visible');
  closeAllMenus();
}

// ==============================
// GLOBAL LISTENERS
// ==============================
function setupGlobalListeners() {
  // Context menu (right-click)
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    const ctx = document.getElementById('context-menu');
    ctx.classList.add('visible');
    ctx.style.top = Math.min(e.clientY, window.innerHeight - 220) + 'px';
    ctx.style.left = Math.min(e.clientX, window.innerWidth - 230) + 'px';
  });

  // Close context menu
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#context-menu')) {
      document.getElementById('context-menu').classList.remove('visible');
    }
  });

  // Context menu items
  document.querySelectorAll('#context-menu .menu-item').forEach(item => {
    item.addEventListener('click', () => {
      document.getElementById('context-menu').classList.remove('visible');
      if (item.textContent.trim() === 'Change Wallpaper...') {
        changeWallpaper();
      }
    });
  });

  // Apple menu items
  document.querySelectorAll('#apple-menu .menu-item').forEach(item => {
    item.addEventListener('click', () => {
      closeAllMenus();
      const text = item.textContent.trim();
      if (text === 'System Settings...') openApp('settings');
      if (text === 'Sleep') alert('System sleeping... (just kidding, this is a web simulation!)');
      if (text === 'Shut Down...') {
        if (confirm('Are you sure you want to shut down your computer now?')) {
          document.getElementById('desktop').style.opacity = '0';
          setTimeout(() => location.reload(), 500);
        }
      }
      if (text === 'Restart...') location.reload();
      if (text === 'Lock Screen') alert('Screen locked. Click to unlock.');
      if (text === 'About This Mac') {
        alert('macOS Web\nVersion 15.0\n\nA browser-based macOS simulator\nBuilt with HTML, CSS & JavaScript\n\n© 2024 macOS Web');
      }
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey) {
      switch (e.key.toLowerCase()) {
        case 'l': e.preventDefault(); toggleLaunchpad(); break;
        case 'w': e.preventDefault(); if (state.windows[state.activeApp]) closeApp(state.activeApp); break;
        case 'n': e.preventDefault(); openApp('finder'); break;
      }
    }
    // Escape to close overlays
    if (e.key === 'Escape') closeAllOverlays();
  });

  // Desktop double-click to open Finder
  document.getElementById('desktop').addEventListener('dblclick', (e) => {
    if (e.target.id === 'desktop' || e.target.id === 'windows-container') {
      openApp('finder');
    }
  });

  // Dark mode toggle
  document.getElementById('darkmode-toggle')?.addEventListener('change', (e) => {
    const dark = e.target.checked;
    document.body.style.filter = dark ? 'invert(0.9) hue-rotate(180deg)' : '';
  });
}

// ==============================
// LAUNCHPAD SEARCH
// ==============================
function initLaunchpadSearch() {
  const searchInput = document.getElementById('launchpad-search-input');
  if (!searchInput) return;
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    document.querySelectorAll('.launchpad-app').forEach(app => {
      const name = app.querySelector('span').textContent.toLowerCase();
      app.style.display = name.includes(query) ? '' : 'none';
    });
  });
}

// ==============================
// INIT
// ==============================
function init() {
  bootSequence();
  initLaunchpadSearch();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Make openApp and other functions globally accessible for onclick handlers
window.openApp = openApp;
window.toggleLaunchpad = toggleLaunchpad;
window.toggleNotificationCenter = toggleNotificationCenter;
window.toggleControlCenter = toggleControlCenter;
window.closeLaunchpad = closeLaunchpad;
window.closeAllOverlays = closeAllOverlays;
window.changeWallpaper = changeWallpaper;
