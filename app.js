/* ===================================================================
   MORRONDOPABLO — ESTUDIO DE CONTENIDO
   Núcleo: estado, navegación, vista Home
=================================================================== */

const STATE = {
  view: 'home',
  photo: { img: null, fileName: null },
  calendar: JSON.parse(localStorage.getItem('mp_calendar') || '[]'),
  ideasSaved: JSON.parse(localStorage.getItem('mp_ideas') || '[]'),
};

function saveCalendar(){ localStorage.setItem('mp_calendar', JSON.stringify(STATE.calendar)); }
function saveIdeas(){ localStorage.setItem('mp_ideas', JSON.stringify(STATE.ideasSaved)); }

function showToast(msg, icon=''){
  const t = document.getElementById('toast');
  t.innerHTML = (icon ? icon+' ' : '') + msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(()=> t.classList.remove('show'), 2200);
}

/* ---------- NAV ---------- */
const NAV_ITEMS = [
  { id:'home', label:'Inicio', icon:`<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9a1 1 0 0 0 1 1H9a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h2.5a1 1 0 0 0 1-1v-9"/></svg>` },
  { id:'editor', label:'Editor', icon:`<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="3.5"/><path d="M3 8.5A1.5 1.5 0 0 1 4.5 7H7l1.2-2h7.6L17 7h2.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"/></svg>` },
  { id:'content', label:'Ideas', icon:`<svg viewBox="0 0 24 24"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.6.55 1 1.3 1 2.1v.4h6v-.4c0-.8.4-1.55 1-2.1A6 6 0 0 0 12 3Z"/></svg>` },
  { id:'calendar', label:'Plan', icon:`<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>` },
];

function renderNav(){
  const nav = document.getElementById('bottomNav');
  nav.innerHTML = NAV_ITEMS.map(item => `
    <button class="nav-btn ${STATE.view===item.id ? 'active':''}" data-nav="${item.id}">
      ${item.icon}
      <span class="nav-label">${item.label}</span>
    </button>
  `).join('');
  nav.querySelectorAll('[data-nav]').forEach(btn=>{
    btn.addEventListener('click', ()=> goTo(btn.dataset.nav));
  });
}

function goTo(viewId){
  STATE.view = viewId;
  document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));
  document.getElementById('view-'+viewId).classList.remove('hidden');
  renderNav();
  window.scrollTo({top:0, behavior:'smooth'});
  if(viewId==='home') renderHome();
  if(viewId==='editor') renderEditor();
  if(viewId==='content') renderContent();
  if(viewId==='calendar') renderCalendar();
}

/* ---------- HOME VIEW ---------- */
function renderHome(){
  const el = document.getElementById('view-home');

  const upcoming = [...STATE.calendar]
    .filter(c => new Date(c.date) >= new Date(new Date().toDateString()))
    .sort((a,b)=> new Date(a.date)-new Date(b.date))
    .slice(0,3);

  el.innerHTML = `
    <div class="fade-up" style="margin-top:6px;">
      <div class="section-eyebrow">Relanzamiento</div>
      <h1 class="section-title">Gijón, kilómetros<br>y vuelta a subir.</h1>
      <p class="section-desc">Tu estudio personal para retomar @morrondopablo: edita fotos como en el iPhone, genera ideas con tu voz y planifica sin perder el hilo mientras te recuperas del tendón.</p>
    </div>

    <div class="card fade-up" style="margin-bottom:14px; border-color:rgba(196,90,59,0.3); background:linear-gradient(160deg, rgba(196,90,59,0.12), var(--asphalt-card)); animation-delay:0.05s;">
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="width:44px;height:44px;border-radius:12px;background:rgba(196,90,59,0.18);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="#E06E4A" fill="none" stroke-width="1.8"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
        </div>
        <div>
          <div style="font-weight:800; font-size:14px;">Tendón de Aquiles en reposo</div>
          <div style="font-size:12px; color:var(--bone-dim); margin-top:2px;">El contenido de "Ideas" tiene un modo de recuperación: nada de plyo ni impacto, foco en movilidad y la vuelta progresiva.</div>
        </div>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
      <button class="card fade-up" data-nav="editor" style="text-align:left; cursor:pointer; animation-delay:0.1s;">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--rust-bright)" fill="none" stroke-width="1.6" style="margin-bottom:10px;"><circle cx="12" cy="13" r="3.5"/><path d="M3 8.5A1.5 1.5 0 0 1 4.5 7H7l1.2-2h7.6L17 7h2.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"/></svg>
        <div style="font-family:var(--font-display); font-size:15px; margin-bottom:3px;">Editor de fotos</div>
        <div style="font-size:11.5px; color:var(--bone-dim); line-height:1.4;">Ajustes tipo iPhone + presets editoriales</div>
      </button>
      <button class="card fade-up" data-nav="content" style="text-align:left; cursor:pointer; animation-delay:0.15s;">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--rust-bright)" fill="none" stroke-width="1.6" style="margin-bottom:10px;"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.6.55 1 1.3 1 2.1v.4h6v-.4c0-.8.4-1.55 1-2.1A6 6 0 0 0 12 3Z"/></svg>
        <div style="font-family:var(--font-display); font-size:15px; margin-bottom:3px;">Asistente de ideas</div>
        <div style="font-size:11.5px; color:var(--bone-dim); line-height:1.4;">Posts, stories y guiones de reels</div>
      </button>
    </div>

    <div class="fade-up" style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
      <div class="section-eyebrow" style="margin:0;">Próximo en el plan</div>
      <button data-nav="calendar" style="font-family:var(--font-mono); font-size:10.5px; color:var(--rust-bright); text-transform:uppercase; letter-spacing:0.4px;">Ver todo →</button>
    </div>

    <div class="fade-up" style="margin-bottom:24px; animation-delay:0.2s;">
      ${upcoming.length === 0 ? `
        <div class="card" style="text-align:center; padding:28px 18px;">
          <div style="font-size:13px; color:var(--bone-dim); margin-bottom:12px;">Aún no hay nada planificado. Tu feed se relanza con constancia, no con prisa.</div>
          <button class="btn btn-primary btn-sm" data-nav="calendar">Planificar primera publicación</button>
        </div>
      ` : upcoming.map(item => `
        <div class="card" style="margin-bottom:10px; display:flex; gap:12px; align-items:center;">
          <div style="width:42px;text-align:center;flex-shrink:0;">
            <div style="font-family:var(--font-mono); font-size:9px; color:var(--rust-bright); text-transform:uppercase;">${formatDateShort(item.date).month}</div>
            <div style="font-family:var(--font-display); font-size:18px;">${formatDateShort(item.date).day}</div>
          </div>
          <div style="flex:1; min-width:0;">
            <div style="font-size:12.5px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.title}</div>
            <div style="font-size:10.5px; color:var(--bone-dim); margin-top:2px; text-transform:uppercase; letter-spacing:0.3px; font-family:var(--font-mono);">${item.type}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="fade-up section-eyebrow">Tus pilares</div>
    <div style="display:flex; gap:10px; overflow-x:auto; padding-bottom:6px; margin:-2px -2px 10px;">
      ${pillarChip('🏔️','Gijón')}
      ${pillarChip('🏃','Trail & recuperación')}
      ${pillarChip('✈️','Viajes')}
      ${pillarChip('👀','Calle & detalles')}
    </div>
  `;

  el.querySelectorAll('[data-nav]').forEach(b=> b.addEventListener('click', ()=> goTo(b.dataset.nav)));
}

function pillarChip(emoji, label){
  return `<div style="flex-shrink:0; display:flex; align-items:center; gap:7px; background:var(--asphalt-card); border:1px solid var(--line-soft); padding:9px 14px; border-radius:30px;">
    <span style="font-size:15px;">${emoji}</span>
    <span style="font-size:11.5px; font-weight:600; white-space:nowrap;">${label}</span>
  </div>`;
}

function formatDateShort(dateStr){
  const d = new Date(dateStr+'T00:00:00');
  const months = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
  return { month: months[d.getMonth()], day: d.getDate() };
}

/* ---------- INIT ---------- */
renderNav();
renderHome();
