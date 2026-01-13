import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CardData } from '../types';
import { Button } from '../components/Button';
import { Share2, Edit2, Phone, Mail, MessageCircle, Check, Quote, ChevronDown, Link as LinkIcon, Download } from 'lucide-react';
import { aiService } from '../services/aiService';
import { ProUpgradeModal, ProModalType } from '../components/ProUpgradeModal';

export const CardDisplay: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [data, setData] = useState<CardData | null>(null);
  const [bgImage, setBgImage] = useState<string>('');
  const [copied, setCopied] = useState(false);
  
  // Pro Modal State
  const [showProModal, setShowProModal] = useState(false);
  const [modalType, setModalType] = useState<ProModalType>('download');

  useEffect(() => {
    // 1. Check URL for shared data
    const shared = searchParams.get('d');
    if (shared) {
      try {
        const parsed = JSON.parse(decodeURIComponent(atob(shared)));
        setData(parsed);
      } catch (e) {
        console.error("Failed to parse shared card");
      }
    } else {
      // 2. Fallback to local draft
      const local = localStorage.getItem('draft_card');
      if (local) setData(JSON.parse(local));
    }
  }, [searchParams]);

  useEffect(() => {
    if (data && !bgImage) {
      // Trigger "AI" image generation based on identity and skills
      const keywords = [data.company, data.identity || 'business', ...(data.skills || [])];
      aiService.generateBrandImage(keywords).then(setBgImage);
    }
  }, [data, bgImage]);

  const handleShare = () => {
    if (!data) return;
    // Create shareable URL
    const payload = btoa(encodeURIComponent(JSON.stringify(data)));
    const url = `${window.location.origin}/#/card?d=${payload}`;
    
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    setModalType('download');
    setShowProModal(true);
  };

  if (!data) return <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-400 font-medium">Loading Professional Profile...</div>;

  const getContactIcon = (type: string) => {
    switch(type) {
      case 'phone': return <Phone size={20} />;
      case 'email': return <Mail size={20} />;
      case 'wechat': return <MessageCircle size={20} />;
      default: return null;
    }
  };

  const getContactAction = (type: string, val: string) => {
    switch(type) {
      case 'phone': return `tel:${val}`;
      case 'email': return `mailto:${val}`;
      default: return '#';
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col animate-fade-in pb-24">
        
        {/* --- HERO SECTION --- */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[1/1] flex flex-col justify-end overflow-hidden group">
           {/* Background Image Layer */}
           <div className="absolute inset-0 bg-slate-800">
             {bgImage && (
               <img 
                 src={bgImage} 
                 alt="Brand Background" 
                 className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
               />
             )}
           </div>
           
           {/* Gradient Overlay for Text Readability */}
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90"></div>

           {/* Hero Content */}
           <div className="relative z-10 p-8 pb-10">
              <div className="flex items-end gap-5 mb-6">
                <div className="w-20 h-20 rounded-full border-2 border-white/20 p-1 shadow-2xl backdrop-blur-sm">
                   <img 
                    src={data.avatarUrl || `https://ui-avatars.com/api/?name=${data.fullName}&background=0f172a&color=fff`} 
                    className="w-full h-full object-cover rounded-full" 
                    alt={data.fullName}
                   />
                </div>
                <div className="flex-1 pb-1">
                   <div className="h-px bg-white/20 w-full mb-2"></div>
                   <p className="text-white/60 text-xs uppercase tracking-[0.2em] font-medium">{data.identity || 'Professional'}</p>
                </div>
              </div>
              
              <h1 className="text-4xl font-bold text-white mb-2 leading-none tracking-tight">{data.fullName}</h1>
              
              <div className="flex flex-col gap-1">
                <p className="text-xl text-white/90 font-medium">{data.title}</p>
                <p className="text-sm text-white/50 uppercase tracking-widest font-semibold">{data.company}</p>
              </div>
           </div>
        </div>

        {/* --- DISTINCT BIO SECTION --- */}
        <div className="bg-white px-8 py-12 relative">
           <Quote className="absolute top-6 left-6 text-slate-100 w-16 h-16 -z-0 rotate-180" />
           <div className="relative z-10">
             <p className="text-2xl md:text-3xl font-serif text-slate-800 leading-snug italic">
                "{data.bio}"
             </p>
           </div>
           <div className="flex justify-center mt-8 opacity-20">
             <ChevronDown size={24} className="animate-bounce" />
           </div>
        </div>

        {/* --- DETAILS SECTION --- */}
        <div className="bg-slate-50 flex-1 px-6 py-10 space-y-10 rounded-t-[2rem] -mt-6 relative z-20 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
          
          {/* Skills */}
          {data.skills?.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase text-slate-400 tracking-widest pl-1">Core Competencies</h3>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span key={i} className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg shadow-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {data.experiences?.length > 0 && (
             <div className="space-y-6">
                <h3 className="text-xs font-bold uppercase text-slate-400 tracking-widest pl-1">Professional Highlights</h3>
                <div className="space-y-4">
                  {data.experiences.map((exp, i) => (
                    <div key={i} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex gap-4">
                      <div className="w-1 bg-brand-900 rounded-full h-full min-h-[40px] opacity-20"></div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg leading-tight mb-1">{exp.title}</h4>
                        <p className="text-sm text-brand-600 font-medium mb-2">{exp.subtitle}</p>
                        {exp.desc && <p className="text-sm text-slate-500 leading-relaxed">{exp.desc}</p>}
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          )}

          {/* Contact Actions */}
          <div className="pt-4 space-y-3">
             {data.contact.map((c, i) => (
               c.value && (
                 <a 
                   key={i} 
                   href={getContactAction(c.type, c.value)}
                   className="flex items-center justify-between p-4 rounded-xl bg-slate-900 text-white shadow-lg shadow-slate-900/20 active:scale-[0.98] transition-all"
                 >
                   <div className="flex items-center gap-3">
                     <div className="opacity-70">{getContactIcon(c.type)}</div>
                     <span className="font-medium tracking-wide">{c.value}</span>
                   </div>
                   <div className="text-xs bg-white/10 px-2 py-1 rounded uppercase font-semibold tracking-wider text-white/80">
                     {c.type}
                   </div>
                 </a>
               )
             ))}
          </div>

          {/* --- NEW SHARE PROMPT SECTION --- */}
          <div className="pt-12 pb-24 flex flex-col items-center justify-center text-center">
             <div className="w-16 h-px bg-slate-200 mb-6"></div>
             <p className="text-slate-400 text-sm font-medium mb-3 tracking-wide">这是一张可分享的商务介绍页</p>
             <button 
               onClick={handleShare}
               className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-full text-slate-600 text-sm font-medium hover:text-slate-900 hover:border-slate-300 transition-all shadow-sm active:scale-95"
             >
               {copied ? <Check size={16} className="text-green-500" /> : <LinkIcon size={16} />}
               <span>{copied ? '链接已复制' : '复制页面链接'}</span>
             </button>
          </div>

        </div>

        {/* --- FIXED ACTION BAR --- */}
        <div className="fixed bottom-0 max-w-md w-full p-4 bg-white/80 backdrop-blur-md border-t border-slate-200 flex gap-3 z-50">
           {/* Download Button (Triggers Pro Modal) */}
           <Button variant="secondary" onClick={handleDownload} className="w-14 px-0 shrink-0 bg-white" title="下载高清名片">
             <Download size={20} />
           </Button>

           {!searchParams.get('d') && (
             <Button variant="outline" onClick={() => navigate(`/form?identity=${data.identity}`)} className="flex-1 bg-white">
                <Edit2 size={18} /> 编辑
             </Button>
           )}
           <Button onClick={handleShare} className="flex-1 shadow-xl shadow-brand-900/20">
              {copied ? <Check size={18} /> : <Share2 size={18} />}
              {copied ? '已复制' : '分享'}
           </Button>
        </div>

        <ProUpgradeModal 
          isOpen={showProModal} 
          onClose={() => setShowProModal(false)} 
          type={modalType} 
        />

      </div>
    </div>
  );
};