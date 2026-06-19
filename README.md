# Estudio @morrondopablo

App web personal para relanzar tu Instagram. Funciona 100% en tu navegador, sin servidor ni cuenta: tus fotos y tu plan se quedan en tu dispositivo.

## Cómo usarla
1. Descarga la carpeta completa.
2. Haz doble clic en `index.html` (se abre en tu navegador) — o sube la carpeta a un hosting gratuito tipo Netlify/Vercel/GitHub Pages si quieres tenerla en una URL fija y usarla también desde el móvil.
3. No hace falta instalar nada más.

## Módulos

**Editor de fotos**
Sube una foto, aplica un estilo de un toque o ajusta manualmente exposición, brillo, contraste, realces, saturación, vibración, calidez, tono, nitidez, definición, reducción de ruido y viñeta — igual que en el editor del iPhone. Compara antes/después deslizando, recorta a 1:1, 4:5 o 9:16, y descarga en alta calidad. El botón "Abrir Instagram" te lleva a la app/web para que subas tú la foto ya descargada con un toque (Instagram no permite publicar automáticamente desde apps externas).

**Asistente de ideas**
Genera ideas de posts (con caption y hashtags), stories (encuestas, preguntas, detrás de cámaras) y guiones de reels con timing (gancho/desarrollo/cierre), filtrando por tema: Gijón, deporte y recuperación, viajes, o calle. Desde cualquier idea puedes añadirla directamente al plan.

**Plan de contenido**
Calendario mensual visual con puntos de color por tipo de contenido, lista de próximas publicaciones y opción de añadir o eliminar entradas.

## Notas técnicas
- Todo el procesamiento de imagen ocurre en tu navegador (canvas), nunca se sube a ningún servidor.
- El plan de contenido se guarda en el almacenamiento local del navegador (localStorage). Si limpias datos del navegador o cambias de dispositivo, se perderá — exporta/anota lo importante si lo necesitas a largo plazo.
- Si alojas la app online, recuerda que localStorage es por dominio: el plan no se sincroniza entre el archivo local y una versión alojada.
