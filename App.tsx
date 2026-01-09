
import React, { useState, useEffect } from 'react';
import Scanner from './components/Scanner';
import ResultDisplay from './components/ResultDisplay';
import { analyzePlant } from './services/geminiService';
import { PlantIntelligence } from './types';
import { LanguageCode, languages, translations } from './i18n';

const App: React.FC = () => {
  const [result, setResult] = useState<PlantIntelligence | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lang, setLang] = useState<LanguageCode>('en');

  const t = translations[lang] || translations.en;

  const handleCapture = async (base64: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await analyzePlant(base64, lang);
      setResult(data);
    } catch (err: any) {
      setError(err.message || t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfdfd] pb-20 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      <header className="bg-white/80 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-200/60 py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-600 p-2.5 rounded-2xl shadow-xl shadow-emerald-200 hidden sm:block">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
               <h1 className="text-2xl font-black tracking-tight leading-none text-slate-900">{t.title}</h1>
               <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{t.subtitle}</span>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="group relative flex items-center gap-2 bg-slate-100 px-4 py-2.5 rounded-2xl border border-slate-200 transition-all hover:bg-slate-200 hover:border-slate-300">
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
              <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value as LanguageCode)}
                className="bg-transparent border-none text-sm font-black text-slate-800 focus:ring-0 cursor-pointer outline-none appearance-none pr-6"
              >
                {Object.entries(languages).map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
              </select>
              <svg className="w-3 h-3 text-slate-400 absolute right-4 pointer-events-none" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-7xl font-black text-slate-900 mb-6 tracking-tighter">
            {t.heroTitle.split('.')[0]}<span className="text-emerald-600">.</span>
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-semibold leading-relaxed">
            {t.heroSubtitle}
          </p>
          <div className="mt-8 inline-flex items-center gap-3 px-5 py-2 bg-emerald-50 border border-emerald-100 rounded-full shadow-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <p className="text-[11px] font-black text-emerald-800 uppercase tracking-widest">
              {t.scannerReady}: {languages[lang]}
            </p>
          </div>
        </div>

        <Scanner onCapture={handleCapture} isLoading={loading} lang={lang} />

        {error && (
          <div className="mt-10 max-w-2xl mx-auto p-5 bg-rose-50 border-2 border-rose-100 text-rose-700 rounded-[2rem] flex items-center gap-4 animate-in slide-in-from-top-4 duration-500">
            <div className="bg-rose-100 p-2 rounded-xl">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <span className="font-black text-lg">{error}</span>
          </div>
        )}

        {result && <ResultDisplay data={result} lang={lang} />}

        {!result && !loading && !error && (
           <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              <FeatureCard icon="🚜" title={t.farmer} desc={t.farmerDesc} color="emerald" />
              <FeatureCard icon="🩺" title={t.doctor} desc={t.doctorDesc} color="blue" />
              <FeatureCard icon="🏠" title={t.common} desc={t.commonDesc} color="orange" />
              <FeatureCard icon="🛡️" title={t.security} desc={t.securityDesc} color="slate" />
           </div>
        )}
      </main>

      <footer className="mt-32 py-16 border-t border-slate-200 text-center">
        <div className="max-w-md mx-auto px-6">
           <div className="w-12 h-1 bg-emerald-600 mx-auto mb-8 rounded-full"></div>
           <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">
             {t.footerTitle}
           </p>
           <p className="text-slate-300 mt-4 text-xs font-medium">
             {t.footerSub}
           </p>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: string; title: string; desc: string; color: string }> = ({ icon, title, desc, color }) => {
  const colors: Record<string, string> = {
    emerald: "hover:border-emerald-200 hover:bg-emerald-50/50",
    blue: "hover:border-blue-200 hover:bg-blue-50/50",
    orange: "hover:border-orange-200 hover:bg-orange-50/50",
    slate: "hover:border-slate-300 hover:bg-slate-100/50",
  };
  
  return (
    <div className={`bg-white p-10 rounded-[2.5rem] border border-slate-200/60 shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group ${colors[color]}`}>
      <div className="text-5xl mb-6 transition-transform group-hover:scale-110 duration-500">{icon}</div>
      <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight">{title}</h3>
      <p className="text-slate-500 font-semibold leading-relaxed text-sm">{desc}</p>
    </div>
  );
};

export default App;
