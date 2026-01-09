
import React, { useState } from 'react';
import { PlantIntelligence, Persona } from '../types';
import { LanguageCode, translations } from '../i18n';

interface ResultDisplayProps {
  data: PlantIntelligence;
  lang: LanguageCode;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ data, lang }) => {
  const [activePersona, setActivePersona] = useState<Persona>('Farmer');
  const t = translations[lang] || translations.en;
  const labels = t.labels || translations.en.labels;

  const personas: { id: Persona; label: string; icon: string; color: string; sub: string }[] = [
    { id: 'Farmer', label: t.farmer, icon: '🌾', color: 'border-orange-500 text-orange-700 bg-orange-50', sub: labels.personaSubFarmer },
    { id: 'Doctor', label: t.doctor, icon: '🩺', color: 'border-blue-500 text-blue-700 bg-blue-50', sub: labels.personaSubDoctor },
    { id: 'Common', label: t.common, icon: '🏠', color: 'border-emerald-500 text-emerald-700 bg-emerald-50', sub: labels.personaSubCommon },
    { id: 'Security', label: t.security, icon: '🛡️', color: 'border-slate-800 text-slate-800 bg-slate-100', sub: labels.personaSubSecurity },
  ];

  const renderContent = () => {
    switch (activePersona) {
      case 'Farmer':
        return (
          <div className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DetailBox title={labels.benefits} content={data.farmerIntel.benefits} type="benefit" />
              <DetailBox title={labels.defects} content={data.farmerIntel.defects} type="defect" />
            </div>
            <DetailBox title={labels.cultivation} content={data.farmerIntel.cultivation} type="info" />
            <DetailBox title={labels.marketValue} content={data.farmerIntel.agriculturalValue} type="info" />
          </div>
        );
      case 'Doctor':
        return (
          <div className="grid gap-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DetailBox title={labels.benefits} content={data.doctorIntel.benefits} type="benefit" />
              <DetailBox title={labels.defects} content={data.doctorIntel.defects} type="defect" />
            </div>
            <DetailBox title={labels.useCases} content={data.doctorIntel.useCases} type="info" />
            <DetailBox title={labels.contraindications} content={data.doctorIntel.contraindications} type="info" />
          </div>
        );
      case 'Common':
        return (
          <div className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DetailBox title={labels.benefits} content={data.commonPeopleIntel.benefits} type="benefit" />
              <DetailBox title={labels.defects} content={data.commonPeopleIntel.defects} type="defect" />
            </div>
            <DetailBox title={labels.useCases} content={data.commonPeopleIntel.useCases} type="info" />
            <DetailBox title={labels.cultivation} content={data.commonPeopleIntel.howToGrow} type="info" />
          </div>
        );
      case 'Security':
        return (
          <div className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DetailBox title={labels.threatAssessment} content={data.securityIntel.threatAssessment} type="defect" />
              <DetailBox title={labels.strategicWeaknesses} content={data.securityIntel.defects} type="info" />
            </div>
            <DetailBox title={labels.operationalUses} content={data.securityIntel.operationalUse} type="benefit" />
            <DetailBox title={labels.identificationMarkers} content={data.securityIntel.identificationMarkers} type="info" />
          </div>
        );
    }
  };

  return (
    <div className="mt-8 w-full max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-200">
        <div className="p-8 border-b border-slate-100 bg-gradient-to-br from-emerald-50 via-white to-slate-50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-2 px-3 py-1 bg-emerald-100 rounded-full inline-block">
                {t.report}
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">{data.name}</h2>
              <p className="text-xl italic text-slate-500 font-medium mt-1">{data.scientificName}</p>
            </div>
            <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter leading-none mb-1">{t.confidence}</p>
                <p className="text-lg font-black text-slate-800">{(data.confidence * 100).toFixed(0)}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-3 bg-slate-50 border-b border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-2">
          {personas.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePersona(p.id)}
              className={`p-4 rounded-2xl transition-all text-left flex flex-col gap-1 ${
                activePersona === p.id 
                ? `${p.color} border-2 shadow-lg ring-4 ring-white` 
                : 'bg-white text-slate-400 border border-slate-200 hover:bg-slate-100 opacity-70 grayscale-[0.5]'
              }`}
            >
              <span className="text-2xl mb-1">{p.icon}</span>
              <span className="font-black text-sm uppercase tracking-tight">{p.label}</span>
              <span className="text-[10px] font-bold opacity-60">{p.sub}</span>
            </button>
          ))}
        </div>

        <div className="p-8 bg-white min-h-[400px]">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

const DetailBox: React.FC<{ title: string; content: string; type: 'benefit' | 'defect' | 'info' }> = ({ title, content, type }) => {
  const styles = {
    benefit: "bg-emerald-50 border-emerald-100 text-emerald-900",
    defect: "bg-rose-50 border-rose-100 text-rose-900",
    info: "bg-slate-50 border-slate-200 text-slate-900"
  };

  const icons = {
    benefit: "✅",
    defect: "⚠️",
    info: "ℹ️"
  };

  return (
    <div className={`p-6 rounded-2xl border ${styles[type]} shadow-sm transition-all hover:shadow-md`}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">{icons[type]}</span>
        <h4 className="text-xs font-black uppercase tracking-widest opacity-60">{title}</h4>
      </div>
      <p className="text-base font-semibold leading-relaxed whitespace-pre-line">{content}</p>
    </div>
  );
};

export default ResultDisplay;
