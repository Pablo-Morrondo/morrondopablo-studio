/* ===================================================================
   ASISTENTE DE CONTENIDO
=================================================================== */

const TOPICS = [
  { id:'gijon', label:'Gijón', icon:'🏔️' },
  { id:'sport', label:'Deporte & recuperación', icon:'🏃' },
  { id:'travel', label:'Viajes', icon:'✈️' },
  { id:'street', label:'Calle & detalles', icon:'👀' },
];

const ContentState = { activeTab:'posts', activeTopic:'gijon', lastResult:null };

/* ---------- DATA BANKS ---------- */
const POST_BANK = {
  gijon:[
    { hook:'San Lorenzo a la hora en que nadie la fotografía', body:'Esa franja entre el último corredor y el primer turista, cuando la playa todavía es de los de aquí. Cuéntame qué hueco te hace sentir que la ciudad respira.', tags:['#Gijón','#SanLorenzo','#Asturias','#PaísínVerde','#VidaLocal','#GijónEsAsí','#NorteDeEspaña'] },
    { hook:'Cimavilla no necesita filtro, pero yo se lo pongo igual', body:'Cuestas, sidra y un mirador que no sale en las guías. Un barrio que se cuenta solo si lo dejas.', tags:['#Cimavilla','#Gijón','#Asturias','#CascoAntiguo','#TapeoAsturiano','#FotografíaUrbana'] },
    { hook:'El Cantábrico en su versión de martes cualquiera', body:'No hace falta una puesta de sol de postal. A veces el mar gris y la bruma cuentan mejor la historia de esta ciudad.', tags:['#Cantábrico','#Gijón','#Asturias','#MarDelNorte','#PaisajeAsturiano','#xixón'] },
    { hook:'Lo que ves al cruzar el Puente de los Pescadores', body:'Un día normal en el puerto: redes, óxido, y gente que lleva aquí toda la vida haciendo lo mismo que hoy.', tags:['#Gijón','#Puerto','#Xixón','#Asturias','#VidaDePuerto','#FotografíaDeCalle'] },
  ],
  sport:[
    { hook:'Semana X sin correr, y sigo aquí', body:'El tendón de Aquiles no entiende de ganas. Hoy toca movilidad, paciencia y recordar por qué empecé esto. La vuelta se construye así, no en una carrera.', tags:['#Recuperación','#TendónDeAquiles','#TrailRunning','#VueltaAlDeporte','#Fisioterapia','#MenteDeCorredor','#ProcesoNoMeta'] },
    { hook:'Lo que el gimnasio me enseña cuando no puedo correr', body:'Fuerza, isométricos y mucho trabajo de tobillo. No es el plan que quería, pero es el que toca, y eso también es entrenar.', tags:['#GymLife','#Rehab','#Trail','#FuerzaYControl','#VueltaProgresiva','#AsturiasRunning'] },
    { hook:'Trail running en Asturias: la ruta que más echo de menos', body:'Un perfil de subida que se mete en los gemelos y un mirador que paga cada metro. Pronto. De momento, la guardo aquí.', tags:['#TrailRunningAsturias','#MonteAsturiano','#RunningGijón','#TrailLife','#PicosCercanos'] },
    { hook:'Diario de una lesión: lo que nadie te cuenta', body:'No es solo el tendón, es la cabeza. Aprender a no compararte con el de hace tres meses es parte del entreno.', tags:['#LesiónDeportiva','#SaludMental','#TrailRunning','#Recuperación','#ComunidadRunner'] },
  ],
  travel:[
    { hook:'Lo que aprendí viajando solo esta vez', body:'Sin itinerario cerrado, con la cámara siempre a mano. Las mejores fotos no estaban en la lista.', tags:['#ViajarSolo','#TravelDiary','#Wanderlust','#FotografíaDeViajes','#SlowTravel'] },
    { hook:'Una calle que no estaba en ninguna guía', body:'Me perdí buscando un café y encontré esto. A veces el mejor plan es no tener plan.', tags:['#ViajesConHistoria','#StreetPhotography','#TravelGram','#DescubrimientoDeViaje'] },
    { hook:'Comparando el norte de España con lo que acabo de ver', body:'Cada viaje me hace valorar más Asturias, y a la vez me da ganas de no volver nunca a casa. Las dos cosas a la vez.', tags:['#TravelAndCompare','#Asturias','#ViajarEsAprender','#TravelPhotography'] },
  ],
  street:[
    { hook:'Una señal oxidada que llevaba ahí más tiempo que yo', body:'Las cosas pequeñas y feas también merecen una foto bien hecha. Esto es lo que veo cuando voy caminando sin prisa.', tags:['#StreetPhotography','#DetallesQueImportan','#FotografíaCallejera','#BellezaCotidiana','#OjoEntrenado'] },
    { hook:'Algo curioso que vi hoy y no pude dejar pasar', body:'No sé bien por qué me paré a fotografiar esto, pero ahí está la gracia de caminar mirando de verdad.', tags:['#FotografíaEspontánea','#CuriosidadesUrbanas','#StreetArt','#MiradaAtenta'] },
    { hook:'La composición que casi me pierdo por ir con prisa', body:'Luz, sombra y una geometría que solo dura un minuto. Esto es lo que más me gusta de salir con la cámara siempre encima.', tags:['#FotografíaUrbana','#LuzYSombra','#ComposiciónFotográfica','#CallesDeAsturias'] },
  ],
};

const STORY_BANK = {
  gijon:[
    { type:'Encuesta', icon:'📊', title:'¿San Lorenzo o Poniente?', detail:'Sticker de encuesta con dos fotos. Pregunta directa, sin texto de más.' },
    { type:'Pregunta abierta', icon:'💬', title:'"¿Cuál es vuestro rincón secreto de Gijón?"', detail:'Caja de preguntas. Responde a 3-4 en stories siguientes para alargar la interacción.' },
    { type:'Detrás de cámaras', icon:'🎬', title:'Cómo consigo esta foto', detail:'Boomerang o vídeo corto mostrando el ángulo real desde el que disparas, antes del recorte final.' },
    { type:'Día a día', icon:'📍', title:'Ubicación + cuenta atrás a un plan', detail:'Sticker de ubicación en Cimavilla o el puerto + countdown a algo (quedada, ruta, evento).' },
  ],
  sport:[
    { type:'Encuesta', icon:'📊', title:'¿Gym o reposo total hoy?', detail:'Encuesta rápida sobre tu rutina de recuperación, humaniza el proceso.' },
    { type:'Pregunta abierta', icon:'💬', title:'"¿Alguien más ha pasado por una lesión de Aquiles?"', detail:'Caja de preguntas para crear comunidad con otros runners en rehab.' },
    { type:'Detrás de cámaras', icon:'🎬', title:'Mi rutina real de fisio', detail:'Vídeo corto sin pulir: ejercicios, banda elástica, cara de esfuerzo incluida.' },
    { type:'Cuenta atrás', icon:'⏱️', title:'Días hasta volver a correr (estimado)', detail:'Sticker de cuenta atrás. Genera expectación y seguimiento del proceso.' },
    { type:'Slider de emoji', icon:'😤', title:'"¿Cómo de paciente me veis hoy del 0 al 10?"', detail:'Sticker deslizante, tono de humor autoconsciente.' },
  ],
  travel:[
    { type:'Encuesta', icon:'📊', title:'¿Playa o montaña en el próximo viaje?', detail:'Encuesta sencilla para planear el contenido futuro con la audiencia.' },
    { type:'Quiz', icon:'❓', title:'"¿Adivináis dónde estoy?"', detail:'Sticker de quiz con 2-3 opciones de ciudad/país antes de revelar el destino en el post.' },
    { type:'Detrás de cámaras', icon:'🎬', title:'Lo que no sale en el carrete final', detail:'Stories del proceso: maleta, vuelo, primer paseo sin editar.' },
  ],
  street:[
    { type:'Pregunta abierta', icon:'💬', title:'"¿Qué cosa rara fotografiaríais vosotros?"', detail:'Caja de preguntas, buena para descubrir qué conecta con tu audiencia.' },
    { type:'Encuesta', icon:'📊', title:'¿Color o blanco y negro para esta?', detail:'Muestra dos versiones editadas y deja que decidan el estilo final.' },
    { type:'Detrás de cámaras', icon:'🎬', title:'El momento exacto en que la viste', detail:'Vídeo corto caminando hasta el punto donde hiciste la foto.' },
  ],
};

const REEL_BANK = {
  gijon:[
    { title:'Gijón en 24 horas', hook:'"Esto es todo lo que puedes hacer en Gijón en un solo día"', dev:'Cortes rápidos: amanecer en San Lorenzo → café en Cimavilla → paseo por el puerto → atardecer en el Cerro de Santa Catalina (Elogio del Horizonte).', close:'Texto final: "¿Te falta algún sitio? Dímelo en comentarios" + CTA a guardar el reel.' },
    { title:'Lo que nadie te enseña de Gijón', hook:'"La parte de Gijón que no sale en Google"', dev:'3-4 rincones poco conocidos, cada uno con un plano distinto (general → detalle → tú caminando).', close:'Cierre con plano fijo + texto: "Guarda esto para tu próxima visita".' },
  ],
  sport:[
    { title:'Semana de recuperación', hook:'"Así es una semana real recuperándote de una lesión de Aquiles"', dev:'Día a día en clips de 1-2s: fisio, gym adaptado, hielo, movilidad, frustración real, pequeña victoria.', close:'Texto: "La vuelta no es lineal" + pregunta a la audiencia sobre su propio proceso.' },
    { title:'Antes / después del trail', hook:'"Hace 3 meses no podía ni andar sin cojear"', dev:'Split screen o transición entre clip antiguo corriendo y clip actual en rehab, mostrando progreso honesto.', close:'CTA: "Si estás en las mismas, no estás solo. Cuéntame en qué punto vas".' },
  ],
  travel:[
    { title:'3 segundos que justifican el viaje', hook:'Plano del momento más espectacular del viaje, sin contexto, directo.', dev:'Storytelling inverso: muestra el resultado primero, luego retrocede para explicar cómo llegaste hasta ahí.', close:'Texto: "¿A dónde os llevo el próximo viaje?" + encuesta en comentarios.' },
    { title:'Lo que llevo en la mochila', hook:'"Esto es lo único que llevo cuando viajo para fotografiar"', dev:'Flat lay o mano sacando cada objeto, ritmo rápido con música, un dato útil por objeto.', close:'CTA: "Guarda esto para tu próximo viaje".' },
  ],
  street:[
    { title:'Encuentra la foto', hook:'"Caminé 10 minutos y encontré esto"', dev:'POV caminando, zoom progresivo hacia el detalle curioso, música que genera intriga.', close:'Reveal final con la foto editada + texto: "A veces solo hay que mirar más despacio".' },
    { title:'3 fotos, 3 historias', hook:'"Estas tres fotos las hice el mismo día, y cada una tiene su historia"', dev:'Una foto por cada 5-6 segundos, voz en off o texto breve explicando el contexto curioso de cada una.', close:'Pregunta: "¿Cuál os gusta más?" + flecha a comentarios.' },
  ],
};

/* ---------- RENDER ---------- */
function renderContent(){
  const el = document.getElementById('view-content');
  el.innerHTML = `
    <div class="fade-up" style="margin-top:6px;">
      <div class="section-eyebrow">Módulo 02</div>
      <h1 class="section-title">Asistente de ideas</h1>
      <p class="section-desc">Genera posts, stories y guiones de reels a partir de tus pilares de contenido. Tú decides qué usar y cómo lo cuentas.</p>
    </div>

    <div class="fade-up" style="display:flex; gap:8px; margin-bottom:16px; background:var(--asphalt-card); padding:5px; border-radius:16px; border:1px solid var(--line-soft);">
      ${tabBtn('posts','Posts')}
      ${tabBtn('stories','Stories')}
      ${tabBtn('reels','Reels')}
    </div>

    <div class="fade-up" style="margin-bottom:18px;">
      <div class="section-eyebrow" style="margin-bottom:10px;">Tema</div>
      <div style="display:flex; gap:8px; overflow-x:auto; padding-bottom:4px;">
        ${TOPICS.map(t => `
          <button class="topic-btn" data-topic="${t.id}" style="flex-shrink:0; display:flex; align-items:center; gap:7px; padding:9px 14px; border-radius:30px; font-size:12px; font-weight:700; border:1px solid ${ContentState.activeTopic===t.id?'var(--rust-bright)':'var(--line-soft)'}; background:${ContentState.activeTopic===t.id?'rgba(196,90,59,0.18)':'var(--asphalt-card)'}; color:${ContentState.activeTopic===t.id?'var(--rust-bright)':'var(--bone)'};">
            <span>${t.icon}</span>${t.label}
          </button>
        `).join('')}
      </div>
    </div>

    <button class="btn btn-primary btn-block fade-up" id="btnGenerate" style="margin-bottom:18px;">
      <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" fill="none" stroke-width="2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>
      Generar idea nueva
    </button>

    <div id="resultArea"></div>
  `;

  document.querySelectorAll('[data-tab]').forEach(b=> b.addEventListener('click', ()=>{ ContentState.activeTab = b.dataset.tab; renderContent(); }));
  document.querySelectorAll('.topic-btn').forEach(b=> b.addEventListener('click', ()=>{ ContentState.activeTopic = b.dataset.topic; renderContent(); }));
  document.getElementById('btnGenerate').addEventListener('click', generateIdea);

  if(ContentState.lastResult) renderResult(ContentState.lastResult);
}

function tabBtn(id,label){
  const active = ContentState.activeTab===id;
  return `<button data-tab="${id}" style="flex:1; padding:10px; border-radius:12px; font-size:12.5px; font-weight:700; transition:all .2s; ${active?'background:var(--rust); color:var(--bone);':'color:var(--bone-dim);'}">${label}</button>`;
}

function generateIdea(){
  const btn = document.getElementById('btnGenerate');
  btn.disabled = true;
  btn.innerHTML = `<span class="spin" style="display:inline-block; width:14px; height:14px; border:2px solid rgba(255,255,255,0.3); border-top-color:#fff; border-radius:50%; animation:spin 0.7s linear infinite;"></span> Pensando...`;
  if(!document.getElementById('spinStyle')){
    const s = document.createElement('style'); s.id='spinStyle';
    s.textContent = '@keyframes spin{to{transform:rotate(360deg);}}';
    document.head.appendChild(s);
  }

  setTimeout(()=>{
    let result;
    const topic = ContentState.activeTopic;
    if(ContentState.activeTab==='posts'){
      const bank = POST_BANK[topic];
      result = { type:'post', topic, data: bank[Math.floor(Math.random()*bank.length)] };
    } else if(ContentState.activeTab==='stories'){
      const bank = STORY_BANK[topic];
      result = { type:'story', topic, data: bank[Math.floor(Math.random()*bank.length)] };
    } else {
      const bank = REEL_BANK[topic];
      result = { type:'reel', topic, data: bank[Math.floor(Math.random()*bank.length)] };
    }
    ContentState.lastResult = result;
    renderResult(result);
    btn.disabled = false;
    btn.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" fill="none" stroke-width="2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg> Generar otra idea`;
  }, 550);
}

function renderResult(result){
  const area = document.getElementById('resultArea');
  if(result.type==='post') area.innerHTML = renderPostResult(result.data);
  if(result.type==='story') area.innerHTML = renderStoryResult(result.data);
  if(result.type==='reel') area.innerHTML = renderReelResult(result.data);

  const addBtn = document.getElementById('btnAddToCalendar');
  if(addBtn) addBtn.addEventListener('click', ()=> addResultToCalendar(result));
  const copyBtn = document.getElementById('btnCopyCaption');
  if(copyBtn) copyBtn.addEventListener('click', ()=> copyCaptionText(result.data));
}

function renderPostResult(d){
  const caption = `${d.hook}\n\n${d.body}`;
  return `
    <div class="card fade-up">
      <div class="section-eyebrow" style="margin-bottom:10px;">Idea de post</div>
      <div style="font-family:var(--font-display); font-size:16px; line-height:1.3; margin-bottom:10px;">${d.hook}</div>
      <div style="font-size:13px; color:var(--bone-dim); line-height:1.55; margin-bottom:16px;">${d.body}</div>
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:18px;">
        ${d.tags.map(t=>`<span style="font-family:var(--font-mono); font-size:10px; background:rgba(196,90,59,0.12); color:var(--rust-bright); padding:5px 9px; border-radius:8px;">${t}</span>`).join('')}
      </div>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-ghost btn-sm" id="btnCopyCaption" style="flex:1;">Copiar texto</button>
        <button class="btn btn-primary btn-sm" id="btnAddToCalendar" style="flex:1;">+ Añadir al plan</button>
      </div>
    </div>
  `;
}

function renderStoryResult(d){
  return `
    <div class="card fade-up">
      <div class="section-eyebrow" style="margin-bottom:10px;">Idea de story · ${d.type}</div>
      <div style="display:flex; align-items:flex-start; gap:12px; margin-bottom:14px;">
        <div style="font-size:26px; flex-shrink:0;">${d.icon}</div>
        <div>
          <div style="font-family:var(--font-display); font-size:15px; line-height:1.3; margin-bottom:6px;">${d.title}</div>
          <div style="font-size:12.5px; color:var(--bone-dim); line-height:1.5;">${d.detail}</div>
        </div>
      </div>
      <button class="btn btn-primary btn-sm btn-block" id="btnAddToCalendar">+ Añadir al plan</button>
    </div>
  `;
}

function renderReelResult(d){
  return `
    <div class="card fade-up">
      <div class="section-eyebrow" style="margin-bottom:10px;">Guion de reel</div>
      <div style="font-family:var(--font-display); font-size:16px; margin-bottom:16px;">${d.title}</div>

      ${reelStep('0-3s', 'GANCHO', d.hook, '#E06E4A')}
      ${reelStep('3-15s', 'DESARROLLO', d.dev, '#D4C4A8')}
      ${reelStep('15-20s', 'CIERRE', d.close, '#5B6B4F')}

      <button class="btn btn-primary btn-sm btn-block" id="btnAddToCalendar" style="margin-top:6px;">+ Añadir al plan</button>
    </div>
  `;
}

function reelStep(time,label,text,color){
  return `
    <div style="display:flex; gap:12px; margin-bottom:14px;">
      <div style="flex-shrink:0; width:56px;">
        <div style="font-family:var(--font-mono); font-size:9.5px; color:${color}; font-weight:700;">${time}</div>
      </div>
      <div style="flex:1; border-left:2px solid ${color}; padding-left:12px;">
        <div style="font-family:var(--font-mono); font-size:9.5px; letter-spacing:0.5px; color:${color}; margin-bottom:4px;">${label}</div>
        <div style="font-size:12.5px; line-height:1.5; color:var(--bone-dim);">${text}</div>
      </div>
    </div>
  `;
}

function copyCaptionText(d){
  const text = `${d.hook}\n\n${d.body}\n\n${d.tags.join(' ')}`;
  navigator.clipboard.writeText(text).then(()=> showToast('Texto copiado', '📋'))
    .catch(()=> showToast('No se pudo copiar'));
}

function addResultToCalendar(result){
  openCalendarModal(result);
}
