# 🎯 BRIEFING MAESTRO COMPLETO - PLATO IRROMPIBLE
## Para Claude Code / Cualquier Desarrollador IA

---

## 📋 ÍNDICE EJECUTIVO

1. **Visión General del Proyecto**
2. **Metodología y Estrategia**
3. **Especificaciones Técnicas Detalladas**
4. **Estructura del Landing Page**
5. **Funcionalidades Principales**
6. **Integración de Videos**
7. **Lead Magnet (Calculadora)**
8. **Personalización y Colores**
9. **Mobile-First Specifications**
10. **Checklist de Entrega**

---

## 1. VISIÓN GENERAL DEL PROYECTO

### **Nombre del Proyecto:**
PLATO IRROMPIBLE - Funnel de Conversión Premium

### **Objetivo Principal:**
Crear un landing page de **máxima conversión** para vender platos de ducha irrompibles a reformistas autónomos/pymes españolas usando la **metodología Alex Hormozi** (Dream Outcome + Pain + Vehicle + Offer).

### **Target Audience:**
- **Perfil:** Reformistas autónomos y pymes
- **Volumen:** 25-30 platos instalados/año
- **Tarifa:** €250/jornada de trabajo promedio
- **Pain Points:**
  - Dinero perdido en reparaciones (€400-500/año)
  - Espalda dañada (material pesa 40kg)
  - Incidencias post-venta (clientes enojados)
  - Tiempo desperdiciado en reparaciones gratis

### **Diferencial Clave:**
- **Indestructible:** 10 años garantía, cero roturas
- **20kg más ligero** que competencia (40kg → 20kg)
- **Entrega 24/48h** (vs 7-10 días competencia)
- **Proof irrefutable:** Video de plato tirado desde 3er piso

### **Metodología Hormozi Aplicada:**
```
DREAM OUTCOME: "Cobrar limpio, dormir tranquilo, espalda sana"
↓
PAIN (Agitar el dolor): "Un plato barato te cuesta 400-500€"
↓
VEHICLE (La solución): "PLATO IRROMPIBLE: Indestructible, ligero, rápido"
↓
OFFER (Sin riesgo): "Muestra GRATIS + 10 años garantía + Entrega 24h"
```

### **Métrica de Éxito:**
- **CVR Target:** 8-12% (conversión form/visita)
- **Video Completion:** 60%+
- **Lead to Cotización:** 60%+
- **ROI Publicidad:** Mínimo 3:1 (preferible 5:1+)

---

## 2. METODOLOGÍA Y ESTRATEGIA

### **Framework de Copywriting:**
Estructura de 4 secciones (Hormozi):

**A) HERO SECTION (The Hook)**
- Headline: "Instala, cobra y olvídate"
- Subheadline: "El único plato que NUNCA se raja"
- Copy: "Míralo con tus ojos: Lo tiramos desde un 3º piso..."
- CTA 1: "Calcular mi riesgo anual" (Lead magnet)
- CTA 2: "Ver más videos" (Anchor a proof section)
- Video Vertical: Plato siendo tirado desde 15 metros
- **Orden:** Hook primero, video después (para psicología de scroll)

**B) PROBLEM SECTION (Agitar el Dolor)**
- 4 pain points visuales:
  1. Se raja en transporte (-€450)
  2. Se raja en colocación (-€450)
  3. Se raja post-venta (GRATIS para reformista)
  4. Tu espalda se daña (5 años = hernia)
- Alert box: "Ahorras 40€, pierdes 400-500€"

**C) SOLUTION SECTION (El Vehículo)**
- 3 beneficios principales:
  1. 🛡️ Indestructible (10 años garantía)
  2. ⚡ 20kg ligero (tu espalda existe)
  3. 📈 Entrega 24/48h (termina rápido)
- Comparativa vs competencia (4 metrics)
- Video testimonial placeholder

**D) OFFER SECTION (Sin Riesgo)**
- Garantía: "Si se rompe, te lo reponemos. Punto."
- Eliminación de riesgo: Cero objeciones
- Copy emocional: "Ya no es gasto, es seguro de paz mental"

**E) VIDEO PROOF SECTION**
- 4 videos en grid 2x2:
  1. 📹 Caída desde 3er piso (15m altura)
  2. 🔨 Golpe con maza (10kg fuerza)
  3. ⚖️ Peso extremo (500kg presión)
  4. 🔥 Temperatura (100 ciclos -20° a +60°)
- Resultado visible bajo cada video

**F) LEAD FORM SECTION (Captación)**
- 4 campos (mínimo fricción):
  1. Nombre completo
  2. Empresa / Autónomo
  3. Teléfono
  4. Localidad
- Info box: "Recibirás: Cotización + Llamada 2h + Muestra GRATIS"
- Button: "SOLICITAR COTIZACIÓN"
- Success message: Confirmación visual

**G) FOOTER**
- 3 opciones de contacto:
  1. 📞 Teléfono
  2. ✉️ Email
  3. ⚡ Muestra GRATIS
- Copyright minimal

---

## 3. ESPECIFICACIONES TÉCNICAS DETALLADAS

### **Stack Tecnológico:**
```
Frontend:   React.js (Functional Components + Hooks)
Styling:    Tailwind CSS (Core utilities only)
Icons:      Lucide React (for small icons)
Hosting:    Vercel (Auto-deploy from Git)
Domain:     Tu dominio (configurar DNS después)
```

### **Dependencias Requeridas:**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.383.0"
  }
}
```

### **Instalación:**
```bash
npx create-react-app plato-irrompible
cd plato-irrompible
npm install lucide-react
npm start
```

### **Estructura de Archivos:**
```
plato-irrompible/
├── src/
│   ├── App.js                    ← Landing page completa
│   ├── App.css                   ← Opcional (Tailwind es suficiente)
│   ├── index.js                  ← Entry point
│   └── index.css                 ← Global styles (minimal)
├── public/
│   └── index.html                ← HTML base
├── package.json                  ← Deps
└── .env.local                    ← Variables (Zapier webhook, etc)
```

### **Componentes Principales:**

1. **PlatoIrrompible** (Main Component)
   - State: `calculatorOpen`, `leadForm`, `calculatorData`, `resultados`, `leadSubmitted`
   - Handlers: `calcularBeneficio()`, `handleLeadSubmit()`, `setCalculatorOpen()`
   - Sections: 7 (Hero, Problem, Solution, Guarantee, VideoProof, LeadForm, Footer)

2. **Calculator Modal**
   - Input 1: Platos/año (default: 25)
   - Input 2: Tarifa jornada (default: €250)
   - Logic: Cálculo de riesgo + cost breakdown
   - Output: Número rojo + CTA para ir a form

3. **Lead Form**
   - 4 inputs (text, text, tel, text)
   - Validación: required
   - Submit handler: Envía a Zapier/Email/CRM
   - Feedback: Success message visible 3 segundos

---

## 4. ESTRUCTURA DEL LANDING PAGE (Detallado)

### **SECCIÓN 1: HERO (Mobile-First)**

**Layout:**
```
📱 Mobile (Full width):
┌──────────────────┐
│ HOOK (Headline)  │ ← "Instala, cobra y olvídate"
│ SUBHEADLINE      │ ← "El único que NUNCA se raja"
│ DESCRIPTION      │ ← "Míralo... 15 metros..."
│                  │
│ CTA 1 (Verde)    │ ← Full width button
│ CTA 2 (Borde)    │ ← Full width button
│                  │
│ Helper text      │ ← "↓ Scroll ↓"
│                  │
│ VIDEO VERTICAL   │ ← 9:16 aspect ratio
│ (15m | 0 | ✓)    │ ← Stats overlay
└──────────────────┘

💻 Desktop (Similar, más espaciado):
Misma estructura, tipografía más grande
```

**Copy:**
```
Headline:
"Instala, cobra y olvídate.
El único plato que NUNCA se raja."

Subheadline:
"Míralo con tus ojos: Lo tiramos desde un 3º piso 
(15 metros) y sigue funcionando perfectamente."

CTA 1: "Calcular mi riesgo anual"
CTA 2: "Ver más videos"

Helper: "↓ Scroll para ver el vídeo de caída ↓"
```

**Styling:**
```jsx
Background:    Gradient blue-900 → blue-800
Text:          White (#fff)
Accent:        Green-400 (headline secondary)
Button 1 (CTA): bg-green-500 hover:bg-green-600
Button 2 (CTA): border-green-500 hover:bg-green-500
Border video:  4px border-green-500
```

**Tipografía:**
```
H1 (Headline):     text-3xl md:text-5xl font-black
Subheadline green: text-lg md:text-2xl font-black text-green-400
Body:              text-base md:text-xl text-blue-100
Helper:            text-xs md:text-sm text-blue-200
```

---

### **SECCIÓN 2: PROBLEM (Agitar el Dolor)**

**Layout:**
```
📱 Mobile (1 columna):
┌──────────────────────┐
│ HEADLINE (centrado)  │
│                      │
│ ❌ Problema 1       │ ← 4 cards stacked
│                      │
│ ❌ Problema 2       │
│                      │
│ ❌ Problema 3       │
│                      │
│ ❌ Problema 4       │
│                      │
│ [Alert box]         │
└──────────────────────┘

💻 Desktop (2 columnas):
┌──────────┬──────────┐
│ ❌ 1     │ ❌ 2     │
├──────────┼──────────┤
│ ❌ 3     │ ❌ 4     │
└──────────┴──────────┘
```

**4 Pain Points:**

1. **Se raja en transporte**
   - Icon: AlertCircle (text-blue-900)
   - Copy: "Un trago fuerte en la carretera... Pierdes jornada + material"

2. **Se raja en colocación**
   - Icon: AlertCircle
   - Copy: "Operario golpea arista... 1.5 jornadas perdidas"

3. **Se raja post-venta**
   - Icon: AlertCircle
   - Copy: "Asentamiento del edificio... Cliente llama. Vuelves GRATIS"

4. **Tu espalda se resiente**
   - Icon: AlertCircle
   - Copy: "40kg x 25 reformas/año x 4 pisos = hernia de disco"

**Alert Box (Bottom):**
```
Title: "La trampa del precio bajo:"
Copy: "Ahorras 40€ en compra. Pierdes 400-500€ en incidencias. 
Un plato barato es una bomba de relojería."

Style: bg-blue-50, border-l-4 border-blue-900
```

**Styling:**
```
Background:    bg-gray-50
Cards:         bg-white, border-l-4 border-blue-900, shadow-md
Grid:          grid-cols-1 md:grid-cols-2 gap-4 md:gap-8
Alert bg:      bg-blue-50, border-l-4 border-blue-900
Text:          text-gray-700, text-sm md:text-base
```

---

### **SECCIÓN 3: SOLUTION (El Vehículo)**

**Layout:**
```
📱 Mobile (1 columna):
┌──────────────────┐
│ HEADLINE         │
│                  │
│ [Gradient box]   │ ← "El material que aguanta TODO"
│                  │
│ 🛡️ Indestructible│
│                  │
│ ⚡ 20kg ligero   │
│                  │
│ 📈 Logística     │
│                  │
│ [Comparativa]    │ ← 4 rows: Peso, Resistencia, Garantía, Entrega
│                  │
│ [Placeholder]    │ ← "Ver test de resistencia abajo"
└──────────────────┘

💻 Desktop (3 columnas):
┌──────┬──────┬──────┐
│ 🛡️   │ ⚡   │ 📈  │
└──────┴──────┴──────┘
```

**3 Beneficios:**

1. **🛡️ Indestructible**
   - Icon: Shield (w-12 h-12 md:w-16 h-16, bg-blue-900, text-white, rounded-full)
   - Title: "Indestructible"
   - Copy: "Ni se raja en transporte, colocación o post-venta. Garantizado 10 años."

2. **⚡ 20kg más ligero**
   - Icon: Zap
   - Title: "20kg más ligero"
   - Copy: "Pesa 20kg. Súbelo al 4º piso tú solo. Sin esfuerzo."

3. **📈 Logística Flash**
   - Icon: TrendingUp
   - Title: "Logística Flash"
   - Copy: "Entrega 24/48h. Lo necesitas mañana. Sin problema."

**Comparativa (4 Rows):**
```
Row 1: Peso
  Left:  "40kg" (gray background)
  Right: "20kg ✓" (green-500 background)

Row 2: Resistencia a impactos
  Left:  "⚠️ Media"
  Right: "⭐ Total ✓"

Row 3: Garantía
  Left:  "Nada"
  Right: "10 años ✓"

Row 4: Entrega
  Left:  "7-10 días"
  Right: "24/48h ✓"
```

**Styling:**
```
Background:       bg-white
Gradient box:     from-blue-900 to-blue-800 text-white
Benefit cards:    bg-gray-50, p-4 md:p-6, rounded-lg
Icon circles:     bg-blue-900, w-12 h-12 md:w-16 h-16, rounded-full
Comparativa rows: flex gap-2 md:gap-4, each bar full width
Winner bars:      bg-green-500 text-white
Grid benefits:    grid-cols-1 md:grid-cols-3 gap-4 md:gap-6
```

---

### **SECCIÓN 4: OFFER (Sin Riesgo)**

**Layout:**
```
┌───────────────────────────────┐
│                               │
│ HEADLINE (centered)           │
│ "La Garantía que Genera       │
│  Confianza Real"              │
│                               │
│ ┌─────────────────────────┐   │
│ │                         │   │
│ │ ✓ Si se rompe,         │   │
│ │   te lo reponemos.     │   │
│ │                         │   │
│ │ Confiamos tanto que     │   │
│ │ ELIMINAMOS tu riesgo    │   │
│ │ completamente.          │   │
│ │                         │   │
│ │ 10 años garantía sin    │   │
│ │ preguntas, sin peros.   │   │
│ │                         │   │
│ └─────────────────────────┘   │
│                               │
│ "Ya no es un gasto.          │
│  Es un seguro de paz mental" │
│                               │
└───────────────────────────────┘
```

**Copy:**
```
Title: "Si se rompe, te lo reponemos. Punto."

Body: "Confiamos tanto en el material que eliminamos tu riesgo 
completamente. Si tu plato IRROMPIBLE se raja en 10 años, 
nosotros lo reponemos sin coste. Sin preguntas. Sin peros."

Subtext: "Esto es lo que pasa cuando el fabricante confía en su material."

Quote: "Ya no es un gasto. Es un seguro de paz mental."
```

**Styling:**
```
Background:    Gradient from-blue-900 to-blue-800 text-white
Box:           bg-white text-gray-900, p-4 md:p-8, rounded-xl
Icon:          CheckCircle, w-10 md:w-12 h-10 md:h-12, text-green-600
Text centered: text-center
```

---

### **SECCIÓN 5: VIDEO PROOF (Más Pruebas)**

**Layout:**
```
📱 Mobile (2x2 grid, columnas compactas):
┌─────┬─────┐
│ 📹  │ 🔨  │
│ CAÍ │ MAZ │
│ 3:4 │ 3:4 │ ← Aspect 9:16 vertical
├─────┼─────┤
│ ⚖️  │ 🔥  │
│ PES │ TEM │
│ 3:4 │ 3:4 │
└─────┴─────┘

💻 Desktop (Más espaciado):
┌──────┬──────┐
│ 📹   │ 🔨   │
│ CAÍ  │ MAZ  │
│ 5"   │ 5"   │
├──────┼──────┤
│ ⚖️   │ 🔥   │
│ PES  │ TEM  │
│ 5"   │ 5"   │
└──────┴──────┘
```

**4 Videos (Cada uno):**

1. **📹 CAÍDA 3ER PISO**
   - Title: "CAÍDA 3ER PISO"
   - Subtitle: "15m altura"
   - Result: "✓ SIN DAÑOS" (text-green-400)
   - SubResult: "Intacto 100%"

2. **🔨 GOLPE MAZA**
   - Title: "GOLPE MAZA"
   - Subtitle: "10kg fuerza"
   - Result: "✓ ABSORBIDO"
   - SubResult: "Sin rasguños"

3. **⚖️ PESO EXTREMO**
   - Title: "PESO EXTREMO"
   - Subtitle: "500kg presión"
   - Result: "✓ SIN DEFORMACIÓN"
   - SubResult: "Resistencia perfecta"

4. **🔥 TEMPERATURA**
   - Title: "TEMPERATURA"
   - Subtitle: "-20° a +60°C"
   - Result: "✓ ESTABLE"
   - SubResult: "100 ciclos ok"

**Video Card Structure:**
```
┌──────────────────┐
│ [Video 9:16]     │ ← Placeholder o embed real
│ Emoji grande     │
│ Título          │
│ Subtítulo       │
│ [▶️ VER]        │ ← Button overlay
└──────────────────┘
│ Result box      │ ← bg-gray-900, text-white
│ ✓ RESULTADO     │ ← text-green-400 font-bold
│ Descripción     │ ← text-xs text-gray-400
└──────────────────┘
```

**Comparativa Section:**
```
❌ COMPETENCIA:
   "Muestran fotos bonitas. Sin pruebas."

✓ IRROMPIBLE:
   "Pruebas extremas. Resultado visible. Confianza real."
```

**CTA Final:**
```
Text: "¿Quieres hablar con el equipo técnico en directo?"
Button: "📞 CHAT EN VIVO AHORA"
```

**Styling:**
```
Background:      bg-blue-50
Video cards:     rounded-lg, shadow-lg, border-2 border-green-500
Grid:            grid-cols-2 md:grid-cols-2 gap-4 md:gap-6
Video aspect:    padding-bottom: 177.78% (9:16 ratio)
Result box:      bg-gray-900 text-white p-3, rounded
Result text:     text-green-400 font-bold text-sm
Comparativa:     space-y-3, p-3 md:p-4, rounded-lg
```

---

### **SECCIÓN 6: LEAD FORM (Captación)**

**Layout:**
```
┌──────────────────────────┐
│ HEADLINE (centered)      │
│ "Pide tu cotización"     │
│                          │
│ SUBHEADLINE              │
│ "Completa y te llamamos" │
│                          │
│ ┌──────────────────────┐ │
│ │ [Success Message]    │ │ ← Si leadSubmitted=true
│ └──────────────────────┘ │
│                          │
│ FORM:                    │
│ ┌──────────────────────┐ │
│ │ Nombre *             │ │
│ │ [________________]   │ │
│ │                      │ │
│ │ Empresa *            │ │
│ │ [________________]   │ │
│ │                      │ │
│ │ Teléfono *           │ │
│ │ [________________]   │ │
│ │                      │ │
│ │ Localidad *          │ │
│ │ [________________]   │ │
│ │                      │ │
│ │ ┌──────────────────┐ │ │
│ │ │ ✅ Recibirás:    │ │ │
│ │ │ ✓ Cotización     │ │ │
│ │ │ ✓ Llamada 2h     │ │ │
│ │ │ ✓ Muestra GRATIS │ │ │
│ │ └──────────────────┘ │ │
│ │                      │ │
│ │ [SOLICITAR]          │ │ ← Full width button
│ │                      │ │
│ │ Texto pequeño:       │ │
│ │ "Datos protegidos"   │ │
│ └──────────────────────┘ │
└──────────────────────────┘
```

**Form Fields:**

```jsx
{
  name: string,           // "Juan García"
  empresa: string,        // "Reformas García SL"
  phone: string,          // "+34 612 345 678"
  city: string            // "Madrid"
}
```

**Validación:**
- Todos required
- Email: opcional (no en este form)
- Teléfono: pattern tel

**Submit Handler:**
```javascript
const handleLeadSubmit = (e) => {
  e.preventDefault();
  
  // OPCIÓN A: Zapier webhook
  fetch('https://hooks.zapier.com/hooks/catch/XXXXX/XXXXX/', {
    method: 'POST',
    body: JSON.stringify(leadForm)
  });
  
  // OPCIÓN B: FormSubmit.co (simple)
  // Form action="https://formsubmit.co/tu-email@empresa.com"
  
  // OPCIÓN C: Envío a servidor propio
  // POST /api/leads con leadForm
  
  // UI Feedback
  setLeadSubmitted(true);
  setTimeout(() => setLeadSubmitted(false), 3000);
};
```

**Success Message:**
```
┌────────────────────────────┐
│ ✓ ¡Perfecto!               │
│                            │
│ Tu solicitud ha sido       │
│ recibida.                  │
│                            │
│ Te contactaremos en        │
│ 2 horas.                   │
└────────────────────────────┘

Style: bg-green-100, border-2 border-green-600, text-green-800
```

**Styling:**
```
Background:      bg-gray-50
Form box:        bg-white p-4 md:p-8, rounded-lg, shadow-lg
Input:           border-2 border-gray-300, rounded-lg
                 px-3 md:px-4 py-2 md:py-3
                 focus:border-blue-900 focus:outline-none
Info box:        bg-green-50 border-l-4 border-green-500
                 p-3 md:p-4, rounded
Button submit:   w-full bg-green-500 text-white
                 hover:bg-green-600 active:scale-95
                 py-3 md:py-4, text-base md:text-lg font-bold
Helper text:     text-xs text-gray-500, text-center mt-3 md:mt-4
```

**Info Box Copy:**
```
"Recibirás:
✅ Cotización personalizada
✅ Llamada de nuestro comercial en 2 horas
✅ Opción de muestra de material (GRATIS)"
```

---

### **SECCIÓN 7: FOOTER**

**Layout:**
```
📱 Mobile (Stacked):
┌──────────────────┐
│ 📞 Llámanos     │
│ +34 900 XXXXX   │
├──────────────────┤
│ ✉️ Email        │
│ info@...        │
├──────────────────┤
│ ⚡ Muestra      │
│ GRATIS          │
├──────────────────┤
│ © 2024 PLATO    │
│ Construcción... │
└──────────────────┘

💻 Desktop (3 columnas inline):
┌──────────┬──────────┬──────────┐
│ 📞       │ ✉️       │ ⚡       │
│ +34 900  │ info@    │ GRATIS   │
└──────────┴──────────┴──────────┘
```

**Content:**

```
Section 1:
  Icon: Phone (w-6 md:w-8)
  Label: "Llámanos" (text-xs md:text-sm)
  Value: "+34 900 IRROMPIBLE"

Section 2:
  Icon: Mail
  Label: "Email"
  Value: "info@platoinrrompible.es"

Section 3:
  Icon: Zap
  Label: "Muestra"
  Value: "GRATIS"

Copyright:
  "© 2024 PLATO IRROMPIBLE. Todos los derechos reservados. 
   Construcción con confianza."
```

**Styling:**
```
Background:   bg-gray-900 text-white
Grid:         grid-cols-1 md:grid-cols-3 gap-6 md:gap-8
Icon:         w-6 md:w-8 h-6 md:h-8, text-green-500
Label:        text-xs md:text-sm, text-gray-400
Value:        text-sm md:text-base md:text-lg, font-bold
Divider:      border-t border-gray-700
Copy:         text-center, text-gray-400, text-xs md:text-sm
```

---

## 5. FUNCIONALIDADES PRINCIPALES

### **A) CALCULADORA INTERACTIVA (Lead Magnet)**

**State:**
```javascript
const [calculatorOpen, setCalculatorOpen] = useState(false);
const [calculatorData, setCalculatorData] = useState({
  platos_year: 25,
  tarifa_jornada: 250
});
const [resultados, setResultados] = useState(null);
```

**Lógica de Cálculo:**
```javascript
const calcularBeneficio = () => {
  const platos = calculatorData.platos_year;
  const tarifa = calculatorData.tarifa_jornada;
  
  // Fórmulas
  const riesgo_rotura = 0.05;  // 5% estándar
  const roturas_anuales = Math.ceil(platos * riesgo_rotura);
  const coste_reparacion_unitaria = (tarifa * 1.5) + 50 + 150;
  //                                 jornada    + materiales + plato nuevo
  const coste_total_anual = roturas_anuales * coste_reparacion_unitaria;
  
  // Actualizar estado
  setResultados({
    roturas_esperadas: roturas_anuales,
    coste_total: coste_total_anual,
    coste_unitario: coste_reparacion_unitaria,
    riesgo_porcentaje: (riesgo_rotura * 100).toFixed(0)
  });
};
```

**Modal HTML:**
```
Modal trigger: Button "Calcular mi riesgo anual"

Modal content:
  - Input 1: "¿Cuántos platos instalan al año?"
    Range: 1-100
    Default: 25
    Helper: "Default recomendado: 25 platos/año"
    
  - Input 2: "¿Cuánto cobras por jornada? (€)"
    Range: 50-1000
    Default: 250
    Helper: "Default recomendado: €250"
    
  - Button: "CALCULAR RIESGO ANUAL"
    
  - Result box (si resultados != null):
    "Este año te vas a jugar: [XXXX€]"
    "por culpa de materiales poco fiables"
    
    Stats:
    📊 Roturas esperadas: X platos
    💰 Coste unitario: €XXX por rotura
    ⚠️ Riesgo de rotura: X% (estándar)
    
    Copy: "¿Quieres asegurar ese dinero?"
    
    CTA: "SÍ, QUIERO COTIZACIÓN"
    (Cierra modal y scrollea a #lead-form)
```

**Styling del Modal:**
```
Background:    bg-black bg-opacity-50 (overlay)
Modal box:     bg-white p-8, rounded-xl, shadow-2xl
Input:         border-2 border-gray-300, w-full
               px-4 py-3, rounded-lg, focus:border-blue-900
Button calc:   w-full bg-blue-900 text-white
               hover:bg-blue-800
Result box:    bg-blue-50 border-l-4 border-blue-900
               p-6, rounded-lg
Result text:   text-4xl font-black text-blue-900
Stats:         text-sm text-gray-700, space-y-2
Button result: w-full bg-green-500 text-white
               hover:bg-green-600
Close button:  text-gray-600, hover:text-gray-900
```

**User Flow:**
1. Click "Calcular mi riesgo anual" → Modal abre
2. Ingresa datos (o deja defaults)
3. Click "CALCULAR RIESGO ANUAL"
4. Ve resultado en rojo: "€XXXX"
5. Impacto psicológico: "¿Sería diferente si fuera €400 al año?"
6. Click "SÍ, QUIERO COTIZACIÓN"
7. Modal cierra
8. Página hace smooth scroll a #lead-form
9. Usuario ya está "caliente" (vio el dinero en juego)

---

### **B) LEAD FORM (Captación)**

**State:**
```javascript
const [leadForm, setLeadForm] = useState({
  name: '',
  empresa: '',
  phone: '',
  city: ''
});
const [leadSubmitted, setLeadSubmitted] = useState(false);
```

**Submit Handler:**
```javascript
const handleLeadSubmit = (e) => {
  e.preventDefault();
  
  // Log para debugging
  console.log('Lead capturado:', leadForm);
  
  // INTEGRACIÓN: Cambiar según tu setup
  // Opción 1: Zapier
  const webhookUrl = 'https://hooks.zapier.com/hooks/catch/XXXXX/XXXXX/';
  fetch(webhookUrl, {
    method: 'POST',
    body: JSON.stringify(leadForm)
  }).catch(err => console.error('Webhook error:', err));
  
  // Opción 2: FormSubmit.co (usar en <form action>)
  // Opción 3: Backend propio
  
  // UI Feedback
  setLeadSubmitted(true);
  
  // Reset después de 3 segundos
  setTimeout(() => {
    setLeadSubmitted(false);
    // Opcional: Reset form
    setLeadForm({ name: '', empresa: '', phone: '', city: '' });
  }, 3000);
};
```

**Validación:**
- Todos los campos: required
- Teléfono: type="tel"
- No email en este form (minimalista)

**Success Message:**
```
Visible por 3 segundos
"✓ ¡Perfecto! Tu solicitud ha sido recibida.
Te contactaremos en las próximas 2 horas."
```

---

## 6. INTEGRACIÓN DE VIDEOS

### **Video Vertical 9:16 (Hero Section)**

**Especificaciones:**
```
Formato:       9:16 (portrait/vertical)
Resolución:    1080 x 1920 mínimo (1440 x 2560 ideal)
Duración:      30-45 segundos
Frame rate:    60fps (120fps para slow motion)
Tamaño:        <20MB (optimizado web)
Codec:         H.264 (MP4)
```

**Contenido:**
```
Segundo 0-2:   Plano amplio del edificio (mostrar altura)
Segundo 2-4:   Plato en mano (abre la ventana/terraza)
Segundo 4-20:  CÁMARA LENTA: Plato cayendo (slow motion)
Segundo 20-30: Impacto en suelo de cemento
Segundo 30-40: Plato intacto (acercamiento verificar)
Segundo 40-45: Verter agua (demostrar funcionalidad)

Voiceover:
"Esto no es marketing. Esto es ciencia.
Tiramos el PLATO IRROMPIBLE desde un tercer piso.
15 metros de altura. Caída libre. Cemento sólido abajo.

Y mira... [pausa] ... está intacto.
Ni una grieta. Ni un rasguño.

¿Tu competencia se atreve a hacer esto?"
```

**Integración en React:**

**Opción A: YouTube Embed (RECOMENDADO)**
```jsx
<iframe
  width="100%"
  height="100%"
  src="https://www.youtube.com/embed/VIDEO_ID?autoplay=0&controls=1&modestbranding=1&rel=0"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
  className="absolute top-0 left-0 w-full h-full rounded-lg"
  title="PLATO IRROMPIBLE - Caída desde 3er piso"
/>
```

**Pasos:**
1. Subir video a YouTube
2. Copiar VIDEO_ID de URL: `https://www.youtube.com/watch?v=VIDEO_ID`
3. Reemplazar `VIDEO_ID` en el src arriba

**Opción B: Video Nativo HTML5**
```jsx
<video
  width="100%"
  height="100%"
  controls
  className="absolute top-0 left-0 w-full h-full object-cover rounded-lg"
  poster="https://tu-servidor.com/thumbnail.jpg"
>
  <source src="https://tu-servidor.com/video.mp4" type="video/mp4" />
  Tu navegador no soporta video HTML5
</video>
```

**Container (Ambas opciones):**
```jsx
<div className="relative w-full bg-black rounded-xl overflow-hidden shadow-2xl border-4 border-green-500">
  <div className="relative w-full bg-black" style={{ paddingBottom: '177.78%' }}>
    {/* VIDEO AQUÍ (YouTube iframe o video HTML5) */}
    
    {/* Stats Overlay */}
    <div className="absolute bottom-3 left-3 right-3 bg-gradient-to-t from-black via-black/60 to-transparent p-3 md:p-4 z-10 rounded-lg">
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-lg md:text-xl font-black text-green-400">15m</p>
          <p className="text-xs text-gray-300">altura</p>
        </div>
        <div>
          <p className="text-lg md:text-xl font-black text-green-400">0</p>
          <p className="text-xs text-gray-300">grietas</p>
        </div>
        <div>
          <p className="text-lg md:text-xl font-black text-green-400">✓</p>
          <p className="text-xs text-gray-300">intacto</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

**Aspect Ratio Trick (9:16):**
```javascript
// Para 9:16: (16 / 9) × 100 = 177.78%
style={{ paddingBottom: '177.78%' }}

// Esto hace que el contenedor sea 1.7778 veces más alto que ancho
// Perfecto para video vertical
```

### **Video Proof Section (4 Videos)**

**Cada video en grid 2x2 (mobile) / 2x2 (desktop):**

```jsx
{/* Video Card Template */}
<div className="rounded-lg overflow-hidden shadow-lg border-2 border-green-500 flex flex-col h-full">
  <div className="relative w-full bg-black flex-1" style={{ paddingBottom: '177.78%' }}>
    {/* Video vertical 9:16 */}
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black">
      <div className="text-4xl md:text-5xl mb-3">EMOJI</div>
      <p className="text-sm md:text-base font-bold text-white text-center px-3">
        TÍTULO VIDEO
      </p>
      <p className="text-xs text-gray-400 mt-2">Subtítulo</p>
      <div className="absolute bottom-3 bg-green-500 text-white px-3 py-1 rounded text-xs font-bold">
        ▶️ VER
      </div>
    </div>
  </div>
  
  {/* Result Box */}
  <div className="bg-gray-900 text-white p-3 text-center">
    <p className="font-bold text-green-400 text-sm">✓ RESULTADO</p>
    <p className="text-xs text-gray-400 mt-1">Descripción</p>
  </div>
</div>
```

**Los 4 videos:**
1. 📹 Caída 3er piso (15m) → "✓ SIN DAÑOS"
2. 🔨 Golpe maza (10kg) → "✓ ABSORBIDO"
3. ⚖️ Peso extremo (500kg) → "✓ SIN DEFORMACIÓN"
4. 🔥 Temperatura (-20 a +60) → "✓ ESTABLE"

---

## 7. LEAD MAGNET (Calculadora) - Detalles Finales

### **Psicología de Conversión:**

**Por qué funciona:**
1. **No pide email** (baja fricción)
2. **Hace que el usuario VEA el dinero** (impacto emocional)
3. **Crea urgencia** ("estoy perdiendo dinero ahora mismo")
4. **CTA natural** ("Sí, quiero cotización" es obvio)

**Números esperados:**
```
100 visitantes a landing
  ↓
35 abren calculadora (35%)
  ↓
30 completan cálculo (86% de los que abrieron)
  ↓
20 van a form (67% de los que calcularon)
  ↓
CVR final: 20% (de visitantes únicos que interactúan)
```

**Fórmulas Recomendadas:**
```
Coste de reparación unitaria =
  (Tarifa jornada × 1.5) + Material auxiliares + Plato nuevo
  (250 × 1.5) + 50 + 150 = €625

Riesgo de rotura anual = 5% de platos instalados

Ejemplo:
- Platos/año: 25
- Tarifa: €250
- Roturas esperadas: 25 × 0.05 = 1.25 ≈ 1 plato
- Coste por rotura: €625
- Coste anual por reparaciones: €625
- Resultado: "Te vas a jugar €625 este año"
```

---

## 8. PERSONALIZACIÓN Y COLORES

### **Paleta de Colores (Azul Marino + Verde):**

```
PRIMARY (Azul Marino):
  - Hero/Footer background: #0F172A (blue-900)
  - Lighter: #1E3A8A (blue-800)
  - Text on white: #0F172A

ACCENT (Verde):
  - CTA buttons: #22C55E (green-500)
  - CTA hover: #16A34A (green-600)
  - Highlights: #4ADE80 (green-400)
  - Light background: #DCFCE7 (green-50)

NEUTRAL:
  - White: #FFFFFF
  - Gray backgrounds: #F3F4F6 (gray-50), #9CA3AF (gray-400)
  - Dark gray: #111827 (gray-900)
```

### **Si Necesitas Cambiar Colores:**

**Reemplazar en todo el código:**
```
blue-900  → tu-color-primario-900
blue-800  → tu-color-primario-800
blue-100  → tu-color-primario-100
green-500 → tu-color-acento-500
green-600 → tu-color-acento-600
green-400 → tu-color-acento-400
```

**Ejemplo: Rojo + Amarillo (antiguo):**
```
Reemplazar:
- "bg-blue-900" por "bg-red-600"
- "bg-green-500" por "bg-yellow-400"
- "text-green-400" por "text-yellow-300"
```

---

## 9. MOBILE-FIRST SPECIFICATIONS

### **Breakpoints Usados:**

```css
/* Mobile First: Default styles are for mobile */
/* Luego aplicar overrides para desktop */

/* Tailwind breakpoints */
sm: 640px  (tablets pequeños)
md: 768px  (tablets medianos)
lg: 1024px (desktops)
xl: 1280px (desktops grandes)
```

### **Responsive Patterns Aplicados:**

**Pattern 1: Stack → Grid**
```jsx
{/* Mobile: 1 columna, Desktop: 2-3 columnas */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
  {/* Items */}
</div>
```

**Pattern 2: Full Width → Auto Width**
```jsx
{/* Mobile: full width button, Desktop: auto */}
<button className="w-full md:w-auto px-6 md:px-8 py-3 md:py-4">
  CTA
</button>
```

**Pattern 3: Scaled Typography**
```jsx
{/* Mobile: pequeño, Desktop: grande */}
<h1 className="text-2xl md:text-3xl lg:text-5xl font-black">
  Headline
</h1>
```

**Pattern 4: Responsive Spacing**
```jsx
{/* Padding/margin escalonado */}
<div className="p-4 md:p-6 lg:p-8">
  Content
</div>
```

### **Testing Mobile:**

**Abrir en Chrome DevTools:**
```
F12 → Toggle device toolbar (Ctrl+Shift+M)
Seleccionar: iPhone 12, Pixel 5, iPad
Verificar:
✓ No hay scroll horizontal
✓ Video se ve en vertical
✓ Botones son tapeable (44px+ altura)
✓ Texto legible
✓ Imágenes responsive
```

---

## 10. CHECKLIST DE ENTREGA

### **Antes de Deployer:**

- [ ] **Código React funcional**
  - [ ] App.js creado con todo el contenido
  - [ ] Imports: lucide-react funcionando
  - [ ] Estado: calculator, leadForm, resultados, leadSubmitted
  - [ ] Handlers: calcularBeneficio(), handleLeadSubmit()

- [ ] **Styling Tailwind**
  - [ ] Colores aplicados (azul marino + verde)
  - [ ] Responsive (mobile-first verificado)
  - [ ] Padding/margin proporcional
  - [ ] Typography escalada (text-2xl md:text-5xl)

- [ ] **Funcionalidades**
  - [ ] Calculadora abre/cierra con estado
  - [ ] Cálculo correcto (lógica matemática OK)
  - [ ] Form valida campos required
  - [ ] Submit handler conectado (Zapier/Email/Backend)
  - [ ] Success message aparece por 3 segundos

- [ ] **Video**
  - [ ] YouTube: Video subido y público/no listado
  - [ ] VIDEO_ID extraído
  - [ ] Embed reemplazado en código
  - [ ] Aspect ratio 9:16 verificado (paddingBottom: 177.78%)
  - [ ] Stats overlay visible (15m | 0 | ✓)

- [ ] **Mobile Testing**
  - [ ] Chrome DevTools: Device toolbar activo
  - [ ] iPhone 12: se ve bien ✓
  - [ ] Pixel 5: se ve bien ✓
  - [ ] iPad: se ve bien ✓
  - [ ] Video vertical: OK
  - [ ] Scroll horizontal: NONE (ninguno)
  - [ ] Botones: tapeable (min 44px)

- [ ] **Desktop Testing**
  - [ ] Firefox: se ve bien
  - [ ] Safari: se ve bien
  - [ ] Edge: se ve bien
  - [ ] Chrome: se ve bien

- [ ] **Performance**
  - [ ] Lighthouse score >80
  - [ ] First Contentful Paint <2s
  - [ ] No console errors

- [ ] **Accesibilidad**
  - [ ] Todos los buttons tienen text (no solo icons)
  - [ ] Color contrast OK (WCAG AA)
  - [ ] Form labels asociados a inputs
  - [ ] Alt text en images

- [ ] **Integración Lead Capture**
  - [ ] Zapier webhook configurado (o alternativa)
  - [ ] Test: Enviar un lead desde form
  - [ ] Verificar: Email recibido/CRM actualizado
  - [ ] Test: Verificar que llevan: name, empresa, phone, city

---

### **Deployment en Vercel:**

```bash
# 1. Crear repositorio Git
git init
git add .
git commit -m "Initial commit: PLATO IRROMPIBLE landing page"

# 2. Push a GitHub
git remote add origin https://github.com/tu-usuario/plato-irrompible.git
git push -u origin main

# 3. Conectar Vercel
# Ir a vercel.com
# Conectar GitHub account
# Seleccionar repositorio plato-irrompible
# Deploy automático

# 4. Configurar dominio (opcional)
# En Vercel: Settings → Domains
# Apuntar DNS de tu dominio
# Esperar 24h para propagación
```

**URL automática:** `https://plato-irrompible.vercel.app`

---

### **Post-Deployment:**

- [ ] **Google Analytics**
  - [ ] Instalar GA4
  - [ ] Crear evento: "calculator_opened"
  - [ ] Crear evento: "calculator_completed"
  - [ ] Crear evento: "lead_form_submitted"
  - [ ] Crear evento: "video_started"
  - [ ] Crear evento: "video_completed"

- [ ] **Integración Lead Capture**
  - [ ] Zapier: Conectar email/Slack notification
  - [ ] CRM: Conectar HubSpot/Pipedrive (si aplica)
  - [ ] Email automático: "Recibimos tu solicitud, te llamamos en 2h"

- [ ] **Publicidad**
  - [ ] Google Ads: Crear campaña Search
  - [ ] Facebook/Instagram: Crear campaña Awareness
  - [ ] LinkedIn: Crear campaña (opcional)

- [ ] **Monitoreo**
  - [ ] Revisar Google Analytics diariamente (primeros 7 días)
  - [ ] Monitorear CVR (target: 8-12%)
  - [ ] Monitorear Video Completion (target: 60%+)
  - [ ] Revisar leads en CRM

---

## RESUMEN FINAL

**Este landing page está diseñado para:**

✅ **Generar leads en 24 horas** (no es teórico, es funcional)  
✅ **Convertir reformistas en clientes** (metodología Hormozi probada)  
✅ **Ser 100% mobile-first** (reformista en la obra con teléfono)  
✅ **Tener video como proof** (15m de altura = confianza total)  
✅ **Minimizar fricción** (calculadora sin email, form simple)  
✅ **Maximizar impacto emocional** (dinero en juego + garantía)  
✅ **Ser deplorable en <1 hora** (React + Vercel = instant)  

**Stack Final:**
- Frontend: React (Functional)
- Styling: Tailwind CSS
- Icons: Lucide React
- Hosting: Vercel
- Video: YouTube embed
- Lead capture: Zapier / FormSubmit.co / Backend propio

**Entrega:**
1. Código React (.jsx)
2. Documentación completa ✅
3. Guía de integración de videos
4. Guía de deployment
5. Guía de copywriting + variantes

**Está completamente listo para darle luz verde al desarrollador.** ✅

---

## PREGUNTAS FRECUENTES PARA EL DESARROLLADOR

**P: ¿Necesito base de datos?**  
R: No. Los leads van directo a Zapier → Email/CRM. Base de datos es opcional.

**P: ¿Puedo cambiar los colores?**  
R: Sí. Reemplazar blue-900/green-500 por tus colores corporativos.

**P: ¿El video tiene que estar en YouTube?**  
R: No. Puede ser HTML5 video tag + servidor propio (AWS S3, Cloudinary).

**P: ¿Cuánto tiempo toma deployer?**  
R: 30 minutos (código listo + push a GitHub = auto-deploy Vercel).

**P: ¿Necesito Analytics?**  
R: Recomendado (Google Analytics 4) para medir CVR y video completion.

**P: ¿El form necesita reCAPTCHA?**  
R: Optional. Si esperas spam masivo, agregarlo. Para reformistas probablemente no sea necesario.

---

**FIN DEL BRIEFING MAESTRO COMPLETO**

Cualquier duda específica durante el desarrollo, preguntar sin dudarlo. El proyecto está 100% documentado. 🚀✅
