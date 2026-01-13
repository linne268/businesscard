import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ChevronLeft, Check, Star, Briefcase, Users, Shield } from 'lucide-react';

export const Pricing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Nav */}
      <div className="px-6 py-4 sticky top-0 bg-slate-50/80 backdrop-blur z-20 flex items-center">
        <button onClick={() => navigate(-1)} className="text-slate-500 hover:text-slate-900">
          <ChevronLeft size={24} />
        </button>
      </div>

      <div className="flex-1 px-6 pb-24 max-w-lg mx-auto w-full">
        
        {/* Hero */}
        <div className="text-center mb-10 mt-2">
          <h1 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">
            让你的商务介绍，<br/>更专业一点
          </h1>
          <p className="text-slate-500 text-lg">从第一次介绍开始，就留下好印象</p>
        </div>

        {/* Pricing Cards */}
        <div className="space-y-6 mb-12">
          
          {/* Pro Card */}
          <div className="bg-slate-900 rounded-2xl p-1 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-yellow-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-bl-lg">
              推荐
            </div>
            <div className="bg-slate-800 rounded-xl p-6 h-full flex flex-col relative z-10">
              <div className="mb-4">
                 <h3 className="text-white font-bold text-xl flex items-center gap-2">
                   <Star className="text-yellow-500 fill-yellow-500" size={18} /> Pro 专业版
                 </h3>
              </div>
              
              <div className="space-y-4 mb-8 flex-1">
                <BenefitItem text="高清名片下载（无水印）" dark />
                <BenefitItem text="多张名片管理" dark />
                <BenefitItem text="AI 深度优化（无限次）" dark />
                <BenefitItem text="私密分享链接" dark />
                <BenefitItem text="专属商务展示风格" dark />
              </div>

              <div className="mb-6">
                 <div className="flex items-baseline gap-1 text-white">
                   <span className="text-3xl font-bold">¥299</span>
                   <span className="text-slate-400 text-sm">/ 年</span>
                 </div>
                 <p className="text-slate-400 text-xs mt-1">或 ¥39 / 月 · 随时取消</p>
              </div>

              <Button variant="secondary" className="w-full font-bold">解锁 Pro</Button>
              <p className="text-slate-500 text-xs text-center mt-3">不影响已生成内容</p>
            </div>
          </div>

          {/* Free Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 opacity-80">
            <h3 className="text-slate-900 font-bold text-lg mb-4">Free 基础版</h3>
            <div className="space-y-3 mb-6">
              <BenefitItem text="在线查看名片" />
              <BenefitItem text="基础模板" />
              <BenefitItem text="1 张名片限制" />
              <BenefitItem text="带产品水印标识" muted />
            </div>
            <Button variant="outline" className="w-full" disabled>当前方案</Button>
          </div>

        </div>

        {/* Use Cases */}
        <div className="mb-12">
          <h3 className="font-bold text-slate-900 text-lg mb-6 text-center">他们这样使用 Pro</h3>
          <div className="space-y-4">
             <UseCaseItem 
               icon={<Briefcase size={20} />} 
               title="销售 / BD" 
               desc="把名片发给客户，比 PDF 更轻便、更易读。" 
             />
             <UseCaseItem 
               icon={<Users size={20} />} 
               title="创业者 / 管理者" 
               desc="对外合作展示更克制、更专业的高端形象。" 
             />
             <UseCaseItem 
               icon={<Shield size={20} />} 
               title="自由职业 / 顾问" 
               desc="一个链接清晰展示个人价值与服务案例。" 
             />
          </div>
        </div>

        {/* FAQ */}
        <div className="space-y-6 mb-12">
           <h3 className="font-bold text-slate-900 text-lg mb-4 text-center">常见问题</h3>
           <div className="space-y-4">
             <FaqItem q="我只用一次，值得吗？" a="多数用户只用一次，但往往需要那一次“看起来很专业”来赢得机会。" />
             <FaqItem q="取消后还能用吗？" a="已生成的名片永久有效，仍可正常访问和分享。" />
             <FaqItem q="适合企业吗？" a="目前主要适合个人商务展示，团队版功能即将推出。" />
             <FaqItem q="信息安全吗？" a="我们严格保护隐私，只有获得您链接授权的人才能访问。" />
           </div>
        </div>

        {/* Footer CTA */}
        <div className="text-center space-y-4">
           <p className="font-medium text-slate-900">准备好，让你的介绍更专业了吗？</p>
           <Button className="w-full shadow-xl shadow-brand-900/20 py-4 text-lg">立即解锁 Pro</Button>
        </div>

      </div>
    </div>
  );
};

const BenefitItem = ({ text, dark, muted }: { text: string, dark?: boolean, muted?: boolean }) => (
  <div className={`flex items-center gap-3 text-sm font-medium ${muted ? 'text-slate-400' : (dark ? 'text-slate-200' : 'text-slate-700')}`}>
    <Check size={16} className={dark ? 'text-yellow-500' : 'text-slate-900'} />
    <span>{text}</span>
  </div>
);

const UseCaseItem = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm border border-slate-100">
    <div className="p-2 bg-slate-50 text-slate-900 rounded-lg">{icon}</div>
    <div>
      <h4 className="font-bold text-slate-900 text-sm mb-1">{title}</h4>
      <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const FaqItem = ({ q, a }: { q: string, a: string }) => (
  <div className="bg-white p-4 rounded-xl border border-slate-100">
    <h4 className="font-bold text-slate-900 text-sm mb-2">Q：{q}</h4>
    <p className="text-xs text-slate-500 leading-relaxed">{a}</p>
  </div>
);
