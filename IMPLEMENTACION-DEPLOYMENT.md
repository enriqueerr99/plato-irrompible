# 🚀 PLATO IRROMPIBLE - Guía de Implementación y Deployment

## 1. ARQUITECTURA DEL LANDING PAGE

### Stack Recomendado (Producción):
- **Frontend**: React.js (el código está optimizado para esto)
- **Hosting**: Vercel, Netlify o AWS Amplify
- **Email/CRM**: Integración con Zapier → tu CRM favorito (HubSpot, Pipedrive, etc.)
- **Forma de pago (opcional)**: Stripe para pagos directos

### Características Implementadas:
✅ **Responsive Mobile-First**: Optimizado para que el reformista lo vea en la obra (teléfono en la mano)
✅ **Calculadora interactiva**: Genera leads calientes porque hace que vea el dinero en juego
✅ **Formulario de captura**: 4 campos (Nombre, Empresa, Teléfono, Localidad)
✅ **Copywriting Hormozi**: "The Dream, The Problem, The Vehicle, The Offer"
✅ **Garantía visible**: Mensaje de confianza total
✅ **CTAs múltiples**: Calculadora, cotización, muestra gratis

---

## 2. CHECKLIST DE IMPLEMENTACIÓN

### FASE 1: CONFIGURACIÓN TÉCNICA (30 minutos)

- [ ] **Clonar/descargar el archivo `plato-irrompible-landing.jsx`**
- [ ] **Crear proyecto React**: 
  ```bash
  npx create-react-app plato-irrompible
  cd plato-irrompible
  ```
- [ ] **Instalar dependencias** (solo Lucide Icons ya está incluido):
  ```bash
  npm install lucide-react
  ```
- [ ] **Copiar el componente** en `src/App.js`
- [ ] **Testear localmente**:
  ```bash
  npm start
  ```

### FASE 2: INTEGRACIÓN DE LEADS (1 hora)

**Opción A: Formulario → Email automático**
1. [ ] Crear cuenta en **Zapier** o **Make**
2. [ ] Configurar webhook: Cuando se envíe el formulario → Enviar email a tu comercial
3. [ ] Reemplazar en el código la línea:
   ```javascript
   // ANTES:
   console.log('Lead capturado:', leadForm);
   
   // DESPUÉS:
   const webhookUrl = 'https://hooks.zapier.com/hooks/catch/XXXXX/XXXXX/';
   fetch(webhookUrl, {
     method: 'POST',
     body: JSON.stringify(leadForm)
   });
   ```

**Opción B: CRM directo (HubSpot, Pipedrive)**
1. [ ] Obtener API Key de tu CRM
2. [ ] Instalar SDK oficial:
   ```bash
   npm install @hubspot/api-client  # Para HubSpot
   ```
3. [ ] Crear función `submitLead()` que envíe directamente a CRM
4. [ ] Guardar API Key en variables de entorno (`.env`)

**Opción C: FormSubmit.co (Más simple, sin código)**
1. [ ] Ir a https://formsubmit.co
2. [ ] Crear formulario con tu email
3. [ ] El formulario automáticamente envía emails

### FASE 3: HOSTEO Y DEPLOYMENT (15 minutos)

**En Vercel (RECOMENDADO - muy simple):**
1. [ ] Instalar CLI: `npm install -g vercel`
2. [ ] Ejecutar: `vercel`
3. [ ] Seguir wizard (conectar repo GitHub, seleccionar proyecto)
4. [ ] ¡Listo! Tu dominio es: `plato-irrompible.vercel.app`

**En Netlify:**
1. [ ] Push del código a GitHub
2. [ ] Conectar repositorio en Netlify
3. [ ] Deploy automático en cada push

**Con dominio personalizado:**
1. [ ] Comprar dominio en Namecheap, Google Domains o similar
2. [ ] En Vercel/Netlify: Sección "Domains"
3. [ ] Apuntar DNS del dominio
4. [ ] Esperar 24h para propagación

---

## 3. CONFIGURACIÓN DE VARIABLES DE ENTORNO

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Webhook de Zapier
REACT_APP_ZAPIER_WEBHOOK=https://hooks.zapier.com/hooks/catch/XXXXX/XXXXX/

# Email del comercial (si usas FormSubmit)
REACT_APP_CONTACT_EMAIL=tu-email@empresa.com

# Tu número de teléfono
REACT_APP_PHONE=+34 900 XXXXXXX
```

---

## 4. CUSTOMIZACIÓN DEL CONTENIDO

### Cambiar Precios y Valores (líneas clave del código):

**Línea ~110**: Cambiar defaults de la calculadora
```javascript
const [calculatorData, setCalculatorData] = useState({
  platos_year: 25,          // ← Cambiar si tu promedio es diferente
  tarifa_jornada: 250       // ← Cambiar según tarifa media de mercado
});
```

**Línea ~130**: Ajustar fórmula de cálculo de riesgo
```javascript
const riesgo_rotura = 0.05;                          // ← % de riesgo esperado
const coste_reparacion_unitaria = (tarifa * 1.5) + 50 + 150;  
//                                      ↑ Jornada   ↑ Materiales  ↑ Plato nuevo
```

### Cambiar Colores (Branding):

**Color primario rojo**:
```javascript
// Buscar y reemplazar:
"bg-red-600"  → "bg-blue-600"
"text-red-600" → "text-blue-600"
```

**Color secundario amarillo**:
```javascript
"bg-yellow-400" → "bg-orange-400"
```

### Cambiar Textos (Copywriting):

**Headline principal** (línea ~67):
```javascript
// Cambiar:
"Instala, cobra y olvídate..."
// Por tu variante
```

**Garantía** (línea ~380):
```javascript
// Cambiar "10 años" por el tiempo que ofrezcas
```

---

## 5. OPTIMIZACIONES RECOMENDADAS (Fase 2)

### SEO Básico:
- [ ] Agregar `<head>` tags en `index.html`:
  ```html
  <meta name="description" content="Platos de ducha irrompibles con garantía total. 20kg más ligero, entrega 24/48h. Sin incidencias post-venta.">
  <meta name="keywords" content="plato ducha, irrompible, reforma, construcción">
  <title>PLATO IRROMPIBLE - Garantía Total</title>
  ```

### Google Analytics:
- [ ] Instalar: `npm install react-gtag`
- [ ] Trackear eventos: "Formulario enviado", "Calculadora usada", etc.

### Mejora de velocidad:
- [ ] Lazy loading para imágenes (cuando agregues imágenes reales)
- [ ] Minificar CSS (Vercel lo hace automático)

### A/B Testing (Importante para Hormozi):
- [ ] Test Headline A: "Instala, cobra y olvídate"
- [ ] Test Headline B: "Deja de perder 400€ en reparaciones innecesarias"
- [ ] Usar herramienta: Google Optimize, VWO o similar

---

## 6. FLUJO DE VENTAS POST-LANDING

### Cuando el reformista completa el formulario:

```
1. Lead entra en tu CRM (Zapier/HubSpot)
   ↓
2. Email automático al comercial + al cliente
   ↓
3. Comercial llama en 2 horas (promesa del landing)
   ↓
4. Ofrecer:
   - Cotización personalizada
   - MUESTRA GRATIS (clave: que la vea en la mano)
   - Plan de pago flexible (1 plato, 5 platos, 30 platos/año)
   ↓
5. Cierre: "Envío en 24/48h" (diferencial de velocidad)
```

---

## 7. MÉTRICAS QUE DEBES TRACKEAR

### KPIs del Landing:

| Métrica | Target | Herramienta |
|---------|--------|------------|
| **Tasa de conversión** (leads/visitas) | 8-12% | Google Analytics |
| **Tasa de uso calculadora** | 40%+ | Events en GA |
| **Tasa de envío formulario** | 20-30% (de calculadora) | Zapier/CRM |
| **Tiempo promedio en página** | 2:30 min+ | Google Analytics |
| **Bounce Rate** | <40% | Google Analytics |
| **Conversión a cotización** | 60%+ de leads | Pipedrive/HubSpot |

### Scripts de tracking (ejemplo):

```javascript
// Trackear click en calculadora
const trackCalculatorClick = () => {
  gtag.event('engagement', {
    'event_category': 'calculator',
    'event_label': 'opened'
  });
  setCalculatorOpen(true);
};

// Trackear envío de formulario
const handleLeadSubmit = (e) => {
  e.preventDefault();
  gtag.event('conversion', {
    'event_category': 'lead',
    'event_label': 'form_submitted'
  });
  // ... resto del código
};
```

---

## 8. INSTRUCCIONES PARA EL COMERCIAL

**Card de venta (qué decir en la llamada):**

```
"Hola [Nombre], te llamamos porque vimos que te interesa optimizar tus reformas.

🎯 Nuestro plato IRROMPIBLE es diferente:
   • 0 incidencias post-venta (garantía 10 años)
   • 20kg más ligero que la competencia (tu espalda te lo agradece)
   • Entrega en 24/48h

💰 Según nuestro calculador, este año puedes estar jugándote [XXXX€] en reparaciones 
   de platos que se rajan.

✅ Te propongo:
   → Enviarte una muestra GRATIS para que lo veas en la mano
   → Hacerte una cotización personalizada según tu volumen
   → Plan flexible: desde 1 plato hasta 30/año

¿Cuándo prefieres recibirla? ¿Mañana en la obra?"
```

---

## 9. TROUBLESHOOTING

### "El formulario no envía datos"
- [ ] Verificar que Zapier webhook URL está correcta
- [ ] Abrir DevTools (F12) → Console y buscar errores CORS
- [ ] Solución: Agregar headers CORS en Zapier/servidor backend

### "La calculadora no calcula"
- [ ] Verificar que los inputs tienen valores numéricos
- [ ] Revisar que el botón `onClick` ejecuta `calcularBeneficio()`
- [ ] Probar en consola: `console.log(calculatorData)`

### "El mobile se ve roto"
- [ ] Grid `md:grid-cols-2` se coloca verticalmente en móvil (✓ Correcto)
- [ ] Aumentar padding en mobile: Ajustar `px-4` a `px-6` en secciones
- [ ] Testear en Chrome DevTools → Responsive Mode

---

## 10. NEXT STEPS (Semanas 2-4)

### Semana 2: Tráfico
- [ ] Crear anuncios Google Ads dirigidos a reformistas
- [ ] Compartir landing en grupos de WhatsApp de construcción
- [ ] Email a lista existente de clientes

### Semana 3: Optimización
- [ ] Analizar datos en Google Analytics
- [ ] A/B test de headline (cambiar y medir)
- [ ] Mejorar copy según feedback de comercial

### Semana 4: Escalado
- [ ] Si CVR > 8%, aumentar presupuesto en publicidad
- [ ] Crear versión en PDF del landing para enviar por email
- [ ] Grabar vídeo de test de resistencia (core diferencial)

---

## 📞 CONTACTO DE SOPORTE

Si necesitas ajustes técnicos:
1. Revisa este documento
2. Pregunta en ChatGPT/Claude con el código
3. Contacta con desarrollador React freelance (Upwork, Toptal)

---

**¡Adelante! Este landing está diseñado para convertir reformistas en clientes de largo plazo.** 

El secreto: La calculadora genera awareness del dolor (€ que pierden), y el formulario captura el lead caliente.

🎯 **Meta realista**: 100 visitas = 10 leads = 6 cotizaciones = 3 clientes nuevos = 4.500€ en venta (1.500€ x 3)
