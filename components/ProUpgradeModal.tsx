import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './Button';
import { Check, X, Star, Lock } from 'lucide-react';

export type ProModalType = 'download' | 'multi-card' | 'ai-optimize';

interface ProUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: ProModalType;
}

const MODAL_CONFIG: Record<ProModalType, {
  title: string;
  desc: string;
  benefits: string[];
  btnText: string;
}> = {
  'download': {
    title: '让你的商务介绍，看起来更专业',
    desc: '高清、无水印的名片长图\n适合发送给客户、合作方或放在社交平台',
    benefits: ['高清下载（无水印）', '私密可控的分享链接', '专属商务展示风格'],
    btnText: '解锁 Pro，立即下载'
  },
  'multi-card': {
    title: '为不同场景，准备不同介绍',
    desc: '面对客户、合作方或招聘方\n一张介绍，往往不够用',
    benefits: ['创建多张商务名片', '每张都有独立链接', '场景化 AI 文案优化'],
    btnText: '解锁 Pro，创建更多名片'
  },
  'ai-optimize': {
    title: '让 AI 帮你说出“更合适”的那种表达',
    desc: '同样的经历\n不同身份，需要不同语气',
    benefits: ['整段个人介绍优化', '商务 / 创始人 / 高管语气', '可多次调整'],
    btnText: '解锁 Pro，深度优化'
  }
};

export const ProUpgradeModal: React.FC<ProUpgradeModalProps> = ({ isOpen, onClose, type }) => {
  const navigate = useNavigate();
  
  if (!isOpen) return null;

  const config = MODAL_CONFIG[type];

  const handleMainAction = () => {
    console.log('pro_click', type);
    onClose();
    navigate('/pricing');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all scale-100">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-900 via-brand-600 to-brand-900"></div>
        
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 p-1"
        >
          <X size={20} />
        </button>

        <div className="p-8 pt-10 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-50 text-brand-900 mb-5 shadow-sm">
             <Star size={24} fill="currentColor" className="text-brand-900" />
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight">
            {config.title}
          </h3>
          
          <p className="text-slate-500 text-sm whitespace-pre-line leading-relaxed mb-8">
            {config.desc}
          </p>

          <div className="bg-slate-50 rounded-xl p-5 mb-8 text-left space-y-3 border border-slate-100">
            {config.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center gap-3 text-slate-700 text-sm font-medium">
                <div className="w-5 h-5 rounded-full bg-brand-900/10 flex items-center justify-center shrink-0 text-brand-900">
                   <Check size={12} strokeWidth={3} />
                </div>
                {benefit}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <Button onClick={handleMainAction} className="w-full font-semibold shadow-xl shadow-brand-900/10 py-3.5">
               <Lock size={16} className="mr-1" /> {config.btnText}
            </Button>
            <button 
              onClick={onClose} 
              className="text-xs text-slate-400 font-medium hover:text-slate-600 transition-colors"
            >
              稍后再说
            </button>
          </div>
        </div>

        <div className="bg-slate-50 py-3 px-4 text-center border-t border-slate-100">
          <p className="text-[10px] text-slate-400 font-medium tracking-wide">
            多数商务用户选择 Pro 来完成正式对外展示
          </p>
        </div>
      </div>
    </div>
  );
};
