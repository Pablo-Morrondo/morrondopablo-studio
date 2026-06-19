/* ===================================================================
   EDITOR DE FOTOS — estilo ajustes nativos iPhone
=================================================================== */

const ADJUSTMENTS_DEFAULT = {
  exposure: 0,      // -100 a 100
  brilliance: 0,    // -100 a 100 (brillo de sombras/medios sin quemar)
  contrast: 0,      // -100 a 100
  highlights: 0,    // -100 a 100
  shadows: 0,       // -100 a 100  (negros)
  saturation: 0,    // -100 a 100
  vibrance: 0,       // -100 a 100
  warmth: 0,        // -100 a 100 (temperatura)
  tint: 0,          // -100 a 100
  sharpness: 0,     // 0 a 100
  definition: 0,    // -100 a 100 (claridad/structure)
  noiseReduction: 0,// 0 a 100
  vignette: 0,      // 0 a 100
};

const ADJ_LIST = [
  { key:'exposure', label:'Exposición', icon:'☀️', min:-100, max:100 },
  { key:'brilliance', label:'Brillo', icon:'✨', min:-100, max:100 },
  { key:'contrast', label:'Contraste', icon:'◐', min:-100, max:100 },
  { key:'highlights', label:'Realce de blancos', icon:'⬜', min:-100, max:100 },
  { key:'shadows', label:'Realce de negros', icon:'⬛', min:-100, max:100 },
  { key:'saturation', label:'Saturación', icon:'🎨', min:-100, max:100 },
  { key:'vibrance', label:'Vibración', icon:'🌈', min:-100, max:100 },
  { key:'warmth', label:'Calidez', icon:'🔥', min:-100, max:100 },
  { key:'tint', label:'Tono', icon:'💧', min:-100, max:100 },
  { key:'sharpness', label:'Nitidez', icon:'🔪', min:0, max:100 },
  { key:'definition', label:'Definición', icon:'🔍', min:-100, max:100 },
  { key:'noiseReduction', label:'Reducción de ruido', icon:'🌫️', min:0, max:100 },
  { key:'vignette', label:'Viñeta', icon:'⭕', min:0, max:100 },
];

const PRESETS = [
  {
    id:'cinematic-warm', name:'Cálido Cinematográfico', desc:'Sombras con cuerpo, luces doradas',
    swatch:'linear-gradient(135deg,#caa15b,#5a3e2b)',
    values:{ exposure:4, brilliance:6, contrast:18, highlights:-22, shadows:14, saturation:-6, vibrance:18, warmth:32, tint:4, sharpness:18, definition:14, noiseReduction:10, vignette:24 }
  },
  {
    id:'clean-contrast', name:'Contraste Limpio', desc:'Blancos puros, negros profundos',
    swatch:'linear-gradient(135deg,#f5f2ec,#2a2a2a)',
    values:{ exposure:6, brilliance:2, contrast:34, highlights:8, shadows:-18, saturation:6, vibrance:10, warmth:-4, tint:0, sharpness:30, definition:24, noiseReduction:6, vignette:8 }
  },
  {
    id:'asturias-earth', name:'Tonos Tierra · Asturias', desc:'Verde musgo, piedra y bruma',
    swatch:'linear-gradient(135deg,#6b7a52,#8a7355)',
    values:{ exposure:2, brilliance:8, contrast:10, highlights:-12, shadows:10, saturation:-14, vibrance:22, warmth:10, tint:-8, sharpness:16, definition:18, noiseReduction:14, vignette:18 }
  },
  {
    id:'dramatic-bw', name:'Blanco y Negro Dramático', desc:'Monocromo, alto contraste',
    swatch:'linear-gradient(135deg,#e8e8e8,#0a0a0a)',
    values:{ exposure:8, brilliance:4, contrast:42, highlights:-10, shadows:-20, saturation:-100, vibrance:0, warmth:0, tint:0, sharpness:32, definition:30, noiseReduction:8, vignette:30 }
  },
  {
    id:'travel-pastel', name:'Viaje Pastel', desc:'Luminoso, suave, aireado',
    swatch:'linear-gradient(135deg,#f3d9c4,#a9c6c9)',
    values:{ exposure:14, brilliance:18, contrast:-10, highlights:-30, shadows:22, saturation:-8, vibrance:14, warmth:14, tint:6, sharpness:10, definition:4, noiseReduction:16, vignette:4 }
  },
  {
    id:'street-raw', name:'Calle Cruda', desc:'Texturizado, directo, editorial',
    swatch:'linear-gradient(135deg,#9a9a9a,#3a3530)',
    values:{ exposure:0, brilliance:-4, contrast:26, highlights:-6, shadows:-12, saturation:-20, vibrance:8, warmth:-6, tint:2, sharpness:36, definition:34, noiseReduction:0, vignette:14 }
  },
];

const CROP_RATIOS = [
  { id:'free', label:'Libre', ratio:null },
  { id:'1:1', label:'1:1', ratio:1 },
  { id:'4:5', label:'4:5', ratio:4/5 },
  { id:'9:16', label:'9:16', ratio:9/16 },
];

const EditorState = {
  adjustments: {...ADJUSTMENTS_DEFAULT},
  activePreset: null,
  cropRatio: 'free',
  showCompare: false,
  comparePos: 50,
  imgEl: null,
  naturalW: 0, naturalH: 0,
};

function renderEditor(){
  const el = document.getElementById('view-editor');

  if(!STATE.photo.img){
    el.innerHTML = `
      <div class="fade-up" style="margin-top:6px;">
        <div class="section-eyebrow">Módulo 01</div>
        <h1 class="section-title">Editor de fotos</h1>
        <p class="section-desc">Sube una imagen y ajústala con los mismos controles del editor del iPhone, o aplica un estilo en un toque.</p>
      </div>

      <div class="card fade-up" id="dropZone" style="border:1.5px dashed var(--line); text-align:center; padding:50px 20px; cursor:pointer; transition:border-color .2s, background .2s;">
        <svg viewBox="0 0 24 24" width="34" height="34" stroke="var(--rust-bright)" fill="none" stroke-width="1.5" style="margin-bottom:14px;"><path d="M12 16V4M12 4l-4 4M12 4l4 4"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>
        <div style="font-weight:700; font-size:14.5px; margin-bottom:5px;">Toca para subir una foto</div>
        <div style="font-size:11.5px; color:var(--bone-dim);">JPG o PNG · se procesa en tu dispositivo</div>
      </div>

      <div class="fade-up" style="margin-top:22px;">
        <div class="section-eyebrow">Estilos disponibles</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          ${PRESETS.map(p => `
            <div class="card" style="padding:12px;">
              <div style="width:100%; aspect-ratio:1.4; border-radius:10px; background:${p.swatch}; margin-bottom:9px;"></div>
              <div style="font-size:12px; font-weight:800;">${p.name}</div>
              <div style="font-size:10.5px; color:var(--bone-dim); margin-top:2px;">${p.desc}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    document.getElementById('dropZone').addEventListener('click', ()=> document.getElementById('fileInput').click());
    return;
  }

  el.innerHTML = `
    <div class="fade-up" style="margin-top:6px; display:flex; align-items:center; justify-content:space-between;">
      <div>
        <div class="section-eyebrow" style="margin-bottom:4px;">Editando</div>
        <div style="font-family:var(--font-display); font-size:18px;">${STATE.photo.fileName || 'foto.jpg'}</div>
      </div>
      <button class="btn btn-ghost btn-sm" id="btnNewPhoto">Cambiar foto</button>
    </div>

    <div class="fade-up" style="display:flex; gap:8px; margin-top:14px;">
      <button class="btn btn-block" id="btnAutoEnhance" style="background:linear-gradient(160deg, var(--sand), #b8a17e); color:var(--asphalt); flex:1;">
        <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" fill="none" stroke-width="2.2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>
        Auto-retoque
      </button>
      <button class="btn btn-block" id="btnAiEnhance" style="background:rgba(196,90,59,0.14); border:1px solid rgba(196,90,59,0.4); color:var(--rust-bright); flex:1;">
        <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" fill="none" stroke-width="2"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>
        Retoque con IA
      </button>
    </div>

    <div class="card fade-up" style="margin-top:14px; padding:10px; position:relative; overflow:hidden;">
      <div id="canvasWrap" style="position:relative; width:100%; border-radius:14px; overflow:hidden; background:#000; display:flex; align-items:center; justify-content:center;">
        <canvas id="photoCanvas" style="max-width:100%; display:block;"></canvas>
        <canvas id="origCanvas" style="max-width:100%; display:none;"></canvas>
        <div id="compareHandle" style="display:none; position:absolute; top:0; bottom:0; width:2px; background:var(--bone); cursor:ew-resize; z-index:10;">
          <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:34px; height:34px; border-radius:50%; background:var(--bone); display:flex; align-items:center; justify-content:center; box-shadow:0 2px 10px rgba(0,0,0,0.4);">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="var(--asphalt)" fill="none" stroke-width="2.4"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>
          </div>
        </div>
        <div id="compareLabelBefore" style="display:none; position:absolute; top:10px; left:10px; font-family:var(--font-mono); font-size:9px; background:rgba(0,0,0,0.55); padding:4px 9px; border-radius:20px; letter-spacing:0.5px;">ANTES</div>
        <div id="compareLabelAfter" style="display:none; position:absolute; top:10px; right:10px; font-family:var(--font-mono); font-size:9px; background:rgba(196,90,59,0.85); padding:4px 9px; border-radius:20px; letter-spacing:0.5px;">DESPUÉS</div>
      </div>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <button class="btn btn-ghost btn-sm" id="btnCompare" style="flex:1;">
          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="2"><path d="M8 7L4 12l4 5M16 7l4 5-4 5"/></svg>
          Antes / Después
        </button>
        <button class="btn btn-ghost btn-sm" id="btnReset" style="flex:1;">Restablecer</button>
      </div>
    </div>

    <!-- CROP -->
    <div class="fade-up" style="margin-top:18px;">
      <div class="section-eyebrow">Recorte para Instagram</div>
      <div style="display:flex; gap:8px;">
        ${CROP_RATIOS.map(r => `
          <button class="btn btn-sm crop-btn" data-ratio="${r.id}" style="flex:1; ${EditorState.cropRatio===r.id ? 'background:var(--rust); color:var(--bone);' : 'background:var(--asphalt-card); border:1px solid var(--line-soft);'}">${r.label}</button>
        `).join('')}
      </div>
    </div>

    <!-- PRESETS -->
    <div class="fade-up" style="margin-top:20px;">
      <div class="section-eyebrow">Estilos fotográficos</div>
      <div style="display:flex; gap:10px; overflow-x:auto; padding-bottom:8px; margin:0 -2px;">
        ${PRESETS.map(p => `
          <button class="preset-btn" data-preset="${p.id}" style="flex-shrink:0; width:88px; text-align:left; border-radius:14px; overflow:hidden; border:2px solid ${EditorState.activePreset===p.id?'var(--rust-bright)':'transparent'}; background:var(--asphalt-card);">
            <div style="width:100%; height:62px; background:${p.swatch};"></div>
            <div style="padding:7px 8px;">
              <div style="font-size:10px; font-weight:800; line-height:1.2;">${p.name}</div>
            </div>
          </button>
        `).join('')}
      </div>
    </div>

    <!-- SLIDERS -->
    <div class="fade-up" style="margin-top:20px;">
      <div class="section-eyebrow">Ajustes manuales</div>
      <div class="card" style="padding:6px 16px;">
        ${ADJ_LIST.map((a,i) => sliderRow(a, i===ADJ_LIST.length-1)).join('')}
      </div>
    </div>

    <!-- EXPORT -->
    <div class="fade-up" style="margin-top:22px; display:flex; flex-direction:column; gap:10px;">
      <button class="btn btn-primary btn-block" id="btnDownload">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" stroke-width="2"><path d="M12 4v12M12 16l-4-4M12 16l4-4"/><path d="M4 18v1.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V18"/></svg>
        Descargar en alta calidad
      </button>
      <button class="btn btn-ig btn-block" id="btnOpenIG">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2c2.7 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.55.55.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43.05 1.06.06 1.42.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.76 4.9 4.9 0 0 1-1.76 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.42.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.76-1.15 4.9 4.9 0 0 1-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.7 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76A4.9 4.9 0 0 1 5.44.54C6.08.29 6.81.12 7.87.07 8.94.01 9.3 0 12 0Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.2-8.4a1.17 1.17 0 1 1 0-2.34 1.17 1.17 0 0 1 0 2.34Z" transform="translate(0,2)"/></svg>
        Abrir Instagram para subirla
      </button>
      <div style="font-size:10.5px; color:var(--bone-dim); text-align:center; line-height:1.5; padding:0 10px;">
        Descarga primero la foto. Al pulsar "Abrir Instagram" se abrirá la app o web para que la subas tú con un toque — Instagram no permite publicar automáticamente desde apps externas.
      </div>
    </div>
  `;

  bindEditorEvents();
  drawCanvas();
}

function sliderRow(a, isLast){
  const val = EditorState.adjustments[a.key];
  const pct = ((val - a.min) / (a.max - a.min)) * 100;
  return `
    <div class="slider-row" style="padding:13px 0; ${isLast?'':'border-bottom:1px solid var(--line-soft);'}">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span style="font-size:12.5px; font-weight:600; display:flex; align-items:center; gap:7px;">
          <span style="font-size:13px;">${a.icon}</span>${a.label}
        </span>
        <span class="slider-val" data-valfor="${a.key}" style="font-family:var(--font-mono); font-size:11px; color:var(--rust-bright); min-width:32px; text-align:right;">${val}</span>
      </div>
      <input type="range" class="adj-slider" data-key="${a.key}" min="${a.min}" max="${a.max}" value="${val}"
        style="width:100%; accent-color:var(--rust-bright); height:4px; background:linear-gradient(90deg, var(--rust) ${pct}%, var(--line) ${pct}%); border-radius:4px; -webkit-appearance:none; appearance:none; outline:none;">
    </div>
  `;
}

function bindEditorEvents(){
  document.getElementById('btnNewPhoto').addEventListener('click', ()=>{
    STATE.photo.img = null;
    EditorState.adjustments = {...ADJUSTMENTS_DEFAULT};
    EditorState.activePreset = null;
    renderEditor();
  });

  document.querySelectorAll('.crop-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      EditorState.cropRatio = btn.dataset.ratio;
      EditorState.showCompare = false;
      renderEditor();
    });
  });

  document.querySelectorAll('.preset-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const preset = PRESETS.find(p=>p.id===btn.dataset.preset);
      EditorState.adjustments = {...ADJUSTMENTS_DEFAULT, ...preset.values};
      EditorState.activePreset = preset.id;
      EditorState.showCompare = false;
      renderEditor();
      showToast(`Estilo "${preset.name}" aplicado`, '🎞️');
    });
  });

  document.querySelectorAll('.adj-slider').forEach(slider=>{
    slider.addEventListener('input', (e)=>{
      const key = e.target.dataset.key;
      EditorState.adjustments[key] = parseInt(e.target.value);
      EditorState.activePreset = null;
      const valEl = document.querySelector(`[data-valfor="${key}"]`);
      if(valEl) valEl.textContent = e.target.value;
      const a = ADJ_LIST.find(x=>x.key===key);
      const pct = ((e.target.value - a.min)/(a.max-a.min))*100;
      e.target.style.background = `linear-gradient(90deg, var(--rust) ${pct}%, var(--line) ${pct}%)`;
      if(EditorState.showCompare){ EditorState.showCompare = false; setupCompareUI(); }
      drawCanvas();
    });
  });

  document.getElementById('btnReset').addEventListener('click', ()=>{
    EditorState.adjustments = {...ADJUSTMENTS_DEFAULT};
    EditorState.activePreset = null;
    EditorState.showCompare = false;
    renderEditor();
    showToast('Ajustes restablecidos');
  });

  const btnCompare = document.getElementById('btnCompare');
  btnCompare.addEventListener('click', ()=>{
    EditorState.showCompare = !EditorState.showCompare;
    setupCompareUI();
  });

  document.getElementById('btnDownload').addEventListener('click', downloadPhoto);
  document.getElementById('btnOpenIG').addEventListener('click', openInstagram);
  document.getElementById('btnAutoEnhance').addEventListener('click', autoEnhancePhoto);
  document.getElementById('btnAiEnhance').addEventListener('click', aiEnhancePhoto);
}

/* ---------- CANVAS RENDERING ---------- */
function getCropDims(natW, natH){
  const r = CROP_RATIOS.find(c=>c.id===EditorState.cropRatio).ratio;
  if(!r) return { w:natW, h:natH, x:0, y:0 };
  const currentRatio = natW/natH;
  let w,h;
  if(currentRatio > r){ h = natH; w = h*r; } else { w = natW; h = w/r; }
  return { w, h, x:(natW-w)/2, y:(natH-h)/2 };
}

function drawCanvas(){
  if(!STATE.photo.img) return;
  const canvas = document.getElementById('photoCanvas');
  const ctx = canvas.getContext('2d');
  const img = STATE.photo.img;

  const crop = getCropDims(img.naturalWidth, img.naturalHeight);
  const maxDim = 900;
  const scale = Math.min(1, maxDim/Math.max(crop.w, crop.h));
  canvas.width = crop.w*scale;
  canvas.height = crop.h*scale;

  ctx.filter = buildFilterString();
  ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, canvas.width, canvas.height);
  ctx.filter = 'none';

  applyVignette(ctx, canvas.width, canvas.height, EditorState.adjustments.vignette);
  if(EditorState.adjustments.noiseReduction > 0){
    canvas.style.imageRendering = 'auto';
  }

  // origCanvas para comparación
  const origCanvas = document.getElementById('origCanvas');
  origCanvas.width = canvas.width;
  origCanvas.height = canvas.height;
  const octx = origCanvas.getContext('2d');
  octx.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, origCanvas.width, origCanvas.height);
}

function buildFilterString(){
  const a = EditorState.adjustments;
  // Realce de blancos (highlights) y negros (shadows) se aproximan combinando
  // brightness/contrast: bajar highlights = menos brillo en luces -> contrast++,
  // subir shadows = abrir negros -> brightness++ y contrast--
  const tonalBrightness = (a.shadows/100)*0.18 - (a.highlights/100)*0.06;
  const tonalContrast = -(a.shadows/100)*0.12 + (a.highlights/100)*0.18;

  const brightness = 1 + (a.exposure/100)*0.6 + (a.brilliance/100)*0.25 + tonalBrightness;
  const contrast = 1 + (a.contrast/100)*0.7 + tonalContrast;
  const saturate = 1 + (a.saturation/100)*0.9 + (a.vibrance/100)*0.45;
  const sepiaFromWarmth = a.warmth > 0 ? (a.warmth/100)*0.25 : 0;
  const hueRotate = (-a.warmth*0.35) + (a.tint*0.5);
  let blur = 0;
  if(a.noiseReduction > 0) blur = (a.noiseReduction/100)*0.6;
  const sharpenProxy = a.sharpness > 0 || a.definition > 0 ? 1 + ((a.sharpness+Math.max(a.definition,0))/100)*0.12 : 1;

  return [
    `brightness(${Math.max(brightness*sharpenProxy, 0.1)})`,
    `contrast(${Math.max(contrast, 0.1)})`,
    `saturate(${Math.max(saturate,0)})`,
    sepiaFromWarmth ? `sepia(${sepiaFromWarmth})` : '',
    `hue-rotate(${hueRotate}deg)`,
    blur ? `blur(${blur}px)` : '',
  ].filter(Boolean).join(' ');
}

function applyVignette(ctx, w, h, amount){
  if(amount <= 0) return;
  const grad = ctx.createRadialGradient(w/2,h/2, Math.min(w,h)*0.3, w/2,h/2, Math.max(w,h)*0.72);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, `rgba(0,0,0,${(amount/100)*0.65})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,w,h);
}

/* ---------- COMPARE SLIDER ---------- */
function setupCompareUI(){
  const wrap = document.getElementById('canvasWrap');
  const photoCanvas = document.getElementById('photoCanvas');
  const origCanvas = document.getElementById('origCanvas');
  const handle = document.getElementById('compareHandle');
  const labelB = document.getElementById('compareLabelBefore');
  const labelA = document.getElementById('compareLabelAfter');
  const btnCompare = document.getElementById('btnCompare');

  // limpia listeners globales de una instancia anterior, si los hay
  if(window._compareMove) window.removeEventListener('mousemove', window._compareMove);
  if(window._compareUp) window.removeEventListener('mouseup', window._compareUp);
  if(window._compareTouchMove) window.removeEventListener('touchmove', window._compareTouchMove);
  if(window._compareTouchEnd) window.removeEventListener('touchend', window._compareTouchEnd);

  if(!EditorState.showCompare){
    origCanvas.style.display = 'none';
    handle.style.display = 'none';
    labelB.style.display = 'none';
    labelA.style.display = 'none';
    photoCanvas.style.clipPath = 'none';
    btnCompare.style.background = 'var(--asphalt-card)';
    return;
  }

  btnCompare.style.background = 'rgba(196,90,59,0.25)';
  origCanvas.style.display = 'block';
  origCanvas.style.position = 'absolute';
  origCanvas.style.top = '0'; origCanvas.style.left = '0';
  handle.style.display = 'block';
  labelB.style.display = 'block';
  labelA.style.display = 'block';

  EditorState.comparePos = 50;
  updateComparePos();

  let dragging = false;
  const startDrag = ()=> dragging = true;
  const stopDrag = ()=> dragging = false;
  const onMove = (clientX)=>{
    if(!dragging) return;
    const rect = wrap.getBoundingClientRect();
    let pct = ((clientX - rect.left)/rect.width)*100;
    pct = Math.max(0, Math.min(100, pct));
    EditorState.comparePos = pct;
    updateComparePos();
  };

  handle.onmousedown = (e)=>{ e.stopPropagation(); startDrag(); };
  wrap.onmousedown = (e)=>{ startDrag(); onMove(e.clientX); };

  window._compareMove = (e)=> onMove(e.clientX);
  window._compareUp = stopDrag;
  window.addEventListener('mousemove', window._compareMove);
  window.addEventListener('mouseup', window._compareUp);

  handle.ontouchstart = (e)=>{ e.stopPropagation(); startDrag(); };
  wrap.ontouchstart = (e)=>{ startDrag(); onMove(e.touches[0].clientX); };

  window._compareTouchMove = (e)=> onMove(e.touches[0].clientX);
  window._compareTouchEnd = stopDrag;
  wrap.addEventListener('touchmove', window._compareTouchMove);
  window.addEventListener('touchend', window._compareTouchEnd);
}

function updateComparePos(){
  const photoCanvas = document.getElementById('photoCanvas');
  const handle = document.getElementById('compareHandle');
  const pct = EditorState.comparePos;
  photoCanvas.style.clipPath = `inset(0 0 0 ${pct}%)`;
  handle.style.left = `calc(${pct}% - 1px)`;
}

/* ---------- EXPORT ACTIONS ---------- */
function downloadPhoto(){
  const canvas = document.getElementById('photoCanvas');
  // re-render at full resolution for export
  const exportCanvas = document.createElement('canvas');
  const img = STATE.photo.img;
  const crop = getCropDims(img.naturalWidth, img.naturalHeight);
  exportCanvas.width = crop.w;
  exportCanvas.height = crop.h;
  const ctx = exportCanvas.getContext('2d');
  ctx.filter = buildFilterString();
  ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h);
  ctx.filter = 'none';
  applyVignette(ctx, crop.w, crop.h, EditorState.adjustments.vignette);

  exportCanvas.toBlob((blob)=>{
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `morrondopablo_${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(()=> URL.revokeObjectURL(url), 2000);
    showToast('Foto descargada en alta calidad', '⬇️');
  }, 'image/jpeg', 0.95);
}

function openInstagram(){
  showToast('Abriendo Instagram — busca la foto descargada', '📲');
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  setTimeout(()=>{
    if(isMobile){
      window.location.href = 'instagram://app';
      setTimeout(()=>{ window.open('https://www.instagram.com/', '_blank'); }, 900);
    } else {
      window.open('https://www.instagram.com/', '_blank');
    }
  }, 400);
}

/* ---------- FILE UPLOAD HANDLER ---------- */
document.getElementById('fileInput').addEventListener('change', (e)=>{
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = (ev)=>{
    const img = new Image();
    img.onload = ()=>{
      STATE.photo.img = img;
      STATE.photo.fileName = file.name;
      EditorState.adjustments = {...ADJUSTMENTS_DEFAULT};
      EditorState.activePreset = null;
      EditorState.showCompare = false;
      renderEditor();
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
  e.target.value = '';
});

/* ===================================================================
   AUTO-RETOQUE TÉCNICO
   Analiza el histograma real de la foto (luminancia, recorte de
   luces/sombras, balance de canal) y calcula los sliders óptimos.
   Corre 100% en el navegador, gratis e instantáneo.
=================================================================== */
function analyzePhoto(img){
  const sampleCanvas = document.createElement('canvas');
  const maxSample = 220; // analizar a baja resolución es suficiente y rápido
  const scale = Math.min(1, maxSample/Math.max(img.naturalWidth, img.naturalHeight));
  sampleCanvas.width = Math.max(1, Math.round(img.naturalWidth*scale));
  sampleCanvas.height = Math.max(1, Math.round(img.naturalHeight*scale));
  const sctx = sampleCanvas.getContext('2d');
  sctx.drawImage(img, 0, 0, sampleCanvas.width, sampleCanvas.height);

  const { data } = sctx.getImageData(0, 0, sampleCanvas.width, sampleCanvas.height);
  const total = sampleCanvas.width * sampleCanvas.height;

  let sumR=0, sumG=0, sumB=0, sumLum=0;
  let darkClip=0, lightClip=0;
  const histogram = new Array(256).fill(0);

  for(let i=0; i<data.length; i+=4){
    const r=data[i], g=data[i+1], b=data[i+2];
    const lum = 0.299*r + 0.587*g + 0.114*b;
    sumR+=r; sumG+=g; sumB+=b; sumLum+=lum;
    histogram[Math.round(lum)]++;
    if(lum < 12) darkClip++;
    if(lum > 244) lightClip++;
  }

  const avgLum = sumLum/total;
  const avgR = sumR/total, avgG = sumG/total, avgB = sumB/total;
  const darkClipPct = darkClip/total;
  const lightClipPct = lightClip/total;

  // percentiles 5% y 95% del histograma para medir rango dinámico real
  let cum=0, p5=0, p95=255;
  for(let v=0; v<256; v++){ cum+=histogram[v]; if(cum/total>=0.05){ p5=v; break; } }
  cum=0;
  for(let v=255; v>=0; v--){ cum+=histogram[v]; if(cum/total>=0.05){ p95=v; break; } }
  const range = Math.max(p95-p5, 1);

  return { avgLum, avgR, avgG, avgB, darkClipPct, lightClipPct, p5, p95, range };
}

function computeAutoAdjustments(stats){
  const a = {...ADJUSTMENTS_DEFAULT};

  // Exposición: si la luminancia media está lejos del medio tono ideal (~125)
  const lumDelta = 128 - stats.avgLum;
  a.exposure = clamp(Math.round(lumDelta * 0.45), -45, 45);

  // Contraste: si el rango dinámico (p5-p95) es estrecho, la foto está "plana"
  const idealRange = 200;
  const flatness = (idealRange - stats.range) / idealRange;
  a.contrast = clamp(Math.round(flatness * 38), -10, 38);

  // Realce de blancos: si hay luces quemadas, las recupera; si no, las realza un poco
  a.highlights = stats.lightClipPct > 0.02
    ? clamp(Math.round(-stats.lightClipPct * 600), -40, -8)
    : 6;

  // Realce de negros: si hay sombras tapadas, las abre
  a.shadows = stats.darkClipPct > 0.02
    ? clamp(Math.round(stats.darkClipPct * 500), 8, 35)
    : 4;

  // Balance de color → calidez y tono, a partir del desvío entre canales
  const rbDelta = stats.avgR - stats.avgB; // positivo = imagen cálida/anaranjada, negativo = fría/azulada
  const gDelta = stats.avgG - (stats.avgR+stats.avgB)/2;
  a.warmth = clamp(Math.round(-rbDelta * 0.55), -22, 22); // corrige hacia neutro, ligera mejora
  a.tint = clamp(Math.round(-gDelta * 0.5), -15, 15);

  // Vibración y nitidez/definición: mejora estándar sutil tipo "Auto" de iPhone
  a.vibrance = 14;
  a.saturation = 4;
  a.sharpness = 16;
  a.definition = 10;
  a.vignette = 6;
  a.noiseReduction = 0;
  a.brilliance = 4;

  return a;
}

function clamp(v, min, max){ return Math.max(min, Math.min(max, v)); }

function autoEnhancePhoto(){
  if(!STATE.photo.img) return;
  const btn = document.getElementById('btnAutoEnhance');
  const originalHtml = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<span style="display:inline-block; width:13px; height:13px; border:2px solid rgba(28,27,25,0.3); border-top-color:var(--asphalt); border-radius:50%; animation:spin .7s linear infinite;"></span> Analizando...`;
  if(!document.getElementById('spinStyle')){
    const s = document.createElement('style'); s.id='spinStyle';
    s.textContent = '@keyframes spin{to{transform:rotate(360deg);}}';
    document.head.appendChild(s);
  }

  setTimeout(()=>{
    const stats = analyzePhoto(STATE.photo.img);
    const newAdjustments = computeAutoAdjustments(stats);
    EditorState.adjustments = newAdjustments;
    EditorState.activePreset = null;
    EditorState.showCompare = false;
    renderEditor();
    showToast('Auto-retoque aplicado según tu foto', '✨');
  }, 350);
}

/* ===================================================================
   RETOQUE CON IA (Claude)
   Envía la foto a la API de Anthropic para que analice la composición,
   luz y estilo, y devuelva los valores de ajuste recomendados con
   criterio creativo/editorial. Tiene un coste por uso (tokens de imagen).
=================================================================== */
function aiEnhancePhoto(){
  if(!STATE.photo.img) return;
  showAiCostConfirm();
}

function showAiCostConfirm(){
  const existing = document.getElementById('aiModal');
  if(existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'aiModal';
  modal.style.cssText = `position:fixed; inset:0; z-index:1000; display:flex; align-items:flex-end; justify-content:center; background:rgba(0,0,0,0.55); backdrop-filter:blur(3px);`;
  modal.innerHTML = `
    <div style="width:100%; max-width:520px; background:var(--asphalt-card); border-radius:24px 24px 0 0; padding:24px 22px 28px;">
      <div style="width:36px; height:4px; background:var(--line); border-radius:4px; margin:0 auto 18px;"></div>
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="var(--rust-bright)" fill="none" stroke-width="2"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>
        <div style="font-family:var(--font-display); font-size:16px;">Retoque con IA</div>
      </div>
      <p style="font-size:13px; color:var(--bone-dim); line-height:1.55; margin-bottom:16px;">
        Esta función analiza tu foto con un modelo de IA (Claude) para sugerir un ajuste con más criterio editorial que el auto-retoque técnico. A diferencia del auto-retoque, esto requiere una llamada a la API de Anthropic y tiene un pequeño coste por foto.
      </p>
      <p style="font-size:12px; color:var(--bone-dim); line-height:1.5; margin-bottom:20px; background:rgba(245,242,236,0.05); padding:12px 14px; border-radius:12px;">
        Esta versión de la app, alojada como página estática en GitHub Pages, no tiene conectada ninguna clave de API todavía — no se puede facturar ni llamar a Claude desde aquí tal cual. Si quieres activarlo de verdad, hace falta añadir un backend ligero que guarde la clave de forma segura (nunca expuesta en el navegador).
      </p>
      <button class="btn btn-primary btn-block" id="aiModalClose">Entendido</button>
    </div>
  `;
  document.body.appendChild(modal);
  modal.addEventListener('click', (e)=>{ if(e.target===modal) modal.remove(); });
  document.getElementById('aiModalClose').addEventListener('click', ()=> modal.remove());
}
