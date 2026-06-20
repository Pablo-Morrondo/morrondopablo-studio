/* ===================================================================
   ASISTENTE DE CONTENIDO — versión basada en análisis de fotos
   Subes 1+ fotos -> la app analiza luz/color/composición con heurísticas
   técnicas (sin IA real, ver nota de coste) y sugiere formato, música,
   caption y hashtags.
=================================================================== */

const ContentState = {
  photos: [],          // array de {img, name}
  analysis: null,       // resultado del análisis agregado
  lastResult: null,
};

/* ---------- BANCOS DE CONTENIDO (genéricos, sin tema fijo) ---------- */
const CAPTION_HOOKS = {
  warm:[ // tonos cálidos, luz dorada
    'Esto es lo que queda cuando la luz hace bien su trabajo',
    'Un momento que no necesitaba más que estar ahí',
    'La hora bonita, otra vez ganando',
  ],
  cool:[ // tonos fríos, azulados, atmosféricos
    'Gris, bruma, y aun así con algo que contar',
    'Esto no sale en postal, pero es lo que hay de verdad',
    'A veces lo bonito es lo apagado',
  ],
  highContrast:[ // alto contraste, dramático
    'Luz dura, sombra más dura, foto que se queda',
    'No hacía falta más que esta luz',
    'Esto pedía blanco y negro a gritos',
  ],
  vivid:[ // muy saturado, colorido
    'Color a lo bestia, sin pedir perdón',
    'No sé si fue el sitio o la luz, pero menudo color',
    'Esto casi no necesita editarlo',
  ],
  neutral:[
    'Una de esas fotos que casi se hacen solas',
    'Lo cotidiano también merece su sitio aquí',
    'Sin grandes pretensiones, solo un buen momento',
  ],
};

const CAPTION_BODIES = [
  'Cuéntame qué te transmite a ti.',
  'A veces no hace falta más contexto que esto.',
  'Guárdalo si te ha gustado, ayuda más de lo que parece.',
  '¿Vosotros sois más de parar a mirar o de seguir caminando?',
  'Esto es justo el tipo de cosas por las que volví a esta cuenta.',
  'Llevaba tiempo queriendo compartir algo así.',
];

const HASHTAG_POOL = {
  warm:['#LuzDorada','#GoldenHour','#FotografíaCálida','#Atardecer'],
  cool:['#Atmósfera','#TonosFríos','#FotografíaDeAmbiente','#DíaGris'],
  highContrast:['#AltoContraste','#BlancoYNegro','#FotografíaDramática','#LuzYSombra'],
  vivid:['#ColorPuro','#FotografíaVibrante','#SaturaciónAlta'],
  neutral:['#MomentosCotidianos','#FotografíaEspontánea','#DetallesQueImportan'],
  base:['#Gijón','#Asturias','#FotografíaDeAutor','#ContenidoOriginal','#VidaReal'],
};

const MUSIC_BANK = {
  warm:[
    { title:'Indie folk cálido, guitarra acústica suave', vibe:'Para momentos dorados, atardeceres, calma' },
    { title:'Soul/R&B suave, voz cercana', vibe:'Buen acompañamiento para retratos y momentos lentos' },
    { title:'Lo-fi cálido con vinilo de fondo', vibe:'Nostalgia sin ser triste' },
  ],
  cool:[
    { title:'Ambient/atmosférico, sintetizadores suaves', vibe:'Encaja con niebla, mar gris, ciudad en calma' },
    { title:'Post-rock instrumental suave', vibe:'Da peso emocional sin necesitar letra' },
    { title:'Piano minimalista', vibe:'Funciona muy bien en reels lentos y contemplativos' },
  ],
  highContrast:[
    { title:'Cinematográfico con tensión creciente', vibe:'Para reels con cortes secos y mucho contraste visual' },
    { title:'Electrónica oscura, ritmo marcado', vibe:'Da fuerza dramática a blanco y negro o luz dura' },
  ],
  vivid:[
    { title:'Pop/indie animado, ritmo medio-alto', vibe:'Combina con color saturado y energía' },
    { title:'Afrobeat o latin suave', vibe:'Bueno para viajes y contenido con mucho color' },
    { title:'Funk ligero', vibe:'Aporta movimiento sin ser agresivo' },
  ],
  neutral:[
    { title:'Indie pop tranquilo', vibe:'Comodín que funciona en casi cualquier contenido del día a día' },
    { title:'Bossa nova o jazz suave', vibe:'Para contenido pausado, de calle o de café' },
  ],
};

const STORY_IDEAS = [
  { type:'Encuesta', icon:'📊', title:'"¿Os gusta más así o con otro estilo?"', detail:'Sticker de encuesta mostrando dos versiones editadas de la misma foto.' },
  { type:'Pregunta abierta', icon:'💬', title:'"¿Qué os transmite esta foto?"', detail:'Caja de preguntas para generar conversación directa con quien la vea.' },
  { type:'Detrás de cámaras', icon:'🎬', title:'El momento real antes del recorte', detail:'Vídeo corto o boomerang mostrando el contexto completo de la toma.' },
  { type:'Cuenta atrás / ubicación', icon:'📍', title:'Sticker de ubicación + texto breve', detail:'Sitúa dónde la hiciste, suma descubrimiento al contenido.' },
];

const REEL_STRUCTURES = [
  { hook:'Plano directo de la foto/momento más fuerte, sin explicación previa.', dev:'Recorrido por el resto de fotos del carrete, ritmo ágil, un corte cada 1-2s.', close:'Texto final breve + pregunta a la audiencia o CTA a guardar.' },
  { hook:'POV: cómo llegaste hasta ese momento (caminando, viajando, etc).', dev:'Construcción progresiva con las fotos en orden cronológico real.', close:'Reveal de la imagen final + frase corta que resuma el porqué.' },
  { hook:'Contraste fuerte entre la primera y la última foto del carrete.', dev:'Transición rápida mostrando el resto como contexto.', close:'CTA: "¿Cuál os gusta más, la primera o la última?"' },
];

/* ---------- RENDER ---------- */
function renderContent(){
  const el = document.getElementById('view-content');

  el.innerHTML = `
    <div class="fade-up" style="margin-top:6px;">
      <div class="section-eyebrow">Módulo 02</div>
      <h1 class="section-title">Asistente de ideas</h1>
      <p class="section-desc">Sube una o varias fotos. La app analiza luz, color y composición para sugerirte el formato, la música y el texto que mejor encajan.</p>
    </div>

    ${ContentState.photos.length === 0 ? renderUploadZone() : renderPhotoStrip()}

    <div id="contentResultArea"></div>
  `;

  const dz = document.getElementById('contentDropZone');
  if(dz) dz.addEventListener('click', ()=> document.getElementById('contentFileInput').click());

  const addMoreBtn = document.getElementById('btnAddMorePhotos');
  if(addMoreBtn) addMoreBtn.addEventListener('click', ()=> document.getElementById('contentFileInput').click());

  const clearBtn = document.getElementById('btnClearPhotos');
  if(clearBtn) clearBtn.addEventListener('click', ()=>{
    ContentState.photos = [];
    ContentState.analysis = null;
    ContentState.lastResult = null;
    renderContent();
  });

  document.querySelectorAll('.photo-thumb-remove').forEach(b=>{
    b.addEventListener('click', (e)=>{
      e.stopPropagation();
      const idx = parseInt(b.dataset.idx);
      ContentState.photos.splice(idx,1);
      ContentState.analysis = null;
      ContentState.lastResult = null;
      renderContent();
    });
  });

  const analyzeBtn = document.getElementById('btnAnalyze');
  if(analyzeBtn) analyzeBtn.addEventListener('click', runAnalysis);

  if(ContentState.lastResult) renderContentResult(ContentState.lastResult);
}

function renderUploadZone(){
  return `
    <div class="card fade-up" id="contentDropZone" style="border:1.5px dashed var(--line); text-align:center; padding:44px 20px; cursor:pointer;">
      <svg viewBox="0 0 24 24" width="30" height="30" stroke="var(--rust-bright)" fill="none" stroke-width="1.5" style="margin-bottom:12px;"><path d="M12 16V4M12 4l-4 4M12 4l4 4"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>
      <div style="font-weight:700; font-size:14px; margin-bottom:4px;">Sube una o varias fotos</div>
      <div style="font-size:11.5px; color:var(--bone-dim);">Una sola foto → ideas de post o story · Varias → también te sugiere si dan para reel</div>
    </div>
  `;
}

function renderPhotoStrip(){
  return `
    <div class="fade-up" style="margin-bottom:18px;">
      <div style="display:flex; gap:8px; overflow-x:auto; padding-bottom:6px; margin-bottom:12px;">
        ${ContentState.photos.map((p,idx)=>`
          <div style="position:relative; flex-shrink:0; width:72px; height:72px; border-radius:12px; overflow:hidden; border:1px solid var(--line-soft);">
            <img src="${p.dataUrl}" style="width:100%; height:100%; object-fit:cover; display:block;">
            <button class="photo-thumb-remove" data-idx="${idx}" style="position:absolute; top:3px; right:3px; width:18px; height:18px; border-radius:50%; background:rgba(0,0,0,0.65); display:flex; align-items:center; justify-content:center;">
              <svg viewBox="0 0 24 24" width="10" height="10" stroke="#fff" fill="none" stroke-width="2.5"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
          </div>
        `).join('')}
        <button id="btnAddMorePhotos" style="flex-shrink:0; width:72px; height:72px; border-radius:12px; border:1.5px dashed var(--line); display:flex; align-items:center; justify-content:center; color:var(--bone-dim);">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </div>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-ghost btn-sm" id="btnClearPhotos" style="flex:1;">Vaciar</button>
        <button class="btn btn-primary btn-sm" id="btnAnalyze" style="flex:2;">
          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>
          Analizar y sugerir
        </button>
      </div>
    </div>
  `;
}

/* ---------- ANÁLISIS TÉCNICO DE IMAGEN ---------- */
function analyzeImageBasic(img){
  const c = document.createElement('canvas');
  const size = 100;
  c.width = size; c.height = size;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, size, size);
  const { data } = ctx.getImageData(0,0,size,size);

  let sumR=0,sumG=0,sumB=0,sumLum=0,sumSat=0;
  let prevLum = null, edgeSum = 0, edgeCount=0;
  const total = size*size;

  for(let i=0;i<data.length;i+=4){
    const r=data[i],g=data[i+1],b=data[i+2];
    const lum = 0.299*r+0.587*g+0.114*b;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    const sat = max===0 ? 0 : (max-min)/max;
    sumR+=r; sumG+=g; sumB+=b; sumLum+=lum; sumSat+=sat;
    if(prevLum!==null){ edgeSum += Math.abs(lum-prevLum); edgeCount++; }
    prevLum = lum;
  }

  const avgLum = sumLum/total;
  const avgR = sumR/total, avgG = sumG/total, avgB = sumB/total;
  const avgSat = sumSat/total;
  const edginess = edgeCount? edgeSum/edgeCount : 0; // proxy de "textura/detalle/movimiento visual"

  return { avgLum, avgR, avgG, avgB, avgSat, edginess };
}

function classifyMood(stats){
  const warmth = stats.avgR - stats.avgB;
  if(stats.avgSat > 0.5) return 'vivid';
  if(stats.edginess > 28 && stats.avgSat < 0.28) return 'highContrast';
  if(warmth > 14) return 'warm';
  if(warmth < -10) return 'cool';
  return 'neutral';
}

function runAnalysis(){
  const btn = document.getElementById('btnAnalyze');
  btn.disabled = true;
  btn.innerHTML = `<span style="display:inline-block; width:13px; height:13px; border:2px solid rgba(255,255,255,0.3); border-top-color:#fff; border-radius:50%; animation:spin .7s linear infinite;"></span> Analizando...`;
  if(!document.getElementById('spinStyle')){
    const s = document.createElement('style'); s.id='spinStyle';
    s.textContent = '@keyframes spin{to{transform:rotate(360deg);}}';
    document.head.appendChild(s);
  }

  setTimeout(()=>{
    const allStats = ContentState.photos.map(p => analyzeImageBasic(p.img));
    const n = allStats.length;
    const agg = {
      avgLum: allStats.reduce((s,x)=>s+x.avgLum,0)/n,
      avgR: allStats.reduce((s,x)=>s+x.avgR,0)/n,
      avgG: allStats.reduce((s,x)=>s+x.avgG,0)/n,
      avgB: allStats.reduce((s,x)=>s+x.avgB,0)/n,
      avgSat: allStats.reduce((s,x)=>s+x.avgSat,0)/n,
      edginess: allStats.reduce((s,x)=>s+x.edginess,0)/n,
    };
    const mood = classifyMood(agg);

    // variación entre fotos -> si hay mucha diversidad de luz/color, sugiere más "narrativa" (reel)
    const lumValues = allStats.map(s=>s.avgLum);
    const lumVariance = Math.max(...lumValues) - Math.min(...lumValues);

    let formatSuggestion;
    if(n === 1){
      formatSuggestion = agg.edginess > 25 || agg.avgSat > 0.45
        ? { type:'post', reason:'Una sola imagen con fuerza visual propia — funciona bien como post individual.' }
        : { type:'story', reason:'Encaja bien como contenido espontáneo de story, sin necesidad de carrete.' };
    } else if(n >= 2 && n <= 4){
      formatSuggestion = lumVariance > 60
        ? { type:'reel', reason:`Las ${n} fotos tienen bastante variación de luz entre sí — eso suele funcionar mejor como secuencia en reel que como carrete estático.` }
        : { type:'post', reason:`Buen conjunto homogéneo para un carrete de post — las ${n} fotos comparten una misma atmósfera.` };
    } else {
      formatSuggestion = { type:'reel', reason:`Con ${n} fotos tienes material de sobra para construir una narrativa visual en reel.` };
    }

    ContentState.analysis = { mood, agg, formatSuggestion, n };
    ContentState.lastResult = buildContentResult(ContentState.analysis);
    renderContentResult(ContentState.lastResult);

    btn.disabled = false;
    btn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg> Analizar de nuevo`;
  }, 500);
}

function buildContentResult(analysis){
  const { mood, formatSuggestion, n } = analysis;
  const hookBank = CAPTION_HOOKS[mood];
  const hook = hookBank[Math.floor(Math.random()*hookBank.length)];
  const body = CAPTION_BODIES[Math.floor(Math.random()*CAPTION_BODIES.length)];
  const tags = [...HASHTAG_POOL[mood], ...HASHTAG_POOL.base].slice(0,7);
  const music = MUSIC_BANK[mood][Math.floor(Math.random()*MUSIC_BANK[mood].length)];

  let extra = null;
  if(formatSuggestion.type === 'story'){
    extra = STORY_IDEAS[Math.floor(Math.random()*STORY_IDEAS.length)];
  }
  if(formatSuggestion.type === 'reel'){
    extra = REEL_STRUCTURES[Math.floor(Math.random()*REEL_STRUCTURES.length)];
  }

  return { mood, n, formatSuggestion, hook, body, tags, music, extra };
}

/* ---------- RENDER RESULTADO ---------- */
const MOOD_LABELS = {
  warm:{ label:'Cálido', color:'#E06E4A' },
  cool:{ label:'Frío / Atmosférico', color:'#7BA0A8' },
  highContrast:{ label:'Alto contraste', color:'#D9D3C6' },
  vivid:{ label:'Muy saturado', color:'#C45A3B' },
  neutral:{ label:'Neutro', color:'#A89C87' },
};
const FORMAT_LABELS = { post:'Post', story:'Story', reel:'Reel' };

function renderContentResult(result){
  const area = document.getElementById('contentResultArea');
  const moodInfo = MOOD_LABELS[result.mood];

  area.innerHTML = `
    <div class="card fade-up" style="margin-bottom:14px; border-color:rgba(196,90,59,0.25);">
      <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
        <span style="width:8px;height:8px;border-radius:50%;background:${moodInfo.color};"></span>
        <span style="font-family:var(--font-mono); font-size:10px; text-transform:uppercase; letter-spacing:0.5px; color:var(--bone-dim);">${result.n} foto${result.n>1?'s':''} · Tono ${moodInfo.label}</span>
      </div>
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
        <div style="font-family:var(--font-display); font-size:20px; color:var(--rust-bright);">${FORMAT_LABELS[result.formatSuggestion.type]}</div>
        <div style="font-size:10px; font-family:var(--font-mono); background:rgba(196,90,59,0.15); color:var(--rust-bright); padding:3px 8px; border-radius:8px;">SUGERIDO</div>
      </div>
      <div style="font-size:12.5px; color:var(--bone-dim); line-height:1.5;">${result.formatSuggestion.reason}</div>
    </div>

    <div class="card fade-up" style="margin-bottom:14px;">
      <div class="section-eyebrow" style="margin-bottom:10px;">Texto sugerido</div>
      <div style="font-family:var(--font-display); font-size:15px; line-height:1.3; margin-bottom:8px;">${result.hook}</div>
      <div style="font-size:13px; color:var(--bone-dim); line-height:1.5; margin-bottom:14px;">${result.body}</div>
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;">
        ${result.tags.map(t=>`<span style="font-family:var(--font-mono); font-size:10px; background:rgba(196,90,59,0.12); color:var(--rust-bright); padding:5px 9px; border-radius:8px;">${t}</span>`).join('')}
      </div>
      <button class="btn btn-ghost btn-sm btn-block" id="btnCopyContentText">Copiar texto</button>
    </div>

    <div class="card fade-up" style="margin-bottom:14px;">
      <div class="section-eyebrow" style="margin-bottom:10px;">🎵 Sugerencia de música</div>
      <div style="font-weight:700; font-size:13px; margin-bottom:4px;">${result.music.title}</div>
      <div style="font-size:12px; color:var(--bone-dim); line-height:1.5;">${result.music.vibe}</div>
    </div>

    ${result.formatSuggestion.type === 'story' ? renderStoryExtra(result.extra) : ''}
    ${result.formatSuggestion.type === 'reel' ? renderReelExtra(result.extra) : ''}

    <button class="btn btn-primary btn-block fade-up" id="btnAddToCalendar" style="margin-top:4px;">+ Añadir al plan</button>
  `;

  const copyBtn = document.getElementById('btnCopyContentText');
  if(copyBtn) copyBtn.addEventListener('click', ()=>{
    const text = `${result.hook}\n\n${result.body}\n\n${result.tags.join(' ')}`;
    navigator.clipboard.writeText(text).then(()=> showToast('Texto copiado', '📋'))
      .catch(()=> showToast('No se pudo copiar'));
  });

  const addBtn = document.getElementById('btnAddToCalendar');
  if(addBtn) addBtn.addEventListener('click', ()=>{
    openCalendarModal({ type:result.formatSuggestion.type, data:{ hook:result.hook, title:result.hook, body:result.body, tags:result.tags } });
  });
}

function renderStoryExtra(extra){
  return `
    <div class="card fade-up" style="margin-bottom:14px;">
      <div class="section-eyebrow" style="margin-bottom:10px;">Formato de story</div>
      <div style="display:flex; align-items:flex-start; gap:12px;">
        <div style="font-size:24px; flex-shrink:0;">${extra.icon}</div>
        <div>
          <div style="font-weight:700; font-size:13px; margin-bottom:4px;">${extra.title}</div>
          <div style="font-size:12px; color:var(--bone-dim); line-height:1.5;">${extra.detail}</div>
        </div>
      </div>
    </div>
  `;
}

function renderReelExtra(extra){
  return `
    <div class="card fade-up" style="margin-bottom:14px;">
      <div class="section-eyebrow" style="margin-bottom:10px;">Estructura de reel</div>
      ${reelStep('0-3s','GANCHO', extra.hook, '#E06E4A')}
      ${reelStep('3-15s','DESARROLLO', extra.dev, '#D4C4A8')}
      ${reelStep('15-20s','CIERRE', extra.close, '#5B6B4F')}
    </div>
  `;
}

function reelStep(time,label,text,color){
  return `
    <div style="display:flex; gap:12px; margin-bottom:12px;">
      <div style="flex-shrink:0; width:50px;">
        <div style="font-family:var(--font-mono); font-size:9px; color:${color}; font-weight:700;">${time}</div>
      </div>
      <div style="flex:1; border-left:2px solid ${color}; padding-left:11px;">
        <div style="font-family:var(--font-mono); font-size:9px; letter-spacing:0.5px; color:${color}; margin-bottom:3px;">${label}</div>
        <div style="font-size:12px; line-height:1.5; color:var(--bone-dim);">${text}</div>
      </div>
    </div>
  `;
}

/* ---------- FILE UPLOAD (multi-foto) ---------- */
function ensureContentFileInput(){
  if(document.getElementById('contentFileInput')) return;
  const input = document.createElement('input');
  input.type = 'file';
  input.id = 'contentFileInput';
  input.accept = 'image/*';
  input.multiple = true;
  input.style.display = 'none';
  document.body.appendChild(input);
  input.addEventListener('change', (e)=>{
    const files = Array.from(e.target.files || []);
    let pending = files.length;
    if(!pending) return;
    files.forEach(file=>{
      const reader = new FileReader();
      reader.onload = (ev)=>{
        const img = new Image();
        img.onload = ()=>{
          ContentState.photos.push({ img, name:file.name, dataUrl: ev.target.result });
          pending--;
          if(pending===0){
            ContentState.analysis = null;
            ContentState.lastResult = null;
            renderContent();
          }
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  });
}
ensureContentFileInput();
