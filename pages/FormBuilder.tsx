import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { IDENTITY_CONFIGS, INITIAL_CARD_DATA } from '../constants';
import { CardData, IdentityType, SocialLink, Experience } from '../types';
import { aiService } from '../services/aiService';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ChevronLeft, Sparkles, Plus, Trash2, Camera } from 'lucide-react';
import { ProUpgradeModal, ProModalType } from '../components/ProUpgradeModal';

export const FormBuilder: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const identityType = searchParams.get('identity') as IdentityType;
  
  // Basic sanity check
  if (!identityType || !IDENTITY_CONFIGS[identityType]) {
    React.useEffect(() => navigate('/identity'), [navigate]);
    return null;
  }

  const config = IDENTITY_CONFIGS[identityType];
  const [step, setStep] = useState(1);
  const [isAiLoading, setIsAiLoading] = useState(false);
  
  // Pro Modal State
  const [showProModal, setShowProModal] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState<CardData>({
    ...INITIAL_CARD_DATA,
    identity: identityType
  });

  // Load from localStorage on mount (persistence)
  useEffect(() => {
    const saved = localStorage.getItem('draft_card');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.identity === identityType) {
        setFormData(parsed);
      }
    }
  }, [identityType]);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('draft_card', JSON.stringify(formData));
  }, [formData]);

  const handleChange = (field: keyof CardData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAiOptimize = async () => {
    // Intercept with Pro Modal
    setShowProModal(true);
    
    // Original Logic (Commented out effectively by the modal interception, 
    // but kept structure if we were to allow free usage)
    /* 
    if (!formData.bio) return;
    setIsAiLoading(true);
    try {
      const optimized = await aiService.optimizeBio(formData.bio, identityType);
      handleChange('bio', optimized);
    } finally {
      setIsAiLoading(false);
    }
    */
  };

  const handleExperienceAdd = () => {
    const newExp: Experience = { id: Date.now().toString(), title: '', subtitle: '', desc: '' };
    handleChange('experiences', [...formData.experiences, newExp]);
  };

  const handleExperienceChange = (id: string, field: keyof Experience, value: string) => {
    const newExps = formData.experiences.map(e => e.id === id ? { ...e, [field]: value } : e);
    handleChange('experiences', newExps);
  };

  const handleContactChange = (type: string, value: string) => {
    const newContacts = formData.contact.map(c => c.type === type ? { ...c, value } : c);
    handleChange('contact', newContacts);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('avatarUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    // Navigate to Card display
    navigate('/card');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-brand-100 flex items-center justify-between bg-white sticky top-0 z-20">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate('/identity')} className="text-brand-400 hover:text-brand-900">
          <ChevronLeft />
        </button>
        <span className="text-sm font-semibold text-brand-900 tracking-wide">
          步骤 {step} / 3
        </span>
        <div className="w-6" /> {/* Spacer */}
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-brand-100 h-1">
        <div className="bg-brand-900 h-1 transition-all duration-500" style={{ width: `${(step/3)*100}%` }}></div>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-24">
        
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl font-bold text-brand-900 mb-2">基本信息</h2>
              <p className="text-brand-500 text-sm">让我们从您的职业身份开始。</p>
            </div>

            <div className="flex justify-center mb-6">
              <label className="relative cursor-pointer group">
                <div className={`w-24 h-24 rounded-full border-2 border-dashed border-brand-300 flex items-center justify-center overflow-hidden bg-brand-50 ${formData.avatarUrl ? 'border-solid border-brand-200' : ''}`}>
                  {formData.avatarUrl ? (
                    <img src={formData.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="text-brand-400" />
                  )}
                </div>
                <div className="absolute bottom-0 right-0 bg-brand-900 text-white p-1.5 rounded-full shadow-md">
                   <Plus size={14} />
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              </label>
            </div>

            <Input 
              label="姓名" 
              placeholder="例如：陈大卫" 
              value={formData.fullName} 
              onChange={e => handleChange('fullName', e.target.value)} 
            />
            <Input 
              label="当前职位" 
              placeholder="例如：首席执行官" 
              value={formData.title} 
              onChange={e => handleChange('title', e.target.value)} 
            />
            <Input 
              label="公司 / 组织" 
              placeholder="例如：未来科技有限公司" 
              value={formData.company} 
              onChange={e => handleChange('company', e.target.value)} 
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
             <div>
              <h2 className="text-2xl font-bold text-brand-900 mb-2">个人定位</h2>
              <p className="text-brand-500 text-sm">定义您的价值与专长。</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="text-xs font-semibold uppercase tracking-wider text-brand-500 ml-1">{config.fieldConfig.bioLabel}</label>
                <button 
                  onClick={handleAiOptimize}
                  disabled={isAiLoading || !formData.bio}
                  className="text-xs flex items-center gap-1 text-purple-600 font-medium hover:text-purple-700 disabled:opacity-50"
                >
                  <Sparkles size={12} /> {isAiLoading ? '优化中...' : 'AI 润色'}
                </button>
              </div>
              <textarea 
                className="w-full p-4 bg-white border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-900/20 text-brand-900 min-h-[100px] resize-none"
                placeholder={config.fieldConfig.bioPlaceholder}
                value={formData.bio}
                onChange={e => handleChange('bio', e.target.value)}
              />
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-brand-500 ml-1">
                {config.fieldConfig.skillsLabel} (最多 5 个)
              </label>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 px-3 py-1 bg-brand-100 text-brand-800 rounded-full text-sm">
                    {skill}
                    <button onClick={() => handleChange('skills', formData.skills.filter((_, i) => i !== idx))}><Trash2 size={12}/></button>
                  </span>
                ))}
              </div>
              {formData.skills.length < 5 && (
                 <div className="flex gap-2">
                   <Input 
                    placeholder="添加技能..." 
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const val = (e.target as HTMLInputElement).value.trim();
                        if (val && !formData.skills.includes(val)) {
                          handleChange('skills', [...formData.skills, val]);
                          (e.target as HTMLInputElement).value = '';
                        }
                      }
                    }}
                   />
                 </div>
              )}
            </div>

            <div className="space-y-4 pt-4 border-t border-brand-100">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold uppercase tracking-wider text-brand-500">{config.fieldConfig.expLabel}</label>
                <button onClick={handleExperienceAdd} className="text-brand-900 p-1 hover:bg-brand-50 rounded"><Plus size={18} /></button>
              </div>
              {formData.experiences.map((exp) => (
                <div key={exp.id} className="p-4 bg-brand-50 rounded-lg space-y-3 relative group">
                  <button 
                    onClick={() => handleChange('experiences', formData.experiences.filter(e => e.id !== exp.id))}
                    className="absolute top-2 right-2 text-brand-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={16}/>
                  </button>
                  <Input 
                    placeholder="职位 / 头衔" 
                    value={exp.title} 
                    onChange={(e) => handleExperienceChange(exp.id, 'title', e.target.value)}
                    className="bg-white border-transparent"
                  />
                  <Input 
                    placeholder="公司 / 背景" 
                    value={exp.subtitle} 
                    onChange={(e) => handleExperienceChange(exp.id, 'subtitle', e.target.value)}
                    className="bg-white border-transparent text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
             <div>
              <h2 className="text-2xl font-bold text-brand-900 mb-2">联系方式</h2>
              <p className="text-brand-500 text-sm">人们该如何联系您？</p>
            </div>

            {formData.contact.map((item) => (
              <Input 
                key={item.type}
                label={item.type.toUpperCase()}
                placeholder={`请输入 ${item.type}`}
                value={item.value}
                onChange={(e) => handleContactChange(item.type, e.target.value)}
              />
            ))}
            
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-800">
               <div className="flex gap-2 font-medium mb-1"><Sparkles size={16}/> 即时背景生成</div>
               您的名片背景将根据您的个人资料关键词自动生成。
            </div>
          </div>
        )}

      </div>

      {/* Footer Navigation */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-brand-200 flex justify-center max-w-md mx-auto z-30">
        <div className="w-full flex gap-4">
           {step > 1 && (
             <Button variant="secondary" onClick={() => setStep(step - 1)} className="flex-1">上一步</Button>
           )}
           {step < 3 ? (
             <Button onClick={() => setStep(step + 1)} className="flex-1">下一步</Button>
           ) : (
             <Button onClick={handleSubmit} className="flex-1">生成名片</Button>
           )}
        </div>
      </div>
      
      <ProUpgradeModal 
        isOpen={showProModal} 
        onClose={() => setShowProModal(false)} 
        type="ai-optimize" 
      />

    </div>
  );
};