import React, { useEffect } from 'react';
import { Check, Star, BookOpen, Heart, Shield, Lock, Gift, Sparkles, Zap } from 'lucide-react';

const ProductPitch: React.FC = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-gradient)] overflow-x-hidden pb-20">
      
      {/* --- HERO SECTION --- */}
      <div className="relative pt-12 pb-20 px-4 text-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(249,115,22,0.1),transparent_70%)] blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto animate-entry-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-orange-700 font-bold text-sm uppercase tracking-wider mb-6">
            <Sparkles className="w-4 h-4" /> Solución Revelada
          </div>
          
          <h1 className="font-display text-4xl md:text-6xl font-black text-gray-900 leading-tight mb-6">
            El Mapa Espiritual de la <br />
            <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">Biblia</span>
          </h1>
          
          <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm border-l-4 border-orange-500 p-6 md:p-8 rounded-r-xl shadow-lg text-left">
            <p className="font-body text-lg md:text-xl text-gray-700 leading-relaxed">
              <strong>Código Divino™</strong> es un sistema visual y práctico creado para cristianos que leen la Biblia, oran, pero sienten <span className="text-red-500 font-bold">confusión, estancamiento o frustración</span>.
            </p>
            <div className="mt-6 space-y-2">
              <p className="font-bold text-gray-900">❌ No es falta de fe.</p>
              <p className="font-bold text-gray-900">✅ Es falta de estructura, contexto y dirección.</p>
            </div>
          </div>
          
          <p className="mt-8 font-display text-2xl font-bold text-orange-600">
            Aquí no lees la Palabra al azar. <br/>
            Lees con un mapa espiritual claro.
          </p>
        </div>
      </div>

      {/* --- TRANSFORMATION SECTION --- */}
      <div className="py-16 bg-white border-y border-orange-100">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-black text-center text-gray-900 mb-12">
            ¿Qué cambia cuando usas <span className="text-orange-500">Código Divino™</span>?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Comprendes cada libro dentro del plan completo de Dios",
              "Dejas de leer versículos sueltos sin sentido",
              "Visualizas la historia bíblica de principio a fin",
              "Aplicas la Palabra con claridad en tu vida diaria",
              "Enseñas con seguridad, sin confusión"
            ].map((benefit, i) => (
              <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-orange-50 hover:bg-orange-100 transition-colors duration-300">
                <div className="shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/30">
                  <Check className="w-5 h-5 stroke-[3]" />
                </div>
                <p className="font-body text-lg font-semibold text-gray-800">{benefit}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center gap-4 md:gap-12 font-display text-xl md:text-2xl font-black text-gray-400 uppercase tracking-widest text-center flex-wrap">
            <span className="text-orange-500">Lees.</span>
            <span className="text-orange-500">Entiendes.</span>
            <span className="text-orange-500">Recuerdas.</span>
            <span className="text-orange-500">Aplicas.</span>
          </div>
        </div>
      </div>

      {/* --- WHAT YOU GET + BONUSES --- */}
      <div className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-black text-gray-900 mb-6">
              ¿Qué recibes exactamente al acceder hoy?
            </h2>
            <p className="font-body text-xl text-gray-600 max-w-2xl mx-auto">
              Recibes una <strong className="text-orange-600">biblioteca espiritual organizada</strong>, diseñada para que entiendas la Biblia sin lenguaje complicado y sin depender de interpretaciones confusas.
            </p>
          </div>

          {/* Core Product Card */}
          <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white shadow-2xl mb-12 overflow-hidden transform hover:scale-[1.01] transition-transform duration-500">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full blur-[100px] opacity-20" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-1/2">
                <img 
                  src="https://i.postimg.cc/2yDdYjbd/CODIGO-DIVINO.png" 
                  alt="Código Divino Cover" 
                  className="w-full rounded-xl shadow-2xl shadow-orange-500/20 rotate-[-2deg] border-2 border-white/10"
                />
              </div>
              <div className="w-full md:w-1/2">
                <div className="inline-block px-4 py-1 bg-orange-500 rounded-full text-xs font-bold uppercase tracking-wider mb-4">Sistema Central</div>
                <h3 className="font-display text-3xl font-bold mb-4">Código Divino™</h3>
                <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                  El sistema completo de lectura, interpretación y aplicación que ha transformado a más de 4,000 estudiantes.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3"><Star className="w-5 h-5 text-yellow-400 fill-yellow-400" /> Acceso Digital Inmediato</li>
                  <li className="flex items-center gap-3"><Star className="w-5 h-5 text-yellow-400 fill-yellow-400" /> Compatible con Móvil/PC</li>
                  <li className="flex items-center gap-3"><Star className="w-5 h-5 text-yellow-400 fill-yellow-400" /> Actualizaciones de por vida</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bonuses Section */}
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px bg-orange-200 flex-1" />
              <h3 className="font-display text-2xl font-black text-orange-600 uppercase tracking-widest text-center">
                🎁 Bonos Integrados – Solo Hoy
              </h3>
              <div className="h-px bg-orange-200 flex-1" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Los 10 Mandamientos",
                  desc: "No solo aprenderás cuáles son, sino por qué existen y cómo aplicarlos hoy, con una base espiritual sólida.",
                  icon: <Shield className="w-6 h-6" />
                },
                {
                  title: "Los Milagros de Jesús",
                  desc: "Comprende cada milagro dentro de su contexto bíblico y descubre las enseñanzas espirituales profundas.",
                  icon: <Sparkles className="w-6 h-6" />
                },
                {
                  title: "Historias Bíblicas Familia",
                  desc: "Una colección visual poderosa para enseñar la Biblia a niños, jóvenes y adultos. Ideal para células.",
                  icon: <Heart className="w-6 h-6" />
                },
                {
                  title: "Devocionales de Poder (30 días)",
                  desc: "Reflexiones, versículos clave y oraciones guiadas que conectan directamente con lo que estudias.",
                  icon: <Zap className="w-6 h-6" />
                },
                {
                  title: "Interpretación Bíblica",
                  desc: "Aprende a leer la Biblia correctamente, evitando errores comunes y comprendiendo el mensaje real.",
                  icon: <BookOpen className="w-6 h-6" />
                }
              ].map((bonus, i) => (
                <div key={i} className={`bg-white p-6 rounded-2xl border-2 border-orange-100 shadow-lg hover:shadow-xl transition-shadow ${i === 4 ? 'md:col-span-2' : ''}`}>
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-4">
                    {bonus.icon}
                  </div>
                  <h4 className="font-display text-xl font-bold text-gray-900 mb-2">{bonus.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{bonus.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto bg-blue-50 p-8 rounded-2xl mb-16">
            <h4 className="font-display text-xl font-bold text-gray-900 mb-2">¿Por qué todo esto existe?</h4>
            <p className="font-body text-lg text-gray-700 italic">
              "Porque la Biblia no fue escrita para ser confusa. Fue escrita para ser entendida, recordada y vivida. <strong className="text-orange-600">Código Divino™ te entrega el mapa. Los bonos profundizan el camino.</strong>"
            </p>
          </div>

        </div>
      </div>

      {/* --- PRICING & CTA --- */}
      <div id="pricing-section" className="relative px-4 pb-20">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-[40px] shadow-[0_30px_100px_rgba(249,115,22,0.15)] border-4 border-orange-100 overflow-hidden relative">
            
            {/* Discount Banner */}
            <div className="bg-red-500 text-white text-center py-2 font-bold uppercase text-sm tracking-widest animate-pulse">
              Oferta Especial de Lanzamiento
            </div>

            <div className="p-8 md:p-12 text-center">
              <h3 className="font-display text-3xl font-black text-gray-900 mb-2">Acceso Completo</h3>
              <p className="text-gray-500 mb-8">Código Divino™ + Todos los Bonos Incluidos</p>

              <div className="flex items-center justify-center gap-4 mb-2">
                <span className="text-2xl text-gray-400 line-through font-bold">$47.00</span>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg font-bold text-sm">-85% OFF</span>
              </div>

              <div className="flex items-start justify-center gap-1 mb-4">
                <span className="text-4xl font-bold text-gray-900 mt-2">US$</span>
                <span className="text-[6rem] leading-none font-black text-orange-600 tracking-tighter">6.90</span>
              </div>
              
              <p className="text-gray-500 font-medium mb-10">Pago único • Menos que un café ☕</p>

              <a 
                href="https://pay.hotmart.com/G104051907X?checkoutMode=10"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full group relative flex items-center justify-center gap-4 py-6 bg-gradient-to-b from-green-500 to-green-600 rounded-2xl shadow-xl shadow-green-500/30 hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)] animate-[shimmer-move_2s_infinite]" />
                <span className="relative z-10 font-display text-2xl md:text-3xl font-black text-white uppercase tracking-wide drop-shadow-md">
                  Obtener Acceso Ahora
                </span>
                <Gift className="relative z-10 w-8 h-8 text-white animate-bounce" />
              </a>

              <div className="grid grid-cols-2 gap-4 mt-8 text-sm font-semibold text-gray-500 max-w-md mx-auto">
                <div className="flex items-center gap-2"><Lock className="w-4 h-4 text-green-500" /> Pago 100% Seguro</div>
                <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-green-500" /> Acceso Inmediato</div>
                <div className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Acceso de por vida</div>
                <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-green-500" /> Garantía de 7 días</div>
              </div>
            </div>
            
            {/* Removed Payment Methods Image */}
          </div>

          <div className="mt-16 text-center animate-entry-fade-up delay-200">
            <h4 className="font-display text-2xl font-black text-gray-900 mb-4">La Biblia nunca fue el problema. <br/> El método sí.</h4>
            <p className="font-body text-xl text-gray-600 max-w-2xl mx-auto">
              Hoy puedes corregir eso y comenzar a leer la Palabra con claridad, propósito y dirección.
            </p>
            <p className="mt-8 text-sm text-gray-400">
              © 2024 Código Divino. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProductPitch;