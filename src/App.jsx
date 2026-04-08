import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Zap, Shield, TrendingUp, Phone, Mail } from 'lucide-react';

export default function PlatoIrrompible() {
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', empresa: '', phone: '', city: '' });
  const [calculatorData, setCalculatorData] = useState({
    platos_year: 25,
    tarifa_jornada: 250
  });
  const [resultados, setResultados] = useState(null);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // Lógica de calculadora
  const calcularBeneficio = () => {
    const platos = calculatorData.platos_year;
    const tarifa = calculatorData.tarifa_jornada;
    
    const riesgo_rotura = 0.05; // 5% de riesgo estándar
    const roturas_anuales = Math.ceil(platos * riesgo_rotura);
    const coste_reparacion_unitaria = (tarifa * 1.5) + 50 + 150; // Jornada + materiales + plato nuevo
    const coste_total_anual = roturas_anuales * coste_reparacion_unitaria;
    
    setResultados({
      roturas_esperadas: roturas_anuales,
      coste_total: coste_total_anual,
      coste_unitario: coste_reparacion_unitaria,
      riesgo_porcentaje: (riesgo_rotura * 100).toFixed(0)
    });
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la integración con tu CRM/Email
    console.log('Lead capturado:', leadForm);
    setLeadSubmitted(true);
    setTimeout(() => setLeadSubmitted(false), 3000);
  };

  return (
    <div className="bg-white text-gray-900 font-sans">
      {/* HERO SECTION - Mobile First: Hook PRIMERO, Video DESPUÉS */}
      <section className="bg-gradient-to-b from-blue-900 to-blue-800 text-white py-8 px-4 md:px-8 lg:px-12 md:py-16">
        <div className="max-w-full mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12">

            {/* TEXT CONTENT - Left side on desktop */}
            <div className="flex-1 mb-8 lg:mb-0 text-center lg:text-left">
              {/* HEADLINE + HOOK - Primero (Antes que el video) */}
              <div className="mb-8 md:mb-12">
                <div className="inline-block bg-blue-700 px-3 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-bold mb-4 md:mb-6">
                  LA PRUEBA FINAL DE RESISTENCIA
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-3 md:mb-4">
                  Instala, cobra y olvídate.
                  <br />
                  <span className="text-green-400">El único plato que NUNCA se raja.</span>
                </h1>

                <p className="text-base md:text-lg lg:text-xl text-blue-100 leading-relaxed mb-6 md:mb-8">
                  Míralo con tus ojos: <strong>Lo tiramos desde un 3º piso (15 metros) y sigue funcionando perfectamente.</strong>
                </p>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 md:gap-4 mb-6 md:mb-8 lg:items-start">
                  <button
                    onClick={() => setCalculatorOpen(true)}
                    className="w-full sm:w-auto lg:w-full bg-green-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg text-base md:text-lg font-bold hover:bg-green-600 transition transform hover:scale-105 active:scale-95"
                  >
                    Calcular mi riesgo anual
                  </button>

                  <a
                    href="#video-proof"
                    className="w-full sm:w-auto lg:w-full border-2 border-green-500 text-green-400 px-6 md:px-8 py-3 md:py-4 rounded-lg text-base md:text-lg font-bold hover:bg-green-500 hover:text-white transition transform hover:scale-105 active:scale-95 text-center"
                  >
                    Ver más videos
                  </a>
                </div>

                <p className="text-xs md:text-sm text-blue-200 lg:hidden">
                  ↓ Scroll para ver el video de caída desde 3er piso ↓
                </p>
              </div>
            </div>

            {/* VIDEO VERTICAL - Right side on desktop */}
            <div className="flex-shrink-0 w-full lg:w-auto lg:flex lg:justify-end">
              <div className="rounded-xl overflow-hidden shadow-2xl border-4 border-green-500 max-w-sm mx-auto md:max-w-md lg:max-w-sm w-full lg:w-80">
                <div className="relative w-full bg-black" style={{ paddingBottom: '177.78%' }}>
              {/* Video vertical 9:16 */}
              <iframe
                src="https://www.youtube.com/embed/XXXXXXXXXXXXX?autoplay=0&controls=1&modestbranding=1&rel=0"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                title="PLATO IRROMPIBLE - Caída desde 3er piso"
                style={{ aspectRatio: '9/16' }}
              />
              
              {/* Stats Overlay (esquina inferior) */}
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

              {/* Play Button overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/40 transition cursor-pointer rounded-lg group">
                <div className="text-5xl md:text-6xl opacity-80 group-hover:opacity-100 transition">▶️</div>
              </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CALCULATOR MODAL */}
      {calculatorOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Calculadora de Beneficio Real
            </h2>

            <div className="space-y-6">
              {/* Input 1 */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  ¿Cuántos platos instalas al año?
                </label>
                <input
                  type="number"
                  min="1"
                  value={calculatorData.platos_year}
                  onChange={(e) => setCalculatorData({
                    ...calculatorData,
                    platos_year: parseInt(e.target.value) || 1
                  })}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 text-lg font-bold focus:border-red-600 focus:outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">Default recomendado: 25 platos/año</p>
              </div>

              {/* Input 2 */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  ¿Cuánto cobras por jornada de trabajo? (€)
                </label>
                <input
                  type="number"
                  min="50"
                  value={calculatorData.tarifa_jornada}
                  onChange={(e) => setCalculatorData({
                    ...calculatorData,
                    tarifa_jornada: parseInt(e.target.value) || 250
                  })}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 text-lg font-bold focus:border-red-600 focus:outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">Default recomendado: 250€</p>
              </div>
            </div>

            <button
              onClick={calcularBeneficio}
              className="w-full bg-blue-900 text-white py-4 rounded-lg font-bold text-lg mt-8 hover:bg-blue-800 transition"
            >
              CALCULAR RIESGO ANUAL
            </button>

            {resultados && (
              <div className="mt-8 bg-blue-50 p-6 rounded-lg border-l-4 border-blue-900">
                <p className="text-gray-700 mb-4">
                  <strong>Este año te vas a jugar:</strong>
                </p>
                <p className="text-4xl font-black text-blue-900 mb-4">
                  {resultados.coste_total.toLocaleString('es-ES')}€
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  por culpa de materiales poco fiables.
                </p>

                <div className="space-y-2 text-sm text-gray-700 mb-6 bg-white p-3 rounded">
                  <p>📊 <strong>Roturas esperadas:</strong> {resultados.roturas_esperadas} platos</p>
                  <p>💰 <strong>Coste unitario:</strong> {resultados.coste_unitario}€ por rotura</p>
                  <p>⚠️ <strong>Riesgo de rotura:</strong> {resultados.riesgo_porcentaje}% (estándar)</p>
                </div>

                <p className="text-sm font-bold text-blue-900 mb-6">
                  ¿Quieres asegurar ese dinero?
                </p>

                <button
                  onClick={() => {
                    setCalculatorOpen(false);
                    document.getElementById('lead-form').scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 transition"
                >
                  SÍ, QUIERO COTIZACIÓN
                </button>
              </div>
            )}

            <button
              onClick={() => setCalculatorOpen(false)}
              className="w-full mt-4 text-gray-600 font-semibold hover:text-gray-900 transition"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* THE PROBLEM SECTION - Agitar el dolor - Mobile First */}
      <section className="bg-gray-50 py-12 md:py-16 px-4 md:px-8 lg:px-12">
        <div className="max-w-full mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-center mb-8 md:mb-12 text-gray-900">
            ¿Cuánto cuesta realmente un plato barato?
          </h2>

          {/* Grid 1 columna en mobile, 2 en tablet/desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-8 md:mb-12">
            {/* Problema 1 */}
            <div className="bg-white p-4 md:p-6 rounded-lg border-l-4 border-blue-900 shadow-md">
              <AlertCircle className="w-6 md:w-8 h-6 md:h-8 text-blue-900 mb-3" />
              <h3 className="text-base md:text-lg font-bold mb-2">Se raja en transporte</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                Un trago fuerte en la carretera y se agrieta. Pierdes 1 jornada (250-300€) + nuevo plato.
              </p>
            </div>

            {/* Problema 2 */}
            <div className="bg-white p-4 md:p-6 rounded-lg border-l-4 border-blue-900 shadow-md">
              <AlertCircle className="w-6 md:w-8 h-6 md:h-8 text-blue-900 mb-3" />
              <h3 className="text-base md:text-lg font-bold mb-2">Se raja en colocación</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                El operario golpea la arista. Grieta. Tienes que bajarlo e ir a buscar otro. 1,5 jornadas perdidas.
              </p>
            </div>

            {/* Problema 3 */}
            <div className="bg-white p-4 md:p-6 rounded-lg border-l-4 border-blue-900 shadow-md">
              <AlertCircle className="w-6 md:w-8 h-6 md:h-8 text-blue-900 mb-3" />
              <h3 className="text-base md:text-lg font-bold mb-2">Se raja después (post-venta)</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                El edificio se asienta. Fisura a los 3 meses. Cliente llama. TÚ tienes que volver. GRATIS.
              </p>
            </div>

            {/* Problema 4 */}
            <div className="bg-white p-4 md:p-6 rounded-lg border-l-4 border-blue-900 shadow-md">
              <AlertCircle className="w-6 md:w-8 h-6 md:h-8 text-blue-900 mb-3" />
              <h3 className="text-base md:text-lg font-bold mb-2">Tu espalda se resiente</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                40kg x 25 reformas/año x 4 pisos sin ascensor = hernia de disco garantizada.
              </p>
            </div>
          </div>

          {/* Alert box */}
          <div className="bg-blue-50 border-l-4 border-blue-900 p-4 md:p-6 rounded-lg">
            <p className="text-gray-800 mb-2 font-bold text-sm md:text-base">
              La trampa del precio bajo:
            </p>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              Ahorras 40€. Pero pierdes 400-500€ en incidencias. <strong>Un plato barato es una bomba de relojería.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* THE SOLUTION - PLATO IRROMPIBLE - Mobile First */}
      <section className="bg-white py-12 md:py-16 px-4 md:px-8 lg:px-12">
        <div className="max-w-full mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-center mb-8 text-gray-900">
            Presentamos: PLATO IRROMPIBLE
          </h2>

          <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-6 md:p-8 rounded-xl mb-8 text-center">
            <p className="text-lg md:text-xl font-bold mb-2">El material que aguanta TODO.</p>
            <p className="text-sm md:text-base">
              Ni en transporte, ni en colocación, ni después.
              Tu espalda y tu bolsillo te lo agradecerán.
            </p>
          </div>

          {/* Beneficios - 1 columna en mobile */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
            {/* Beneficio 1 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-lg text-center hover:shadow-lg transition">
              <div className="bg-blue-900 w-12 md:w-16 h-12 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Shield className="w-6 md:w-8 h-6 md:h-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-bold mb-2">Indestructible</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                <strong>Ni se raja</strong> en transporte, colocación o post-venta. Garantizado 10 años.
              </p>
            </div>

            {/* Beneficio 2 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-lg text-center hover:shadow-lg transition">
              <div className="bg-blue-900 w-12 md:w-16 h-12 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Zap className="w-6 md:w-8 h-6 md:h-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-bold mb-2">20kg más ligero</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                <strong>Pesa 20kg.</strong> Súbelo al 4º piso sin ascensor tú solo. Sin esfuerzo.
              </p>
            </div>

            {/* Beneficio 3 */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-lg text-center hover:shadow-lg transition">
              <div className="bg-blue-900 w-12 md:w-16 h-12 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <TrendingUp className="w-6 md:w-8 h-6 md:h-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-bold mb-2">Logística Flash</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                <strong>Entrega 24/48h.</strong> Lo necesitas mañana. Sin problema.
              </p>
            </div>
          </div>

          {/* Comparativa visual */}
          <div className="bg-white border-2 border-gray-200 rounded-lg p-4 md:p-8 mb-8 md:mb-12">
            <h3 className="text-lg md:text-xl font-bold text-center mb-6 text-gray-900">
              IRROMPIBLE vs. Competencia
            </h3>
            
            <div className="space-y-3">
              {/* Peso */}
              <div>
                <p className="text-xs md:text-sm font-bold text-gray-700 mb-2">Peso</p>
                <div className="flex gap-2 md:gap-4">
                  <div className="flex-1">
                    <div className="bg-gray-300 h-6 md:h-8 rounded-lg flex items-center justify-center text-xs md:text-sm font-bold text-gray-700">
                      40kg
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="bg-green-500 h-6 md:h-8 rounded-lg flex items-center justify-center text-xs md:text-sm font-bold text-white">
                      20kg ✓
                    </div>
                  </div>
                </div>
              </div>

              {/* Resistencia */}
              <div>
                <p className="text-xs md:text-sm font-bold text-gray-700 mb-2">Resistencia</p>
                <div className="flex gap-2 md:gap-4">
                  <div className="flex-1">
                    <div className="bg-gray-300 h-6 md:h-8 rounded-lg flex items-center justify-center text-xs md:text-sm font-bold text-gray-700">
                      Media ⚠️
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="bg-green-500 h-6 md:h-8 rounded-lg flex items-center justify-center text-xs md:text-sm font-bold text-white">
                      Total ✓
                    </div>
                  </div>
                </div>
              </div>

              {/* Garantía */}
              <div>
                <p className="text-xs md:text-sm font-bold text-gray-700 mb-2">Garantía</p>
                <div className="flex gap-2 md:gap-4">
                  <div className="flex-1">
                    <div className="bg-gray-300 h-6 md:h-8 rounded-lg flex items-center justify-center text-xs md:text-sm font-bold text-gray-700">
                      Nada
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="bg-green-500 h-6 md:h-8 rounded-lg flex items-center justify-center text-xs md:text-sm font-bold text-white">
                      10 años ✓
                    </div>
                  </div>
                </div>
              </div>

              {/* Entrega */}
              <div>
                <p className="text-xs md:text-sm font-bold text-gray-700 mb-2">Entrega</p>
                <div className="flex gap-2 md:gap-4">
                  <div className="flex-1">
                    <div className="bg-gray-300 h-6 md:h-8 rounded-lg flex items-center justify-center text-xs md:text-sm font-bold text-gray-700">
                      7-10 días
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="bg-green-500 h-6 md:h-8 rounded-lg flex items-center justify-center text-xs md:text-sm font-bold text-white">
                      24/48h ✓
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Placeholder para test de resistencia */}
          <div className="bg-gray-100 border-2 border-dashed border-gray-400 rounded-lg p-6 md:p-12 text-center mb-8">
            <div className="text-4xl md:text-6xl mb-3 md:mb-4">🔨</div>
            <p className="text-gray-600 font-semibold text-sm md:text-base">
              Ver test de resistencia con maza (abajo)
            </p>
            <p className="text-xs md:text-sm text-gray-500 mt-2">
              Scroll down para los 4 videos completos
            </p>
          </div>
        </div>
      </section>

      {/* VIDEO PROOF SECTION - Mobile First Vertical Videos */}
      <section id="video-proof" className="bg-blue-50 py-12 md:py-16 px-4 md:px-8 lg:px-12">
        <div className="max-w-full mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-center mb-3 text-gray-900">
            LA PRUEBA QUE HABLA SOLA
          </h2>
          
          <p className="text-center text-gray-700 mb-8 text-sm md:text-base max-w-2xl mx-auto">
            No es marketing. Son pruebas extremas. Tests que la competencia NO puede hacer.
          </p>

          {/* Grid de videos VERTICAL - Mobile Carousel feel */}
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6 mb-12">
            
            {/* Video 1: Caída desde 3er piso */}
            <div className="rounded-lg overflow-hidden shadow-lg border-2 border-green-500 flex flex-col h-full">
              <div className="relative w-full bg-black flex-1" style={{ paddingBottom: '177.78%', position: 'relative' }}>
                {/* Video vertical placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black">
                  <div className="text-4xl md:text-5xl mb-3">📹</div>
                  <p className="text-sm md:text-base font-bold text-white text-center px-3 leading-tight">
                    CAÍDA 3ER PISO
                  </p>
                  <p className="text-xs text-gray-400 mt-2">15m altura</p>
                  <div className="absolute bottom-3 bg-green-500 text-white px-3 py-1 rounded text-xs font-bold">
                    ▶️ VER
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 text-white p-3 text-center">
                <p className="font-bold text-green-400 text-sm">✓ SIN DAÑOS</p>
                <p className="text-xs text-gray-400 mt-1">Intacto 100%</p>
              </div>
            </div>

            {/* Video 2: Golpe con maza */}
            <div className="rounded-lg overflow-hidden shadow-lg border-2 border-green-500 flex flex-col h-full">
              <div className="relative w-full bg-black flex-1" style={{ paddingBottom: '177.78%', position: 'relative' }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black">
                  <div className="text-4xl md:text-5xl mb-3">🔨</div>
                  <p className="text-sm md:text-base font-bold text-white text-center px-3 leading-tight">
                    GOLPE MAZA
                  </p>
                  <p className="text-xs text-gray-400 mt-2">10kg fuerza</p>
                  <div className="absolute bottom-3 bg-green-500 text-white px-3 py-1 rounded text-xs font-bold">
                    ▶️ VER
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 text-white p-3 text-center">
                <p className="font-bold text-green-400 text-sm">✓ ABSORBIDO</p>
                <p className="text-xs text-gray-400 mt-1">Sin rasguños</p>
              </div>
            </div>

            {/* Video 3: Peso extremo */}
            <div className="rounded-lg overflow-hidden shadow-lg border-2 border-green-500 flex flex-col h-full">
              <div className="relative w-full bg-black flex-1" style={{ paddingBottom: '177.78%', position: 'relative' }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black">
                  <div className="text-4xl md:text-5xl mb-3">⚖️</div>
                  <p className="text-sm md:text-base font-bold text-white text-center px-3 leading-tight">
                    PESO EXTREMO
                  </p>
                  <p className="text-xs text-gray-400 mt-2">500kg presión</p>
                  <div className="absolute bottom-3 bg-green-500 text-white px-3 py-1 rounded text-xs font-bold">
                    ▶️ VER
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 text-white p-3 text-center">
                <p className="font-bold text-green-400 text-sm">✓ SIN DEFORMACIÓN</p>
                <p className="text-xs text-gray-400 mt-1">Resistencia perfecta</p>
              </div>
            </div>

            {/* Video 4: Temperatura extrema */}
            <div className="rounded-lg overflow-hidden shadow-lg border-2 border-green-500 flex flex-col h-full">
              <div className="relative w-full bg-black flex-1" style={{ paddingBottom: '177.78%', position: 'relative' }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black">
                  <div className="text-4xl md:text-5xl mb-3">🔥</div>
                  <p className="text-sm md:text-base font-bold text-white text-center px-3 leading-tight">
                    TEMPERATURA
                  </p>
                  <p className="text-xs text-gray-400 mt-2">-20° a +60°C</p>
                  <div className="absolute bottom-3 bg-green-500 text-white px-3 py-1 rounded text-xs font-bold">
                    ▶️ VER
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 text-white p-3 text-center">
                <p className="font-bold text-green-400 text-sm">✓ ESTABLE</p>
                <p className="text-xs text-gray-400 mt-1">100 ciclos ok</p>
              </div>
            </div>

          </div>

          {/* Comparativa simple */}
          <div className="bg-white border-2 border-blue-900 rounded-lg p-4 md:p-6 mb-8">
            <h3 className="text-lg md:text-xl font-bold text-center mb-4 text-gray-900">
              Diferencia clara
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                <div className="text-xl">❌</div>
                <div className="text-sm md:text-base">
                  <p className="font-bold text-gray-900">Competencia</p>
                  <p className="text-gray-600 text-xs md:text-sm">Muestran fotos bonitas. Sin pruebas.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-green-50 rounded border-l-4 border-green-500">
                <div className="text-xl">✓</div>
                <div className="text-sm md:text-base">
                  <p className="font-bold text-green-700">IRROMPIBLE</p>
                  <p className="text-green-600 text-xs md:text-sm">Pruebas extremas. Resultado visible. Confianza real.</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA final */}
          <div className="text-center">
            <p className="text-gray-700 mb-4 font-semibold text-sm md:text-base">
              ¿Quieres hablar con el equipo técnico en directo?
            </p>
            <button className="w-full md:w-auto bg-green-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg text-sm md:text-lg font-bold hover:bg-green-600 transition transform hover:scale-105 active:scale-95">
              📞 CHAT EN VIVO AHORA
            </button>
          </div>
        </div>
      </section>

      {/* THE OFFER - Garantía Total - Mobile First */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12 md:py-16 px-4 md:px-8 lg:px-12">
        <div className="max-w-full mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-black mb-4 md:mb-6">
            La Garantía que Genera Confianza Real
          </h2>
          
          <div className="bg-white text-gray-900 p-4 md:p-8 rounded-xl mb-6 md:mb-8">
            <CheckCircle className="w-10 md:w-12 h-10 md:h-12 text-green-600 mx-auto mb-3 md:mb-4" />
            <p className="text-xl md:text-2xl font-black mb-3 md:mb-4">
              Si se rompe, te lo reponemos.
            </p>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4 md:mb-6">
              Confiamos tanto que <strong>eliminamos tu riesgo completamente.</strong> 
              Si tu plato IRROMPIBLE se raja en 10 años, <strong>nosotros lo reponemos sin coste.</strong>
            </p>
            <p className="text-xs md:text-sm text-gray-600">
              Esto es lo que pasa cuando el fabricante confía en su material.
            </p>
          </div>

          <p className="text-lg md:text-xl font-bold">
            "Ya no es un gasto. Es un seguro de paz mental."
          </p>
        </div>
      </section>

      {/* LEAD FORM SECTION - Mobile First */}
      <section id="lead-form" className="bg-gray-50 py-12 md:py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-center mb-2 md:mb-4 text-gray-900">
            Pide tu cotización
          </h2>
          <p className="text-center text-gray-700 mb-8 text-sm md:text-base">
            Completa el formulario y te llamamos en 2 horas.
          </p>

          {leadSubmitted && (
            <div className="bg-green-100 border-2 border-green-600 text-green-800 p-4 md:p-6 rounded-lg mb-8 text-center">
              <CheckCircle className="w-6 md:w-8 h-6 md:h-8 inline-block mr-2 mb-2" />
              <p className="font-bold text-sm md:text-base">¡Perfecto! Solicitud recibida.</p>
              <p className="text-xs md:text-sm">Te contactaremos en 2 horas.</p>
            </div>
          )}

          <form onSubmit={handleLeadSubmit} className="bg-white p-4 md:p-8 rounded-lg shadow-lg">
            {/* Nombre y Empresa en 1 col mobile, 2 en desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
              {/* Nombre */}
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-2">
                  Nombre *
                </label>
                <input
                  type="text"
                  required
                  value={leadForm.name}
                  onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 md:px-4 py-2 md:py-3 text-sm md:text-base focus:border-blue-900 focus:outline-none"
                  placeholder="Juan García"
                />
              </div>

              {/* Empresa */}
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-2">
                  Empresa / Autónomo *
                </label>
                <input
                  type="text"
                  required
                  value={leadForm.empresa}
                  onChange={(e) => setLeadForm({ ...leadForm, empresa: e.target.value })}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 md:px-4 py-2 md:py-3 text-sm md:text-base focus:border-blue-900 focus:outline-none"
                  placeholder="Reformas García"
                />
              </div>

              {/* Teléfono */}
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-2">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  required
                  value={leadForm.phone}
                  onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 md:px-4 py-2 md:py-3 text-sm md:text-base focus:border-blue-900 focus:outline-none"
                  placeholder="+34 612 345 678"
                />
              </div>

              {/* Localidad */}
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-2">
                  Localidad *
                </label>
                <input
                  type="text"
                  required
                  value={leadForm.city}
                  onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 md:px-4 py-2 md:py-3 text-sm md:text-base focus:border-blue-900 focus:outline-none"
                  placeholder="Madrid"
                />
              </div>
            </div>

            {/* Info box */}
            <div className="mb-6 md:mb-8 p-3 md:p-4 bg-green-50 border-l-4 border-green-500 rounded">
              <p className="text-xs md:text-sm text-gray-700 font-bold mb-2">
                Recibirás:
              </p>
              <ul className="text-xs md:text-sm text-gray-700 space-y-1">
                <li>✅ Cotización personalizada</li>
                <li>✅ Llamada comercial en 2 horas</li>
                <li>✅ Muestra GRATIS (opcional)</li>
              </ul>
            </div>

            {/* Submit button - Full width mobile */}
            <button
              type="submit"
              className="w-full bg-green-500 text-white py-3 md:py-4 rounded-lg text-base md:text-lg font-bold hover:bg-green-600 transition transform hover:scale-105 active:scale-95"
            >
              SOLICITAR COTIZACIÓN
            </button>

            <p className="text-xs text-gray-500 text-center mt-3 md:mt-4">
              Datos protegidos. Sin spam. Política de privacidad.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER - Mobile First */}
      <section className="bg-gray-900 text-white py-8 md:py-12 px-4 md:px-8 lg:px-12">
        <div className="max-w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
            {/* Contacto directo */}
            <div className="text-center">
              <Phone className="w-6 md:w-8 h-6 md:h-8 mx-auto mb-2 md:mb-3 text-green-500" />
              <p className="text-xs md:text-sm text-gray-400 mb-1">Llámanos</p>
              <p className="text-sm md:text-lg font-bold break-words">+34 900 IRROMPIBLE</p>
            </div>

            {/* Email */}
            <div className="text-center">
              <Mail className="w-6 md:w-8 h-6 md:h-8 mx-auto mb-2 md:mb-3 text-green-500" />
              <p className="text-xs md:text-sm text-gray-400 mb-1">Email</p>
              <p className="text-sm md:text-base font-bold break-words">info@platoinrrompible.es</p>
            </div>

            {/* Muestra gratis */}
            <div className="text-center">
              <Zap className="w-6 md:w-8 h-6 md:h-8 mx-auto mb-2 md:mb-3 text-green-500" />
              <p className="text-xs md:text-sm text-gray-400 mb-1">Muestra</p>
              <p className="text-sm md:text-base font-bold">GRATIS</p>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 md:pt-8">
            <p className="text-center text-gray-400 text-xs md:text-sm">
              © 2024 PLATO IRROMPIBLE. Todos los derechos reservados.
              <br className="md:hidden" />
              <span className="hidden md:inline"> | </span>
              <br className="md:hidden" />
              Construcción con confianza.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
