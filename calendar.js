/* ===================================================================
   CALENDARIO / PLANIFICADOR VISUAL
=================================================================== */

const CalState = {
  cursorMonth: new Date().getMonth(),
  cursorYear: new Date().getFullYear(),
  modalOpen: false,
  modalDate: null,
  modalPrefill: null,
};

const POST_TYPES = [
  { id:'post', label:'Post', color:'#C45A3B' },
  { id:'story', label:'Story', color:'#D4C4A8' },
  { id:'reel', label:'Reel', color:'#5B6B4F' },
];

function renderCalendar(){
  const el = document.getElementById('view-calendar');
  const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

  el.innerHTML = `
    <div class="fade-up" style="margin-top:6px;">
      <div class="section-eyebrow">Módulo 03</div>
      <h1 class="section-title">Plan de contenido</h1>
      <p class="section-desc">La constancia importa más que la perfección. Marca cuándo publicas y mantén el ritmo del relanzamiento.</p>
    </div>

    <div class="fade-up" style="display:flex; align-items:center; justify-content:space-between; margin-bottom:16px;">
      <button class="btn btn-ghost btn-sm" id="prevMonth" style="padding:9px 12px;">←</button>
      <div style="font-family:var(--font-display); font-size:16px;">${monthNames[CalState.cursorMonth]} ${CalState.cursorYear}</div>
      <button class="btn btn-ghost btn-sm" id="nextMonth" style="padding:9px 12px;">→</button>
    </div>

    <div class="card fade-up" style="padding:14px;">
      ${renderMonthGrid()}
    </div>

    <div style="display:flex; gap:14px; margin:14px 0 20px; justify-content:center;">
      ${POST_TYPES.map(t=>`<div style="display:flex; align-items:center; gap:6px; font-size:10.5px; color:var(--bone-dim);"><span style="width:8px;height:8px;border-radius:50%;background:${t.color};"></span>${t.label}</div>`).join('')}
    </div>

    <div class="fade-up">
      <div class="section-eyebrow">Próximas publicaciones</div>
      ${renderUpcomingList()}
    </div>

    <button class="btn btn-primary btn-block fade-up" id="btnAddManual" style="margin-top:18px;">+ Añadir publicación</button>
  `;

  document.getElementById('prevMonth').addEventListener('click', ()=>{
    CalState.cursorMonth--; if(CalState.cursorMonth<0){CalState.cursorMonth=11; CalState.cursorYear--;}
    renderCalendar();
  });
  document.getElementById('nextMonth').addEventListener('click', ()=>{
    CalState.cursorMonth++; if(CalState.cursorMonth>11){CalState.cursorMonth=0; CalState.cursorYear++;}
    renderCalendar();
  });
  document.getElementById('btnAddManual').addEventListener('click', ()=> openCalendarModal());

  document.querySelectorAll('.cal-day').forEach(d=>{
    d.addEventListener('click', ()=> openCalendarModal(null, d.dataset.date));
  });
  document.querySelectorAll('.cal-item-delete').forEach(d=>{
    d.addEventListener('click', (e)=>{
      e.stopPropagation();
      STATE.calendar = STATE.calendar.filter(c=>c.id !== d.dataset.id);
      saveCalendar();
      renderCalendar();
      showToast('Eliminado del plan');
    });
  });
}

function renderMonthGrid(){
  const year = CalState.cursorYear, month = CalState.cursorMonth;
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay()+6)%7; // lunes=0
  const daysInMonth = new Date(year, month+1, 0).getDate();
  const todayStr = new Date().toDateString();

  let cells = '';
  for(let i=0;i<startOffset;i++) cells += `<div></div>`;
  for(let d=1; d<=daysInMonth; d++){
    const dateObj = new Date(year, month, d);
    const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const isToday = dateObj.toDateString() === todayStr;
    const items = STATE.calendar.filter(c=>c.date===dateStr);
    cells += `
      <div class="cal-day" data-date="${dateStr}" style="aspect-ratio:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; border-radius:10px; cursor:pointer; position:relative; ${isToday?'background:rgba(196,90,59,0.18); border:1px solid var(--rust-bright);':''}">
        <span style="font-size:11.5px; font-weight:${isToday?'800':'500'}; color:${isToday?'var(--rust-bright)':'var(--bone)'};">${d}</span>
        <div style="display:flex; gap:2px;">
          ${items.slice(0,3).map(it=>`<span style="width:4px;height:4px;border-radius:50%;background:${POST_TYPES.find(t=>t.id===it.type)?.color || '#C45A3B'};"></span>`).join('')}
        </div>
      </div>
    `;
  }

  const dow = ['L','M','X','J','V','S','D'];
  return `
    <div style="display:grid; grid-template-columns:repeat(7,1fr); gap:4px; margin-bottom:8px;">
      ${dow.map(d=>`<div style="text-align:center; font-family:var(--font-mono); font-size:9px; color:var(--bone-dim);">${d}</div>`).join('')}
    </div>
    <div style="display:grid; grid-template-columns:repeat(7,1fr); gap:4px;">${cells}</div>
  `;
}

function renderUpcomingList(){
  const items = [...STATE.calendar].sort((a,b)=> new Date(a.date)-new Date(b.date));
  if(items.length===0){
    return `<div class="card" style="text-align:center; padding:30px 18px; color:var(--bone-dim); font-size:13px;">Tu plan está vacío. Añade tu primera publicación para arrancar el relanzamiento.</div>`;
  }
  return items.map(it=>{
    const t = POST_TYPES.find(x=>x.id===it.type);
    return `
      <div class="card" style="margin-bottom:10px; display:flex; align-items:center; gap:12px;">
        <div style="width:8px;height:8px;border-radius:50%;background:${t?.color||'#C45A3B'}; flex-shrink:0;"></div>
        <div style="flex:1; min-width:0;">
          <div style="font-size:12.5px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${it.title}</div>
          <div style="font-size:10.5px; color:var(--bone-dim); margin-top:2px; font-family:var(--font-mono);">${formatDateLong(it.date)} · ${t?.label||it.type}</div>
        </div>
        <button class="cal-item-delete" data-id="${it.id}" style="flex-shrink:0; width:26px; height:26px; border-radius:50%; background:rgba(245,242,236,0.06); display:flex; align-items:center; justify-content:center;">
          <svg viewBox="0 0 24 24" width="13" height="13" stroke="var(--bone-dim)" fill="none" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
    `;
  }).join('');
}

function formatDateLong(dateStr){
  const d = new Date(dateStr+'T00:00:00');
  const months = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

/* ---------- MODAL ---------- */
function openCalendarModal(prefillResult=null, presetDate=null){
  const existing = document.getElementById('calModal');
  if(existing) existing.remove();

  let title = '', type = 'post';
  if(prefillResult){
    type = prefillResult.type;
    if(prefillResult.type==='post') title = prefillResult.data.hook;
    if(prefillResult.type==='story') title = prefillResult.data.title;
    if(prefillResult.type==='reel') title = prefillResult.data.title;
  }
  const dateVal = presetDate || new Date().toISOString().slice(0,10);

  const modal = document.createElement('div');
  modal.id = 'calModal';
  modal.style.cssText = `position:fixed; inset:0; z-index:1000; display:flex; align-items:flex-end; justify-content:center; background:rgba(0,0,0,0.55); backdrop-filter:blur(3px);`;
  modal.innerHTML = `
    <div style="width:100%; max-width:520px; background:var(--asphalt-card); border-radius:24px 24px 0 0; padding:22px 22px 28px; animation:slideUp .3s cubic-bezier(.32,.72,0,1);">
      <div style="width:36px; height:4px; background:var(--line); border-radius:4px; margin:0 auto 18px;"></div>
      <div style="font-family:var(--font-display); font-size:17px; margin-bottom:16px;">Añadir al plan</div>

      <label style="font-size:11px; color:var(--bone-dim); font-family:var(--font-mono); text-transform:uppercase; letter-spacing:0.4px;">Título</label>
      <input id="modalTitle" type="text" value="${title.replace(/"/g,'&quot;')}" placeholder="Ej: Trail running en el Cerro de Santa Catalina" style="width:100%; margin:6px 0 16px; padding:12px 14px; background:var(--asphalt); border:1px solid var(--line); border-radius:12px; font-size:13px; color:var(--bone);">

      <label style="font-size:11px; color:var(--bone-dim); font-family:var(--font-mono); text-transform:uppercase; letter-spacing:0.4px;">Fecha</label>
      <input id="modalDate" type="date" value="${dateVal}" style="width:100%; margin:6px 0 16px; padding:12px 14px; background:var(--asphalt); border:1px solid var(--line); border-radius:12px; font-size:13px; color:var(--bone); color-scheme:dark;">

      <label style="font-size:11px; color:var(--bone-dim); font-family:var(--font-mono); text-transform:uppercase; letter-spacing:0.4px;">Tipo</label>
      <div style="display:flex; gap:8px; margin:8px 0 22px;">
        ${POST_TYPES.map(t=>`
          <button class="modal-type-btn" data-type="${t.id}" style="flex:1; padding:10px; border-radius:12px; font-size:12px; font-weight:700; border:1.5px solid ${type===t.id?t.color:'var(--line)'}; background:${type===t.id?t.color+'22':'transparent'}; color:${type===t.id?t.color:'var(--bone-dim)'};">${t.label}</button>
        `).join('')}
      </div>

      <div style="display:flex; gap:10px;">
        <button class="btn btn-ghost btn-block" id="modalCancel">Cancelar</button>
        <button class="btn btn-primary btn-block" id="modalSave">Guardar</button>
      </div>
    </div>
    <style>@keyframes slideUp{from{transform:translateY(100%);} to{transform:translateY(0);}}</style>
  `;
  document.body.appendChild(modal);

  let selectedType = type;
  modal.querySelectorAll('.modal-type-btn').forEach(b=>{
    b.addEventListener('click', ()=>{
      selectedType = b.dataset.type;
      modal.querySelectorAll('.modal-type-btn').forEach(x=>{
        const t = POST_TYPES.find(p=>p.id===x.dataset.type);
        const active = x.dataset.type===selectedType;
        x.style.border = `1.5px solid ${active?t.color:'var(--line)'}`;
        x.style.background = active? t.color+'22':'transparent';
        x.style.color = active? t.color:'var(--bone-dim)';
      });
    });
  });

  modal.addEventListener('click', (e)=>{ if(e.target===modal) modal.remove(); });
  document.getElementById('modalCancel').addEventListener('click', ()=> modal.remove());
  document.getElementById('modalSave').addEventListener('click', ()=>{
    const titleVal = document.getElementById('modalTitle').value.trim();
    const dateValFinal = document.getElementById('modalDate').value;
    if(!titleVal || !dateValFinal){ showToast('Completa título y fecha'); return; }
    STATE.calendar.push({ id:'c'+Date.now(), title:titleVal, date:dateValFinal, type:selectedType });
    saveCalendar();
    modal.remove();
    showToast('Añadido al plan', '🗓️');
    if(STATE.view==='calendar') renderCalendar();
  });
}
