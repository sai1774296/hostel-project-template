// Shared primitives for the admin shell — buttons, badges, inputs, modal, etc.

const css = `
:root {
  --bg: #fafaf9;
  --bg-2: #f5f5f4;
  --surface: #ffffff;
  --border: #e7e5e4;
  --border-2: #d6d3d1;
  --ink: #1c1917;
  --ink-2: #44403c;
  --ink-3: #78716c;
  --ink-4: #a8a29e;
  --accent: #0f172a;
  --accent-2: #2563eb;
  --good: #15803d;
  --warn: #a16207;
  --bad:  #b91c1c;
  --partial: #9a3412;
  --r-sm: 6px;
  --r-md: 8px;
  --r-lg: 12px;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.04);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.06);
  --shadow-lg: 0 12px 40px rgba(0,0,0,0.10);
  --font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
}
.app { font-family: var(--font); color: var(--ink); background: var(--bg); }
.app *, .app *::before, .app *::after { box-sizing: border-box; }
.btn { display:inline-flex; align-items:center; gap:6px; height:32px; padding: 0 12px; border-radius:var(--r-sm); border:1px solid var(--border-2); background:var(--surface); color:var(--ink); font:500 13px/1 var(--font); cursor:pointer; transition: background .12s, border-color .12s; }
.btn:hover { background:var(--bg-2); }
.btn-primary { background:var(--ink); color:#fff; border-color:var(--ink); }
.btn-primary:hover { background:#000; }
.btn-ghost { border-color:transparent; background:transparent; }
.btn-ghost:hover { background:var(--bg-2); }
.btn-sm { height:28px; padding:0 10px; font-size:12px; }
.btn-icon { width:32px; padding:0; justify-content:center; }
.btn-danger { color:var(--bad); border-color:var(--border); background:transparent; }
.btn-danger:hover { background:#fef2f2; border-color:#fecaca; }

.input, .select, .textarea {
  height:32px; padding:0 10px; border:1px solid var(--border-2); border-radius:var(--r-sm);
  background:var(--surface); font: 400 13px/1 var(--font); color:var(--ink); width: 100%;
  transition: border-color .12s, box-shadow .12s;
}
.input:focus, .select:focus, .textarea:focus { outline: none; border-color:var(--ink); box-shadow: 0 0 0 3px rgba(0,0,0,0.06); }
.textarea { height:auto; padding: 8px 10px; line-height: 1.5; resize: vertical; min-height: 72px; }
.label { display:block; font:500 12px/1.4 var(--font); color:var(--ink-2); margin-bottom:6px; letter-spacing:0.01em; }

.badge { display:inline-flex; align-items:center; gap:5px; height:22px; padding:0 8px; border-radius:11px; font:500 11px/1 var(--font); letter-spacing:0.01em; white-space: nowrap; }
.badge .dot { width:6px; height:6px; border-radius:3px; }

.card { background:var(--surface); border:1px solid var(--border); border-radius:var(--r-lg); }
.card-pad { padding: 18px; }

.kpi-grid { display:grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.kpi { background:var(--surface); border:1px solid var(--border); border-radius:var(--r-lg); padding: 16px 18px; }
.kpi-label { font: 500 12px/1.2 var(--font); color: var(--ink-3); margin-bottom: 8px; letter-spacing:0.02em; text-transform: uppercase; }
.kpi-value { font: 600 26px/1.1 var(--font); color: var(--ink); letter-spacing: -0.5px; font-variant-numeric: tabular-nums; }
.kpi-sub { font: 400 12px/1.4 var(--font); color: var(--ink-3); margin-top: 4px; }

table.tbl { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 13px; }
table.tbl thead th {
  text-align: left; font: 500 11px/1.2 var(--font); color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.04em;
  padding: 10px 14px; border-bottom: 1px solid var(--border); background: var(--bg-2); position: sticky; top: 0;
}
table.tbl tbody td { padding: 12px 14px; border-bottom: 1px solid var(--border); vertical-align: middle; color: var(--ink); }
table.tbl tbody tr:hover td { background: var(--bg-2); }
table.tbl tbody tr:last-child td { border-bottom: none; }
table.tbl .muted { color: var(--ink-3); }
table.tbl .num { font-variant-numeric: tabular-nums; }
table.tbl .right { text-align: right; }

.avatar { width:28px; height:28px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; font:600 11px/1 var(--font); color:#fff; flex-shrink:0; letter-spacing:0.02em; }
.row-name { display:flex; align-items:center; gap:10px; }
.row-name .meta { color: var(--ink-3); font-size: 12px; }

.section-title { font:600 13px/1.2 var(--font); color: var(--ink-2); letter-spacing: 0.02em; text-transform: uppercase; margin-bottom: 12px; }
.h-page-title { font:600 22px/1.2 var(--font); color: var(--ink); letter-spacing: -0.4px; margin: 0; }
.h-page-sub { font:400 13px/1.5 var(--font); color: var(--ink-3); margin: 4px 0 0; }

/* sidebar */
.sidebar { width: 224px; background: #fafaf9; border-right: 1px solid var(--border); display: flex; flex-direction: column; flex-shrink:0; }
.sb-brand { padding: 18px 18px 14px; display:flex; align-items:center; gap:10px; }
.sb-brand .logo { width:30px; height:30px; border-radius:7px; background: linear-gradient(135deg, #1c1917 0%, #44403c 100%); display:flex; align-items:center; justify-content:center; color:#fff; font:700 14px/1 var(--font); letter-spacing:-0.5px; }
.sb-brand .name { font:600 14px/1.2 var(--font); color: var(--ink); }
.sb-brand .prop { font:400 11px/1.2 var(--font); color: var(--ink-3); margin-top:2px; }
.sb-section { padding: 4px 10px; }
.sb-section-h { font:500 10px/1.2 var(--font); color: var(--ink-4); padding: 14px 10px 6px; text-transform: uppercase; letter-spacing: 0.08em; }
.nav-item { display:flex; align-items:center; gap:10px; padding: 7px 10px; border-radius:6px; color: var(--ink-2); cursor: pointer; font: 500 13px/1.2 var(--font); transition: background .1s, color .1s; }
.nav-item:hover { background: rgba(0,0,0,0.04); color: var(--ink); }
.nav-item.active { background: var(--ink); color: #fff; }
.nav-item .ic { width:16px; height:16px; flex-shrink:0; opacity:.85; }
.nav-item.active .ic { opacity: 1; }
.nav-item .count { margin-left:auto; font:500 11px/1 var(--font); color: var(--ink-3); background: var(--bg-2); padding: 2px 6px; border-radius: 8px; }
.nav-item.active .count { background: rgba(255,255,255,0.18); color: #fff; }
.sb-footer { margin-top:auto; padding: 14px; border-top: 1px solid var(--border); display:flex; align-items:center; gap:10px; }
.sb-footer .av { width:28px; height:28px; border-radius:50%; background:#d6d3d1; display:flex; align-items:center; justify-content:center; font:600 11px/1 var(--font); color: var(--ink-2); }

/* topbar */
.topbar { display:flex; align-items:center; gap:12px; height:56px; padding: 0 24px; border-bottom: 1px solid var(--border); background: var(--surface); flex-shrink:0; }
.search-wrap { position: relative; flex: 1; max-width: 380px; }
.search-wrap input { padding-left: 32px; height:34px; background:var(--bg-2); border-color: transparent; }
.search-wrap input:focus { background: var(--surface); }
.search-wrap .ic { position:absolute; left:10px; top:50%; transform:translateY(-50%); color:var(--ink-3); pointer-events:none; }
.topbar-right { margin-left:auto; display:flex; align-items:center; gap:8px; }

/* main */
.app-main { flex: 1; overflow: auto; }
.page { padding: 24px 28px 80px; max-width: 1280px; }
.page-header { display:flex; align-items: flex-end; justify-content: space-between; margin-bottom: 22px; gap: 16px; }
.toolbar { display:flex; gap: 8px; align-items:center; margin-bottom: 14px; }
.tabs { display:flex; gap: 0; border-bottom: 1px solid var(--border); margin-bottom: 18px; }
.tab { padding: 10px 14px; border: none; background: transparent; color: var(--ink-3); font: 500 13px/1 var(--font); cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; }
.tab.active { color: var(--ink); border-bottom-color: var(--ink); }
.tab:hover:not(.active) { color: var(--ink-2); }

/* modal */
.modal-back { position: fixed; inset: 0; background: rgba(0,0,0,0.32); backdrop-filter: blur(2px); z-index: 100; display:flex; align-items:center; justify-content:center; padding: 24px; }
.modal { background: var(--surface); border-radius: var(--r-lg); width: 100%; max-width: 520px; max-height: 90vh; overflow:auto; box-shadow: var(--shadow-lg); }
.modal-head { padding: 18px 22px 14px; border-bottom: 1px solid var(--border); display:flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
.modal-title { font:600 16px/1.2 var(--font); color: var(--ink); margin:0; letter-spacing:-0.2px; }
.modal-sub { font:400 13px/1.4 var(--font); color: var(--ink-3); margin-top:4px; }
.modal-body { padding: 18px 22px; }
.modal-foot { padding: 14px 22px; border-top: 1px solid var(--border); display:flex; gap:8px; justify-content: flex-end; background: var(--bg-2); border-bottom-left-radius: var(--r-lg); border-bottom-right-radius: var(--r-lg); }

.form-grid { display:grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.form-grid .full { grid-column: 1 / -1; }

.empty { padding: 48px 24px; text-align: center; color: var(--ink-3); font-size: 13px; }

/* misc */
.divider-v { width:1px; height:18px; background: var(--border); margin: 0 4px; }
.spacer { flex: 1; }
.tag-pill { display:inline-flex; align-items:center; gap:4px; padding: 2px 8px; border-radius: 4px; background: var(--bg-2); border: 1px solid var(--border); font: 500 11px/1.4 var(--font); color: var(--ink-2); }
.bar { height:6px; background: var(--bg-2); border-radius: 3px; overflow: hidden; }
.bar > i { display:block; height: 100%; background: var(--ink); }
`;
if (typeof document !== 'undefined' && !document.getElementById('hp-styles')) {
  const s = document.createElement('style'); s.id = 'hp-styles'; s.textContent = css; document.head.appendChild(s);
}

// ─────────────── Icons (1.5px stroke, 16px) ───────────────
const Ic = ({ d, size = 16, fill = "none", strokeW = 1.6 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={strokeW} strokeLinecap="round" strokeLinejoin="round">
    {typeof d === 'string' ? <path d={d}/> : d}
  </svg>
);
const Icons = {
  home:    <Ic d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-7H10v7H4a1 1 0 01-1-1z"/>,
  users:   <Ic d={<><circle cx="9" cy="8" r="3.5"/><path d="M2.5 19c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 8a3 3 0 100-6"/><path d="M22 19c0-2.5-1.7-4.7-4-5.6"/></>}/>,
  beds:    <Ic d={<><path d="M3 18V6"/><path d="M3 14h18v4"/><path d="M21 18v-4a4 4 0 00-4-4H10v4"/><circle cx="6.5" cy="11.5" r="1.5"/></>}/>,
  rupee:   <Ic d="M7 5h10M7 9h10M9 5c2 0 5 1 5 4 0 4-5 4-7 4l7 6"/>,
  send:    <Ic d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>,
  cal:     <Ic d={<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></>}/>,
  exit:    <Ic d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>,
  msg:     <Ic d="M21 11.5a8.4 8.4 0 01-9 8.5 8.5 8.5 0 01-3.5-.7L3 21l1.7-5.5A8.5 8.5 0 1121 11.5z"/>,
  chart:   <Ic d="M3 3v18h18M7 14l4-4 4 4 5-6"/>,
  search:  <Ic d={<><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/></>}/>,
  bell:    <Ic d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M14 21a2 2 0 01-4 0"/>,
  plus:    <Ic d="M12 5v14M5 12h14"/>,
  more:    <Ic d={<><circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/></>}/>,
  filter:  <Ic d="M3 5h18l-7 9v6l-4-2v-4z"/>,
  dl:      <Ic d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/>,
  check:   <Ic d="M20 6L9 17l-5-5"/>,
  x:       <Ic d="M18 6L6 18M6 6l12 12"/>,
  arrow:   <Ic d="M5 12h14M13 5l7 7-7 7"/>,
  whatsapp: <Ic d="M21 11.5a8.4 8.4 0 01-9 8.5 8.5 8.5 0 01-3.5-.7L3 21l1.7-5.5A8.5 8.5 0 1121 11.5z" strokeW={1.5}/>,
  phone:   <Ic d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/>,
  mail:    <Ic d={<><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 6l10 7 10-7"/></>}/>,
  cog:     <Ic d={<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 014 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></>}/>,
};

// Avatar — colored pill from name
const PALETTE = ['#1e40af','#7c3aed','#0891b2','#059669','#d97706','#dc2626','#db2777','#0d9488','#9333ea','#ea580c'];
function Avatar({ name, size = 28 }) {
  const initials = (name || '').split(' ').map(p => p[0]).filter(Boolean).slice(0,2).join('').toUpperCase();
  const hash = (name || '').split('').reduce((a,c) => (a + c.charCodeAt(0))|0, 0);
  const bg = PALETTE[hash % PALETTE.length];
  return <span className="avatar" style={{ width: size, height: size, fontSize: size*0.4, background: bg }}>{initials}</span>;
}

// Status badge
function StatusBadge({ status }) {
  const s = STATUS[status] || STATUS.vacant;
  return (
    <span className="badge" style={{ background: s.bg, color: s.fg }}>
      <span className="dot" style={{ background: s.dot }}/>
      {s.label}
    </span>
  );
}

// Money
const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
const inrShort = (n) => {
  if (!n) return '₹0';
  if (n >= 100000) return '₹' + (n/100000).toFixed(n % 100000 === 0 ? 0 : 1) + 'L';
  if (n >= 1000) return '₹' + (n/1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'K';
  return '₹' + n;
};

// Toast — global
function useToast() {
  const [toasts, setToasts] = React.useState([]);
  const push = React.useCallback((text, kind = 'info') => {
    const id = Math.random().toString(36).slice(2);
    setToasts(t => [...t, { id, text, kind }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3200);
  }, []);
  const node = (
    <div style={{ position:'fixed', top: 16, right: 16, display:'flex', flexDirection:'column', gap:8, zIndex: 200, pointerEvents:'none' }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: t.kind === 'success' ? '#15803d' : t.kind === 'error' ? '#b91c1c' : '#1c1917',
          color: '#fff', padding: '10px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500,
          boxShadow: '0 12px 40px rgba(0,0,0,0.20)', pointerEvents: 'auto',
          animation: 'tin .25s ease-out',
        }}>{t.text}</div>
      ))}
      <style>{`@keyframes tin { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }`}</style>
    </div>
  );
  return { push, node };
}

// Modal
function Modal({ title, sub, onClose, children, footer, width = 520 }) {
  React.useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="modal-back" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" style={{ maxWidth: width }}>
        <div className="modal-head">
          <div>
            <div className="modal-title">{title}</div>
            {sub && <div className="modal-sub">{sub}</div>}
          </div>
          <button className="btn btn-ghost btn-icon" onClick={onClose} aria-label="Close">{Icons.x}</button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

Object.assign(window, { Icons, Ic, Avatar, StatusBadge, inr, inrShort, useToast, Modal });
