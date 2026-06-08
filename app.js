/* ═══════════════════════════════════════════
   AMX OS — app.js
   Theme, Simulator, Widget Studio, Particles
═══════════════════════════════════════════ */

'use strict';

/* ─────────────── UTILITIES ─────────────── */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

/* ─────────────── THEME ─────────────── */

const Theme = (() => {
  const html = document.documentElement;
  const btn = $('#themeToggle');
  const STORAGE_KEY = 'amx-theme';

  const apply = (theme) => {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  };

  const toggle = () => {
    const current = html.getAttribute('data-theme');
    apply(current === 'dark' ? 'light' : 'dark');
  };

  const init = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    apply(saved || preferred);
    btn?.addEventListener('click', toggle);
  };

  return { init, apply };
})();

/* ─────────────── NAVBAR ─────────────── */

const Navbar = (() => {
  const nav = $('#navbar');
  const hamburger = $('#navHamburger');
  const mobileMenu = $('#mobileMenu');
  let menuOpen = false;

  const handleScroll = debounce(() => {
    nav?.classList.toggle('scrolled', window.scrollY > 20);
  }, 10);

  const toggleMenu = () => {
    menuOpen = !menuOpen;
    mobileMenu?.classList.toggle('open', menuOpen);
  };

  const init = () => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    hamburger?.addEventListener('click', toggleMenu);

    // Close on link click
    $$('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu?.classList.remove('open');
      });
    });
  };

  return { init };
})();

/* ─────────────── SCROLL FADE-IN ─────────────── */

const FadeIn = (() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings slightly
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  const init = () => {
    $$('.fade-in').forEach((el, i) => {
      // Skip hero elements — they use CSS animation
      if (el.closest('.hero')) return;
      observer.observe(el);
    });
  };

  return { init };
})();

/* ─────────────── PARTICLES ─────────────── */

const Particles = (() => {
  const canvas = $('#particleCanvas');
  if (!canvas) return { init: () => {} };

  const ctx = canvas.getContext('2d');
  let W, H, particles = [], raf;

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.2 + 0.3;
      this.opacity = Math.random() * 0.4 + 0.05;
      this.speedX = (Math.random() - 0.5) * 0.2;
      this.speedY = (Math.random() - 0.5) * 0.15;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      ctx.fillStyle = isDark
        ? `rgba(192,192,200,${this.opacity})`
        : `rgba(80,80,100,${this.opacity * 0.5})`;
      ctx.fill();
    }
  }

  const resize = () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  };

  const render = () => {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    raf = requestAnimationFrame(render);
  };

  const init = () => {
    resize();
    for (let i = 0; i < 80; i++) particles.push(new Particle());
    render();
    window.addEventListener('resize', debounce(resize, 200));
  };

  return { init };
})();

/* ─────────────── PHONE SHOWCASE ─────────────── */

const PhoneShowcase = (() => {
  const phoneScreen = $('#phoneScreen');

  const screens = {
    home: `
      <div class="phone-screen-inner">
        <div class="phone-status">
          <span>9:41</span>
          <span>▲ ⬤ ⬣</span>
        </div>
        <div class="phone-widget-row">
          <div class="phone-widget phone-widget-wide">
            <span class="phone-widget-time">9:41</span>
            <span style="font-size:0.6rem;color:rgba(255,255,255,0.4)">Monday, June 8</span>
          </div>
        </div>
        <div class="phone-widget-row">
          <div class="phone-widget">
            <div style="font-size:0.7rem;margin-bottom:2px">Weather</div>
            <div style="font-size:1rem">☀️ 24°C</div>
          </div>
          <div class="phone-widget">
            <div style="font-size:0.7rem;margin-bottom:2px">Battery</div>
            <div style="font-size:1rem;font-weight:700">87%</div>
          </div>
        </div>
        <div class="phone-apps">
          <div class="phone-app"><i class="ph ph-camera"></i></div>
          <div class="phone-app"><i class="ph ph-phone"></i></div>
          <div class="phone-app"><i class="ph ph-chat-circle"></i></div>
          <div class="phone-app"><i class="ph ph-terminal"></i></div>
          <div class="phone-app"><i class="ph ph-globe"></i></div>
          <div class="phone-app"><i class="ph ph-code"></i></div>
          <div class="phone-app"><i class="ph ph-music-note"></i></div>
          <div class="phone-app"><i class="ph ph-map-pin"></i></div>
        </div>
      </div>`,

    ai: `
      <div class="phone-screen-inner">
        <div class="phone-status">
          <span>9:41</span>
          <span>AMX AI</span>
        </div>
        <div class="phone-widget" style="margin-bottom:8px;border-radius:14px;">
          <div style="font-size:0.7rem;color:rgba(255,255,255,0.45);margin-bottom:6px">▲ AMX AI Core — On-Device</div>
          <div style="font-size:0.78rem;color:rgba(255,255,255,0.85);font-style:italic">"Draft a reply to Sarah's email"</div>
        </div>
        <div class="phone-widget" style="border-radius:14px;">
          <div style="font-size:0.65rem;color:rgba(255,255,255,0.4);margin-bottom:6px">AI Generated</div>
          <div style="font-size:0.72rem;color:rgba(255,255,255,0.8);line-height:1.5">Hi Sarah, thanks for reaching out. I'll have the report ready by Thursday and send it over. Let me know if you need anything else.</div>
        </div>
        <div style="margin-top:8px;display:flex;gap:6px;">
          <div class="phone-widget" style="flex:1;text-align:center;border-radius:12px;padding:8px">
            <div style="font-size:0.6rem;color:rgba(255,255,255,0.4)">Send</div>
          </div>
          <div class="phone-widget" style="flex:1;text-align:center;border-radius:12px;padding:8px">
            <div style="font-size:0.6rem;color:rgba(255,255,255,0.4)">Edit</div>
          </div>
        </div>
      </div>`,

    dev: `
      <div class="phone-screen-inner">
        <div class="phone-status">
          <span style="color:#34c759">9:41 [DEV]</span>
          <span>root@amx</span>
        </div>
        <div class="phone-widget" style="border-radius:14px;font-family:monospace;">
          <div style="font-size:0.58rem;color:#34c759;line-height:1.8">
            $ adb shell<br/>
            root@amx:/ #<br/>
            CPU Gov: <span style="color:#fff">performance</span><br/>
            Thermal: <span style="color:#fff">headless</span><br/>
            Selinux: <span style="color:#ffcc00">permissive</span>
          </div>
        </div>
        <div class="phone-widget" style="border-radius:14px;margin-top:6px;">
          <div style="font-size:0.65rem;color:rgba(255,255,255,0.4);margin-bottom:4px">System Monitor</div>
          <div style="font-size:0.68rem;color:rgba(255,255,255,0.7)">CPU 14% | RAM 1.2GB | 58°C</div>
          <div style="height:2px;background:rgba(255,255,255,0.1);border-radius:1px;margin-top:6px;overflow:hidden">
            <div style="height:100%;width:14%;background:linear-gradient(90deg,#c0c0c0,#e8e8e8)"></div>
          </div>
        </div>
      </div>`,

    settings: `
      <div class="phone-screen-inner">
        <div class="phone-status"><span>9:41</span><span>Settings</span></div>
        <div style="display:flex;flex-direction:column;gap:5px">
          ${['Glass Intensity', 'Animation Speed', 'GPU Governor', 'AI Processing', 'Dev Mode'].map((item, i) => `
            <div class="phone-widget" style="border-radius:12px;display:flex;justify-content:space-between;align-items:center;padding:8px 12px;">
              <span style="font-size:0.72rem;color:rgba(255,255,255,0.7)">${item}</span>
              <span style="font-size:0.68rem;color:rgba(192,192,200,0.7);font-family:monospace">${['20px','1x','perf','on','on'][i]}</span>
            </div>`).join('')}
        </div>
      </div>`
  };

  const featureTabs = $$('.feature-tab');
  const featureCards = $$('.feature-card');

  const setScreen = (key) => {
    if (phoneScreen) phoneScreen.innerHTML = screens[key] || screens.home;
    featureTabs.forEach(t => t.classList.toggle('active', t.dataset.screen === key));
    featureCards.forEach(c => c.classList.toggle('active', c.dataset.screen === key));
  };

  const init = () => {
    setScreen('home');
    featureTabs.forEach(tab => {
      tab.addEventListener('click', () => setScreen(tab.dataset.screen));
    });
  };

  return { init };
})();

/* ─────────────── DOWNLOAD ─────────────── */

const Download = (() => {
  const content = $('#downloadContent');
  const btns = $$('.version-btn');

  const versions = {
    stable: {
      label: 'AMX OS v1.0 Stable',
      size: '824 MB',
      date: 'June 1, 2025',
      sha: 'sha256: a3f8c1...d9e2',
      notes: 'Production build. Recommended for all users.'
    },
    beta: {
      label: 'AMX OS v1.1-beta',
      size: '831 MB',
      date: 'June 5, 2025',
      sha: 'sha256: b7d2a9...f1c4',
      notes: 'Includes new AI widget engine. May have rough edges.'
    },
    nightly: {
      label: 'AMX OS Nightly (2025-06-08)',
      size: '836 MB',
      date: 'June 8, 2025',
      sha: 'sha256: c1f4b3...2a8e',
      notes: 'Bleeding edge. Not for daily use. Boot at your own risk.'
    }
  };

  const render = (key) => {
    const v = versions[key];
    content.innerHTML = `
      <div class="download-card glass">
        <div class="dl-info">
          <h4>${v.label}</h4>
          <div class="dl-meta">
            <span>${v.size}</span>
            <span>${v.date}</span>
            <span>${v.sha}</span>
          </div>
          <p style="font-size:0.82rem;color:var(--text-tertiary);margin-top:6px">${v.notes}</p>
          <div class="dl-progress" id="dlProgress">
            <div class="dl-progress-bar" id="dlBar"></div>
          </div>
        </div>
        <button class="btn btn-primary" onclick="Download.startDownload()">
          <i class="ph ph-download-simple"></i> Download
        </button>
      </div>`;
  };

  const startDownload = () => {
    const bar = $('#dlBar');
    if (!bar) return;
    bar.style.width = '0%';
    // Fake progress
    let pct = 0;
    const interval = setInterval(() => {
      pct += Math.random() * 8 + 2;
      if (pct >= 100) { pct = 100; clearInterval(interval); }
      bar.style.width = pct + '%';
    }, 120);
  };

  const init = () => {
    render('stable');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.version);
      });
    });
  };

  return { init, startDownload };
})();

window.Download = Download;

/* ─────────────── SIMULATOR ─────────────── */

const Simulator = (() => {
  const devToggle = $('#devOptionsToggle');
  const animSlider = $('#animScaleSlider');
  const animVal = $('#animScaleVal');
  const glassSlider = $('#glassSlider');
  const glassVal = $('#glassIntensityVal');
  const aiToggle = $('#aiToggle');
  const phoneDarkToggle = $('#phoneDarkToggle');
  const simPhone = $('#simPhone');
  const simDevBadge = $('#simDevBadge');
  const simDebug = $('#simDebug');
  const simAiWidget = $('#simAiWidget');
  const simTime = $('#simTime');
  const swTime = $('#swTime');
  const swDate = $('#swDate');

  const ANIM_LABELS = ['0.5×', '1×', '2×', 'Off'];

  // Update clock
  const updateClock = () => {
    const now = new Date();
    const h = now.getHours().toString().padStart(2, '0');
    const m = now.getMinutes().toString().padStart(2, '0');
    const time = `${h}:${m}`;
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const dateStr = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;

    if (simTime) simTime.textContent = time;
    if (swTime) swTime.textContent = time;
    if (swDate) swDate.textContent = dateStr;
  };

  // Fake debug stats ticker
  let debugTimer;
  const startDebugTicker = () => {
    debugTimer = setInterval(() => {
      const fps = $('#debugFps');
      const ram = $('#debugRam');
      const cpu = $('#debugCpu');
      const gpu = $('#debugGpu');
      if (fps) fps.textContent = (58 + Math.floor(Math.random() * 4)).toString();
      if (ram) ram.textContent = (1.1 + Math.random() * 0.3).toFixed(1) + ' GB';
      if (cpu) cpu.textContent = Math.floor(8 + Math.random() * 12) + '%';
      if (gpu) gpu.textContent = Math.floor(4 + Math.random() * 8) + '%';
    }, 1500);
  };

  const stopDebugTicker = () => clearInterval(debugTimer);

  const init = () => {
    updateClock();
    setInterval(updateClock, 1000);

    // Developer options toggle
    devToggle?.addEventListener('change', () => {
      const on = devToggle.checked;
      if (simDevBadge) simDevBadge.style.display = on ? 'block' : 'none';
      if (simDebug) simDebug.style.display = on ? 'block' : 'none';
      if (on) startDebugTicker(); else stopDebugTicker();
    });

    // Animation scale
    animSlider?.addEventListener('input', () => {
      const val = parseInt(animSlider.value);
      if (animVal) animVal.textContent = ANIM_LABELS[val];

      const durations = ['0.15s', '0.3s', '0.6s', '0s'];
      if (simPhone) {
        simPhone.style.setProperty('--sim-anim-duration', durations[val]);
        // Apply to children for visual feedback
        simPhone.querySelectorAll('*').forEach(el => {
          el.style.transitionDuration = durations[val];
        });
      }
    });

    // Glass intensity
    glassSlider?.addEventListener('input', () => {
      const val = parseInt(glassSlider.value);
      if (glassVal) glassVal.textContent = `${val}px`;

      // Update blur on simulator phone widgets
      if (simPhone) {
        simPhone.querySelectorAll('.sim-widget').forEach(w => {
          w.style.backdropFilter = `blur(${val}px) saturate(180%)`;
          w.style.webkitBackdropFilter = `blur(${val}px) saturate(180%)`;
        });
        // Also update the phone itself
        simPhone.style.backdropFilter = `blur(${Math.min(val, 20)}px) saturate(180%)`;
        simPhone.style.webkitBackdropFilter = `blur(${Math.min(val, 20)}px) saturate(180%)`;
      }
    });

    // AI toggle
    aiToggle?.addEventListener('change', () => {
      if (simAiWidget) {
        simAiWidget.classList.toggle('visible', aiToggle.checked);
      }
    });
    // Initial state
    if (simAiWidget && aiToggle?.checked) simAiWidget.classList.add('visible');

    // Phone dark/light
    phoneDarkToggle?.addEventListener('change', () => {
      if (simPhone) simPhone.classList.toggle('light-phone', !phoneDarkToggle.checked);
    });
  };

  return { init };
})();

/* ─────────────── WIDGET STUDIO ─────────────── */

const WidgetStudio = (() => {
  const canvas = $('#widgetCanvas');
  const placeholder = $('#canvasPlaceholder');
  const templates = $$('.widget-template');
  const exportBtn = $('#exportWidgetsBtn');
  const clearBtn = $('#clearCanvasBtn');
  const exportOutput = $('#exportOutput');
  const exportPre = $('#exportPre');
  const copyExportBtn = $('#copyExportBtn');
  const modal = $('#widgetModal');
  const modalClose = $('#modalClose');
  const modalBody = $('#modalBody');
  const modalTitle = $('#modalTitle');
  const modalSave = $('#modalSave');
  const modalShare = $('#modalShare');

  let widgets = [];
  let dragState = null;
  let activeWidgetEl = null;

  // Widget config map
  const WIDGET_DEFAULTS = {
    clock:   { type: 'clock',   label: 'Digital Clock',   size: '2x1', theme: 'silver' },
    weather: { type: 'weather', label: 'Weather',         size: '1x1', theme: 'silver' },
    stats:   { type: 'stats',   label: 'System Monitor',  size: '2x2', theme: 'dark'   },
    ai:      { type: 'ai',      label: 'AI Prompt Box',   size: '2x1', theme: 'silver' },
    battery: { type: 'battery', label: 'Battery',         size: '1x1', theme: 'silver' },
    notes:   { type: 'notes',   label: 'Quick Note',      size: '2x1', theme: 'light'  },
  };

  // Render widget inner HTML by type
  const renderWidgetContent = (type) => {
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

    switch (type) {
      case 'clock':
        return `<div class="widget-clock">
          <div class="widget-title">Clock</div>
          <div class="widget-content">
            <div class="widget-time">${time}</div>
            <div class="widget-date">${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}</div>
          </div>
        </div>`;

      case 'weather':
        return `<div class="widget-weather">
          <div class="widget-title">Weather</div>
          <div class="widget-content">
            <i class="ph ph-sun"></i>
            <div class="w-temp">24°C</div>
            <div class="w-loc">San Francisco</div>
          </div>
        </div>`;

      case 'stats':
        return `<div class="widget-stats">
          <div class="widget-title">System</div>
          <div class="widget-content">
            <div class="stat-row"><span>CPU</span><span>14%</span></div>
            <div class="stat-bar-wrap"><div class="stat-bar" style="width:14%"></div></div>
            <div class="stat-row" style="margin-top:6px"><span>RAM</span><span>1.2 GB</span></div>
            <div class="stat-bar-wrap"><div class="stat-bar" style="width:38%"></div></div>
          </div>
        </div>`;

      case 'ai':
        return `<div class="widget-ai">
          <div class="widget-title">AMX AI</div>
          <div class="widget-content">
            <i class="ph ph-brain"></i>
            <div class="ai-prompt">Tap to ask anything…</div>
          </div>
        </div>`;

      case 'battery':
        return `<div class="widget-battery">
          <div class="widget-title">Battery</div>
          <div class="widget-content">
            <i class="ph ph-battery-charging"></i>
            <div class="batt-pct">87%</div>
            <div class="batt-bar-wrap"><div class="batt-bar" style="width:87%"></div></div>
          </div>
        </div>`;

      case 'notes':
        return `<div class="widget-notes">
          <div class="widget-title">Note</div>
          <textarea class="glass-input" placeholder="Type something…" onclick="event.stopPropagation()"></textarea>
        </div>`;

      default: return `<div class="widget-title">${type}</div>`;
    }
  };

  // Size → CSS width mapping
  const SIZE_WIDTHS = { '1x1': '140px', '2x1': '200px', '2x2': '200px', '3x1': '280px' };
  const SIZE_HEIGHTS = { '1x1': '100px', '2x1': '100px', '2x2': '180px', '3x1': '100px' };

  // Theme → CSS overrides
  const applyWidgetTheme = (el, theme) => {
    el.style.removeProperty('background');
    el.style.removeProperty('border-color');
    el.style.removeProperty('color');
    if (theme === 'dark') {
      el.style.background = 'rgba(10,10,14,0.85)';
      el.style.borderColor = 'rgba(255,255,255,0.08)';
      el.style.color = '#ffffff';
    } else if (theme === 'light') {
      el.style.background = 'rgba(255,255,255,0.92)';
      el.style.borderColor = 'rgba(0,0,0,0.08)';
      el.style.color = '#1d1d1f';
    }
    // silver = default glass, no override needed
  };

  const applyWidgetSize = (el, size) => {
    el.style.width = SIZE_WIDTHS[size] || '200px';
    el.style.minHeight = SIZE_HEIGHTS[size] || '100px';
  };

  const createWidget = (type) => {
    // Max 12 widgets
    if (widgets.length >= 12) {
      const msg = canvas?.querySelector('.canvas-limit-msg');
      if (!msg) {
        const notice = document.createElement('div');
        notice.className = 'canvas-limit-msg';
        notice.style.cssText = 'width:100%;text-align:center;font-size:0.8rem;color:var(--text-tertiary);padding:8px 0';
        notice.textContent = 'Max 12 widgets reached. Clear some to add more.';
        canvas?.appendChild(notice);
        setTimeout(() => notice.remove(), 2500);
      }
      return null;
    }

    const config = { ...WIDGET_DEFAULTS[type], id: Date.now() };
    widgets.push(config);

    const el = document.createElement('div');
    el.className = 'widget-element glass';
    el.dataset.id = config.id;
    el.dataset.type = type;
    el.setAttribute('draggable', 'true');

    el.innerHTML = `
      <button class="widget-gear" title="Settings"><i class="ph ph-gear"></i></button>
      ${renderWidgetContent(type)}
    `;

    applyWidgetSize(el, config.size);
    applyWidgetTheme(el, config.theme);

    // Gear click → modal
    el.querySelector('.widget-gear').addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(config, el);
    });

    // Drag events
    el.addEventListener('dragstart', (e) => {
      dragState = { el, startX: e.clientX, startY: e.clientY };
      el.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    el.addEventListener('dragend', () => {
      el.classList.remove('dragging');
      dragState = null;
    });

    // Touch drag (basic)
    let touchDrag = null;
    el.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      touchDrag = { el, startX: touch.clientX, startY: touch.clientY, origLeft: el.offsetLeft, origTop: el.offsetTop };
    }, { passive: true });
    el.addEventListener('touchmove', (e) => {
      if (!touchDrag) return;
      const touch = e.touches[0];
      const dx = touch.clientX - touchDrag.startX;
      const dy = touch.clientY - touchDrag.startY;
      el.style.position = 'relative';
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    }, { passive: true });
    el.addEventListener('touchend', () => {
      if (touchDrag) {
        el.style.transform = '';
        touchDrag = null;
      }
    });

    canvas?.appendChild(el);
    if (placeholder) placeholder.style.display = 'none';

    return el;
  };

  const openModal = (config, el) => {
    activeWidgetEl = el;
    if (modalTitle) modalTitle.textContent = config.label + ' Settings';
    if (modalBody) {
      modalBody.innerHTML = `
        <div class="modal-option">
          <label>Size</label>
          <select class="glass-input" id="modalSize">
            ${['1x1','2x1','2x2','3x1'].map(s => `<option value="${s}" ${s === config.size ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="modal-option" style="margin-top:12px">
          <label>Theme</label>
          <select class="glass-input" id="modalTheme">
            ${['silver','dark','light'].map(t => `<option value="${t}" ${t === config.theme ? 'selected' : ''}>${t.charAt(0).toUpperCase() + t.slice(1)}</option>`).join('')}
          </select>
        </div>
      `;
    }
    if (modal) modal.style.display = 'flex';
  };

  const exportJSON = () => {
    const data = widgets.map(w => ({
      type: w.type,
      label: w.label,
      size: w.size,
      theme: w.theme,
      id: w.id
    }));
    if (exportPre) exportPre.textContent = JSON.stringify(data, null, 2);
    if (exportOutput) exportOutput.style.display = 'block';
    exportOutput?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const init = () => {
    // Add templates from sidebar
    templates.forEach(tmpl => {
      tmpl.addEventListener('click', () => createWidget(tmpl.dataset.type));
    });

    // Pre-populate with 3 default widgets
    createWidget('clock');
    createWidget('stats');
    createWidget('ai');

    // Export
    exportBtn?.addEventListener('click', exportJSON);

    // Clear canvas
    clearBtn?.addEventListener('click', () => {
      widgets = [];
      if (canvas) {
        // Remove all widget elements but keep placeholder
        canvas.querySelectorAll('.widget-element').forEach(el => el.remove());
      }
      if (placeholder) placeholder.style.display = 'flex';
      if (exportOutput) exportOutput.style.display = 'none';
    });

    // Copy export
    copyExportBtn?.addEventListener('click', () => {
      const text = exportPre?.textContent;
      if (text) {
        navigator.clipboard.writeText(text).catch(() => {});
        copyExportBtn.innerHTML = '<i class="ph ph-check"></i> Copied';
        setTimeout(() => { copyExportBtn.innerHTML = '<i class="ph ph-copy"></i> Copy'; }, 2000);
      }
    });

    // Modal close
    modalClose?.addEventListener('click', () => { if (modal) modal.style.display = 'none'; });
    modal?.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

    // Modal save — update config AND apply visually to the element
    modalSave?.addEventListener('click', () => {
      if (!activeWidgetEl) return;
      const id = parseInt(activeWidgetEl.dataset.id);
      const w = widgets.find(x => x.id === id);
      const sizeEl = $('#modalSize');
      const themeEl = $('#modalTheme');
      if (w && sizeEl) {
        w.size = sizeEl.value;
        applyWidgetSize(activeWidgetEl, w.size);
      }
      if (w && themeEl) {
        w.theme = themeEl.value;
        applyWidgetTheme(activeWidgetEl, w.theme);
      }
      if (modal) modal.style.display = 'none';
      activeWidgetEl = null;
    });

    // Modal share
    modalShare?.addEventListener('click', () => {
      const fakeId = Math.random().toString(36).slice(2, 8);
      const url = `amx-os.dev/widget/${fakeId}`;
      navigator.clipboard.writeText(url).catch(() => {});
      if (modalShare) {
        modalShare.innerHTML = '<i class="ph ph-check"></i> Link Copied!';
        setTimeout(() => { modalShare.innerHTML = '<i class="ph ph-share-network"></i> Share'; }, 2500);
      }
    });

    // Canvas drag-over
    canvas?.addEventListener('dragover', (e) => { e.preventDefault(); });

    // Update clocks every minute
    setInterval(() => {
      canvas?.querySelectorAll('.widget-element[data-type="clock"]').forEach(el => {
        const timeEl = el.querySelector('.widget-time');
        const dateEl = el.querySelector('.widget-date');
        if (timeEl) {
          const now = new Date();
          timeEl.textContent = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
        }
        if (dateEl) {
          const now = new Date();
          const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
          const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
          dateEl.textContent = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
        }
      });
    }, 60000);
  };

  return { init };
})();

/* ─────────────── DEV PANEL TABS ─────────────── */

const DevTabs = (() => {
  const tabs = $$('.dev-tab');
  const panels = $$('.dev-panel');

  const init = () => {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.add('hidden'));
        tab.classList.add('active');
        const target = $(`#tab-${tab.dataset.tab}`);
        if (target) target.classList.remove('hidden');
      });
    });
  };

  return { init };
})();

/* ─────────────── FAQ ─────────────── */

const FAQ = (() => {
  const items = $$('.faq-item');

  const init = () => {
    items.forEach(item => {
      const q = item.querySelector('.faq-q');
      q?.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // Close all
        items.forEach(i => i.classList.remove('open'));
        // Open this one if it was closed
        if (!isOpen) item.classList.add('open');
      });
    });
  };

  return { init };
})();

/* ─────────────── BUG FORM ─────────────── */

const BugForm = (() => {
  const submitBtn = $('#bugSubmitBtn');
  const confirm = $('#bugConfirm');

  const init = () => {
    submitBtn?.addEventListener('click', () => {
      const device = $('#bugDevice')?.value.trim();
      const desc = $('#bugDesc')?.value.trim();

      if (!device || !desc) return;

      submitBtn.innerHTML = '<i class="ph ph-circle-notch"></i> Sending…';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.style.display = 'none';
        if (confirm) confirm.style.display = 'flex';
        // Reset form
        ['#bugDevice','#bugVersion','#bugDesc'].forEach(sel => {
          const el = $(sel);
          if (el) el.value = '';
        });
      }, 1200);
    });
  };

  return { init };
})();

/* ─────────────── INIT ─────────────── */

document.addEventListener('DOMContentLoaded', () => {
  Theme.init();
  Navbar.init();
  FadeIn.init();
  Particles.init();
  PhoneShowcase.init();
  Download.init();
  DevTabs.init();
  Simulator.init();
  WidgetStudio.init();
  FAQ.init();
  BugForm.init();
});