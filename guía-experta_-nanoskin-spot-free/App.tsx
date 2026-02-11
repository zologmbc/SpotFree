
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import StepCard from './components/StepCard';
import { generateInstructions, generateStepImage } from './services/geminiService';
import { Step, ProductInfo } from './types';

const App: React.FC = () => {
  const [product, setProduct] = useState<ProductInfo | null>(null);
  const [steps, setSteps] = useState<Step[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const initializeGuide = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { product: prodData, steps: stepData } = await generateInstructions();
      setProduct(prodData);
      setSteps(stepData);

      for (let i = 0; i < stepData.length; i++) {
        const url = await generateStepImage(stepData[i].imagePrompt);
        setSteps(prevSteps => {
          const newSteps = [...prevSteps];
          newSteps[i] = { ...newSteps[i], imageUrl: url };
          return newSteps;
        });
      }

    } catch (err: any) {
      console.error("Error al inicializar la guía:", err);
      setError("Error al cargar datos técnicos. Reintente en unos momentos.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    initializeGuide();
  }, [initializeGuide]);

  if (loading && !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="relative">
          <div className="h-20 w-20 rounded-full border-t-4 border-blue-600 animate-spin"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <i className="fas fa-microscope text-blue-600 text-xl"></i>
          </div>
        </div>
        <h2 className="mt-6 text-xl font-bold text-gray-800 uppercase tracking-widest">Generando Protocolo Técnico</h2>
        <p className="text-gray-500 italic">Consultando especificaciones de seguridad de NANOSKIN...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 bg-gray-50">
      <Header />

      <main>
        {/* Hero Section Technical Style */}
        <section className="bg-slate-900 text-white py-20 px-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          </div>
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block bg-red-600 text-white px-4 py-1 rounded text-xs font-black mb-4 tracking-widest uppercase">
                Protocolo de Uso Obligatorio
              </span>
              <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter">
                {product?.name}
              </h1>
              <p className="text-xl text-blue-400 font-bold mb-6">
                {product?.tagline}
              </p>
              <div className="bg-blue-900/40 border-l-4 border-blue-500 p-4 mb-8 backdrop-blur-md">
                <p className="text-blue-100 leading-relaxed italic">
                  "{product?.description}"
                </p>
              </div>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <button 
                  onClick={() => document.getElementById('instrucciones')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-blue-600 text-white px-10 py-4 rounded-sm font-black shadow-xl hover:bg-blue-700 transition-all uppercase text-sm tracking-widest"
                >
                  Ver Guía Técnica <i className="fas fa-chevron-down ml-2"></i>
                </button>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="bg-white p-2 rounded shadow-2xl rotate-2">
                <img 
                  src="https://picsum.photos/500/500?acid-car-detailing" 
                  alt="Spot Free Professional Use" 
                  className="w-full max-w-sm rounded-sm"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Technical Warnings - Critical for Complaints */}
        <section id="seguridad" className="py-12 bg-red-600 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <i className="fas fa-biohazard text-6xl"></i>
              </div>
              <div className="flex-grow">
                <h2 className="text-2xl font-black uppercase mb-4 tracking-tight">Advertencias de Seguridad y Mal Uso</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {product?.warnings.map((warning, i) => (
                    <div key={i} className="flex items-center space-x-3 bg-red-700/50 p-3 rounded border border-red-500">
                      <i className="fas fa-exclamation-circle text-red-300"></i>
                      <span className="text-sm font-bold uppercase tracking-tight">{warning}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Instructions */}
        <section id="instrucciones" className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <h2 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">Instrucciones Paso a Paso</h2>
                <p className="text-slate-500 mt-2 font-medium">Siga estrictamente el orden para evitar daños en la superficie.</p>
              </div>
              <div className="bg-slate-200 px-4 py-2 rounded text-slate-700 font-bold text-xs uppercase tracking-widest">
                Revisión Técnica 2024
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {steps.map((step, index) => (
                <StepCard key={step.id} step={step} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Summary for Customer Support */}
        <section className="py-20 bg-slate-100 border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <i className="fas fa-info-circle text-slate-400 text-4xl mb-6"></i>
            <h3 className="text-2xl font-bold text-slate-800 mb-4 uppercase">Nota para el Consumidor</h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              El uso de <strong>NANOSKIN SPOT FREE</strong> sin la dilución recomendada de 4:1 o su aplicación sobre superficies calientes puede provocar opacidad en la capa transparente (clear coat) o marcas permanentes. Este producto es una herramienta de grado profesional que requiere cumplimiento estricto del protocolo de enjuague inmediato.
            </p>
            <div className="flex justify-center gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-3">
                <i className="fas fa-tint text-blue-500 text-2xl"></i>
                <div className="text-left">
                  <div className="font-black text-slate-900">4:1</div>
                  <div className="text-xs text-slate-500 uppercase font-bold">Dilución Sugerida</div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-3">
                <i className="fas fa-stopwatch text-orange-500 text-2xl"></i>
                <div className="text-left">
                  <div className="font-black text-slate-900">60s</div>
                  <div className="text-xs text-slate-500 uppercase font-bold">Tiempo Máximo</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-500 py-12 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs uppercase tracking-widest font-bold">Documento Técnico Generado por IA para Nanoskin Detailing Support</p>
        </div>
      </footer>

      {error && (
        <div className="fixed bottom-8 right-8 bg-red-600 text-white p-4 rounded shadow-2xl z-50">
          {error}
        </div>
      )}
    </div>
  );
};

export default App;
