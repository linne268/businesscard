import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ArrowRight, ShieldCheck, Share2, Zap } from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col justify-center px-8 pt-20 pb-12">
        <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 self-start">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          <span className="text-xs font-medium text-brand-600">AI 驱动的数字身份</span>
        </div>
        
        <h1 className="text-5xl font-bold tracking-tight text-brand-900 mb-6 leading-[1.1]">
          提升您的 <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-900 to-brand-500">
            职业形象
          </span>
        </h1>
        
        <p className="text-lg text-brand-500 mb-10 leading-relaxed max-w-sm">
          秒级生成高端数字名片。专为创始人、高管和顾问量身定制。
        </p>

        <Button onClick={() => navigate('/identity')} className="w-full sm:w-auto text-lg py-4 shadow-xl shadow-brand-900/20">
          创建我的名片 <ArrowRight size={20} />
        </Button>
      </div>

      {/* Features Grid */}
      <div className="bg-brand-50 px-8 py-12 rounded-t-[2.5rem] shadow-inner">
        <div className="grid gap-8">
          <FeatureItem 
            icon={<ShieldCheck size={24} />} 
            title="商务专业" 
            desc="简洁无干扰的设计，专为建立信任而生。"
          />
          <FeatureItem 
            icon={<Zap size={24} />} 
            title="AI 智能优化" 
            desc="智能润色您的简介和个人定位。"
          />
          <FeatureItem 
            icon={<Share2 size={24} />} 
            title="即时分享" 
            desc="一个链接走天下，无需下载 App。"
          />
        </div>
      </div>
    </div>
  );
};

const FeatureItem = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="flex gap-4 items-start">
    <div className="p-3 bg-white rounded-xl shadow-sm text-brand-900 shrink-0">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-brand-900 text-lg mb-1">{title}</h3>
      <p className="text-brand-500 text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
);