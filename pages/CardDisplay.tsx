import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CardData, IdentityType } from '../types';
import { Button } from '../components/Button';
import { Share2, Edit2, Phone, Mail, MessageCircle, Copy, Check } from 'lucide-react';
import { aiService } from '../services/aiService';

export const CardDisplay: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [data, setData] = useState<CardData | null>(null);
  const [bgImage, setBgImage] = useState<string>('');
  const [copied, setCopied] = useState(false);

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
    // NOTE: In production, use LZString for compression. Here we use Base64 for simplicity.
    const payload = btoa(encodeURIComponent(JSON.stringify(data)));
    const url = `${window.location.origin}/#/card?d=${payload}`;
    
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (!data) return <div className="min-h-screen flex items-center justify-center">加载中...</div>;

  const getContactIcon = (type: string) => {
    switch(type) {
      case 'phone': return <Phone size={18} />;
      case 'email': return <Mail size={18} />;
      case 'wechat': return <MessageCircle size={18} />;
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
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col animate-fade-in">
        
        {/* Decorative Background */}
        <div className="h-64 w-full bg-slate-800 relative overflow-hidden">
           {bgImage && <img src={bgImage} alt="Brand BG" className="w-full h-full object-cover opacity-60" />}
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/90"></div>
        </div>

        {/* Card Content Container */}
        <div className="px-8 -mt-20 relative z-10 pb-24 flex-1">
          
          {/* Avatar & Header */}
          <div className="mb-6">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-slate-100 mb-4">
               <img src={data.avatarUrl || `https://ui-avatars.com/api/?name=${data.fullName}&background=0f172a&color=fff`} className="w-full h-full object-cover" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{data.fullName}</h1>
            <p className="text-lg text-slate-600 font-medium">{data.title}</p>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-widest mt-1">{data.company}</p>
          </div>

          {/* Positioning */}
          <div className="mb-8">
            <div className="w-12 h-1 bg-slate-900 mb-4"></div>
            <p className="text-xl leading-relaxed text-slate-800 italic font-serif">
              "{data.bio}"
            </p>
          </div>

          {/* Skills */}
          {data.skills?.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xs font-bold uppercase text-slate-400 tracking-widest mb-3">核心能力</h3>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-md">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {data.experiences?.length > 0 && (
             <div className="mb-8 space-y-4">
                <h3 className="text-xs font-bold uppercase text-slate-400 tracking-widest">经历亮点</h3>
                {data.experiences.map((exp, i) => (
                  <div key={i} className="border-l-2 border-slate-200 pl-4 py-1">
                    <h4 className="font-bold text-slate-900">{exp.title}</h4>
                    <p className="text-sm text-slate-500">{exp.subtitle}</p>
                  </div>
                ))}
             </div>
          )}

          {/* Contact Actions */}
          <div className="grid gap-3">
             {data.contact.map((c, i) => (
               c.value && (
                 <a 
                   key={i} 
                   href={getContactAction(c.type, c.value)}
                   className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50 text-slate-900 hover:bg-slate-100 transition-colors"
                 >
                   <div className="text-slate-500">{getContactIcon(c.type)}</div>
                   <span className="font-medium">{c.value}</span>
                 </a>
               )
             ))}
          </div>
        </div>

        {/* Action Bar (Sticky) */}
        <div className="fixed bottom-0 max-w-md w-full p-4 bg-white/90 backdrop-blur border-t border-slate-200 flex gap-3 z-50">
           {!searchParams.get('d') && (
             <Button variant="secondary" onClick={() => navigate(`/form?identity=${data.identity}`)} className="flex-1">
                <Edit2 size={18} /> 编辑
             </Button>
           )}
           <Button onClick={handleShare} className="flex-1">
              {copied ? <Check size={18} /> : <Share2 size={18} />}
              {copied ? '链接已复制' : '分享名片'}
           </Button>
        </div>

      </div>
    </div>
  );
};