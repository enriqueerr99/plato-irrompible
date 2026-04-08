# 🎬 GUÍA DE INTEGRACIÓN DE VIDEOS - PLATO IRROMPIBLE

---

## 1. VIDEOS QUE NECESITAS FILMAR (Priority Order)

### VIDEO HERO #1: CAÍDA DESDE 3ER PISO ⭐ (CRÍTICO)
**Duración**: 30-45 segundos  
**Impacto**: 10/10 (Proof irrefutable)

**What to shoot:**
```
- Plano amplio: Vista de edificio (mostrar altura)
- Plano detalle: Plato en mano sobre terraza/ventana
- Cámara lenta: El plato cayendo (Slow motion 120fps mínimo)
- Impacto: Suelo de cemento/tierra
- Post-impacto: Plato intacto siendo inspeccionado
- Close-up: Verificar que está sin daños
```

**Script de narración (Voz en off):**
```
"Esto no es marketing. Esto es ciencia.

Tiramos el PLATO IRROMPIBLE desde un tercer piso.
15 metros de altura. Caída libre. Cemento sólido abajo.

Y mira... [pausa] ... está intacto.

Ni una grieta. Ni un rasguño.

¿Tu competencia se atreve a hacer esto?"
```

**Technical specs:**
- Formato: MP4 o WebM
- Resolución: 1080p mínimo (1440p ideal)
- Frame rate: 60fps (cámara lenta incorporada)
- Tamaño: <20MB (optimizado web)
- Códec: H.264 (compatible universal)

**Upload location:**
- Subir a: YouTube (Unlisted o Public)
- Alternativa: Vimeo Pro
- Integración: Embed en landing (ver sección "Código HTML" más abajo)

---

### VIDEO #2: GOLPE CON MAZA 🔨 (MUY IMPORTANTE)
**Duración**: 20-30 segundos

**What to shoot:**
```
- Setup: Plato en soporte horizontal
- Acción: Golpe directo con maza de 10kg (desde 1.5m altura)
- Cámara lenta: El momento del impacto (120fps+)
- Verificación: Inspeccionar el plato después
- Prueba: Verter agua para demostrar que funciona perfectamente
```

**Script:**
```
"Impacto directo. Maza de 10kg. Sin piedad.

¿Resultado? Cero daños. El material absorbe la fuerza sin quebrarse.

Esto es lo que hace la diferencia entre un plato barato 
y un plato que aguanta el trabajo real."
```

---

### VIDEO #3: PESO EXTREMO ⚖️ (IMPORTANTE)
**Duración**: 15-20 segundos

**What to shoot:**
```
- Setup: Plato en posición de uso (inclinado)
- Acción: Cargar 500kg (usando pesas o concreto) sobre plato
- Duración: Sostener 5 minutos
- Verificación: Remover peso, inspeccionar
- Test: Verter agua y comprobar funcionamiento
```

**Script:**
```
"500kg de presión sostenida. El material no se deforma.

Flexibilidad + resistencia = durabilidad total."
```

---

### VIDEO #4: TEMPERATURA EXTREMA 🔥 (BONUS)
**Duración**: 30 segundos (Time-lapse)

**What to shoot:**
```
- Setup: Plato en cámara climática (si disponible)
- Mostrar: Ciclado de temperaturas (-20°C a +60°C)
- Duración del test: 100 ciclos (comprimido en vídeo)
- Resultado: Plato intacto, sin grietas por expansión
```

**Script:**
```
"Cambios extremos de temperatura: -20° a +60°C, 100 ciclos.

Material estable. Material confiable. Material que dura."
```

---

## 2. INTEGRACIÓN TÉCNICA EN EL LANDING

### OPCIÓN A: Embed YouTube/Vimeo (RECOMENDADO)

**Paso 1: Subir video a YouTube**
```
1. Ir a youtube.com
2. Click en "Crear" → "Subir vídeo"
3. Seleccionar archivo MP4
4. Título: "PLATO IRROMPIBLE - Caída desde 3er piso"
5. Descripción: [Ver template abajo]
6. Privacidad: "No listado" o "Público"
7. Click en "Publicar"
8. Copiar URL: https://www.youtube.com/watch?v=XXXXXXXXXXXXX
9. Extraer VIDEO_ID: XXXXXXXXXXXXX
```

**Paso 2: Modificar el código React**

Busca en `plato-irrompible-landing.jsx` la sección Hero:

```jsx
// ANTES (Placeholder):
<div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black">
  <div className="text-7xl mb-6 animate-bounce">▶️</div>
  <p className="text-xl font-bold text-white mb-4">
    Mira cómo sobrevive desde un 3º piso
  </p>
```

**DESPUÉS (Con video YouTube):**

```jsx
{/* Video YouTube embebido */}
<iframe
  width="100%"
  height="100%"
  src="https://www.youtube.com/embed/XXXXXXXXXXXXX?autoplay=0&controls=1&modestbranding=1"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
  style={{ position: 'absolute', top: 0, left: 0 }}
/>
```

**Complete code replacement:**

```jsx
{/* VIDEO CLAIM - El Proof Irrefutable */}
<div className="mb-12 rounded-xl overflow-hidden shadow-2xl border-4 border-green-500">
  <div className="relative w-full bg-black" style={{ paddingBottom: '56.25%' }}>
    {/* Video YouTube */}
    <iframe
      width="100%"
      height="100%"
      src="https://www.youtube.com/embed/TU_VIDEO_ID?autoplay=0&controls=1&modestbranding=1&rel=0"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      className="absolute top-0 left-0 w-full h-full"
      title="PLATO IRROMPIBLE - Caída desde 3er piso"
    />
    
    {/* Stats overlay (visible cuando video no está play) */}
    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 z-10">
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-2xl font-black text-green-400">15m</p>
          <p className="text-xs text-gray-400">altura caída</p>
        </div>
        <div>
          <p className="text-2xl font-black text-green-400">0</p>
          <p className="text-xs text-gray-400">grietas</p>
        </div>
        <div>
          <p className="text-2xl font-black text-green-400">✓</p>
          <p className="text-xs text-gray-400">funcional</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

### OPCIÓN B: Video Nativo HTML5 (Más control)

**Ventaja**: Carga más rápida, más control sobre player

```jsx
<video
  width="100%"
  height="100%"
  controls
  autoPlay={false}
  style={{ objectFit: 'cover' }}
  poster="https://tu-servidor.com/video-thumbnail.jpg"
>
  <source src="https://tu-servidor.com/plato-caida-3piso.mp4" type="video/mp4" />
  Tu navegador no soporta videos. <a href="https://tu-servidor.com/plato-caida-3piso.mp4">Descargar video</a>
</video>
```

**Requiere:**
- Hosting de video propio (AWS S3, Cloudinary, Bunny CDN)
- Costo: ~$5-20/mes según ancho de banda

---

## 3. DESCRIPCIÓN PARA YOUTUBE

**Título:**
```
PLATO IRROMPIBLE - Caída desde 3er piso (15 metros) | Test de Resistencia Real
```

**Descripción:**
```
¿Cuánto aguanta REALMENTE un plato de ducha?

En PLATO IRROMPIBLE no nos conformamos con palabras. Hacemos pruebas extremas.

En este vídeo tiramos nuestro plato desde un tercer piso (15 metros de altura) 
al suelo de cemento sólido.

RESULTADO: Intacto. Sin grietas. Sin daños. 100% funcional.

¿Tu competencia se atreve a hacer esto? Nosotros sí.

---

🏗️ PLATO IRROMPIBLE: Indestructible | 20kg | 24/48h | 10 años garantía

Más pruebas de resistencia:
- Golpe con maza: [link a YouTube]
- Peso extremo: [link a YouTube]
- Temperatura extrema: [link a YouTube]

📞 Cotización personalizada: [tu web]
🎁 Muestra GRATIS: [tu web]

---

#PlatoIrrompible #ConstruccionDurable #TestDeResistencia #PlatasDucha
```

---

## 4. PLACEHOLDER IMAGES/THUMBNAILS

### YouTube Thumbnail (1280x720)
```
TEXTO GRANDE (IMPACT):
"CAÍDA DESDE 3ER PISO"

EMOJIS:
🔨 ❌ ✓

COLORES:
- Fondo: Azul marino (tu branding)
- Texto: Verde + Blanco (llamativo)
- Marco: Verde brillante (atención)

Ejemplo:
┌─────────────────────┐
│  CAÍDA DESDE       │
│   3ER PISO 🔥      │
│                   │
│  ❌ ROTO  ✓ INTACTO│
│  PLATO IRROMPIBLE  │
└─────────────────────┘
```

---

## 5. UBICACIÓN DE VIDEOS EN LANDING

### A) HERO SECTION (Principal)
- Video: Caída desde 3er piso (30 seg)
- Ubicación: Arriba del contenido (eye-catching)
- Rol: Proof irrefutable del claim

### B) VIDEO PROOF SECTION (Segunda)
- 4 videos en grid (2x2)
- Videos: Caída, Maza, Peso, Temperatura
- Ubicación: Después de "Solution" section
- Rol: Construir confianza con múltiples pruebas

### C) CTA VIDEO BONUS
- Botón: "Ver más videos de prueba"
- Destino: YouTube playlist privada o sección expandible
- ROI: Aumenta tiempo en página + engagement

---

## 6. OPTIMIZACIÓN PARA MÓVIL

**Importante**: El video DEBE verse bien en teléfono (reformista está en obra)

```jsx
// Responsive container
<div className="relative w-full bg-black rounded-lg overflow-hidden" 
     style={{ paddingBottom: '56.25%' }}>
  
  {/* Video dentro (16:9 aspect ratio) */}
  <iframe
    src="..."
    className="absolute top-0 left-0 w-full h-full rounded-lg"
  />
</div>

// ✓ Automáticamente responsive
// ✓ Se ve igual en móvil, tablet, desktop
// ✓ Mantiene proporción 16:9
```

---

## 7. TRACKING Y ANALYTICS

### Medir impacto del video:

**Google Analytics:**
```
Evento: "video_started" → Cuántos clican en play
Evento: "video_completed" → Cuántos ven todo
Evento: "video_to_lead" → Cuántos van al formulario después

Métrica clave: 
- Si 50%+ ve el video completo → Video enganchador
- Si 30%+ va a formulario después → Video convierte
```

**YouTube Analytics** (si está en YouTube):
```
- Views
- Watch time
- Click-through rate (CTR)
- Audience retention (drop-off)
```

**Setup en Google Analytics:**

```javascript
// Evento cuando video comienza
gtag.event('video_event', {
  'event_category': 'engagement',
  'event_label': 'video_start_hero',
  'video_name': 'Caida_3er_piso'
});

// Evento cuando completa video
gtag.event('video_event', {
  'event_category': 'engagement',
  'event_label': 'video_complete_hero',
  'video_name': 'Caida_3er_piso'
});

// Evento cuando va a formulario DESPUÉS de video
gtag.event('conversion', {
  'event_category': 'lead',
  'event_label': 'video_to_form'
});
```

---

## 8. ALTERNATIVAS SI NO PUEDES FILMAR

### Opción A: Contratar producción
```
Presupuesto: 1.000-3.000€
Empresa: Productora local
Entregable: 4 videos + editing + música
Timeline: 2 semanas
```

### Opción B: Usar stock footage + simulación
```
Servicio: Shutterstock, Envato Elements
Costo: $20-50
Métodos: Encontrar videos similares + re-editar
Timeline: Inmediato
ADVERTENCIA: Menos impacto que video real
```

### Opción C: Hacer video con plano de simulación (3D)
```
Herramienta: Blender (gratis) o After Effects
Costo: 500-1.500€ (freelancer)
Timeline: 1 semana
Nota: Aclarar que es "simulación de impacto"
```

### Opción D: Usar solo testimonios + animación
```
Alternativa: 5-10 videos de clientes diciendo "funciona"
Costo: Bajo
Impacto: Mediano (menos que prueba física)
```

---

## 9. CHECKLIST FINAL

- [ ] Video grabado (mínimo 30 segundos, 1080p)
- [ ] Video editado (color correction, music, graphics)
- [ ] Video subido a YouTube (title, description, tags)
- [ ] URL obtenida: https://www.youtube.com/watch?v=XXXXX
- [ ] VIDEO_ID extraído: XXXXX
- [ ] Código React actualizado con VIDEO_ID
- [ ] Landing deployer a Vercel
- [ ] Video play testeado en móvil ✓
- [ ] Google Analytics evento video creado
- [ ] YouTube Analytics monitorizado
- [ ] Thumbnail atractivo diseñado
- [ ] Descripción optimizada con keywords

---

## 10. TIMELINE RECOMENDADO

```
HOY (si ya tienes video):
- Editar + subir a YouTube
- Actualizar código en landing
- Deploy en 15 minutos

ESTA SEMANA (si necesitas grabar):
- Planificar el shoot (ubicación, horario, equipo)
- Grabar (2-3 horas)
- Editar (4-6 horas)
- Subir a YouTube
- Deploy con video integrado

PRÓXIMA SEMANA:
- Monitorear analytics
- Si video engacha (50%+ completion) → Escalar publicidad
- Si no → Iterar copy o cambiar enfoque
```

---

## 🎬 SCRIPT INSPIRACIÓN - VOICEOVER

```
[Escena 1 - Edificio, 3er piso]
"Esto es PLATO IRROMPIBLE.

Material científicamente diseñado para sobrevivir lo imposible.

[Escena 2 - Plato en mano]
Hoy lo ponemos a prueba.

No hay red de seguridad. No hay trucos. Solo física.

[Escena 3 - Caída en slow motion]
15 metros. Caída libre. Cemento sólido.

[Escena 4 - Impacto]
[PAUSA DRAMÁTICA]

[Escena 5 - Plato intacto]
Cero grietas. Cero roturas. Cero problemas.

[Escena 6 - Verter agua]
100% funcional. Exactamente como lo dejamos.

[Escena 7 - Logo]
PLATO IRROMPIBLE.

El único material que se atreve a demostrar su resistencia.

¿Tu competencia hace esto?

Nosotros sí."

[FADE TO LANDING URL]
```

---

**¿Necesitas ayuda para editar el video o tienes preguntas técnicas?** 
Pregunta en el chat y te ayudo con el código específico. 🎬✅
