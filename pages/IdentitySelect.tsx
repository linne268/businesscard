import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IDENTITY_CONFIGS } from '../constants';
import { IdentityType } from '../types';
import { ChevronLeft } from 'lucide-react';

export const IdentitySelect: React.FC = () => {
  const navigate = useNavigate();

  const handleSelect = (id: IdentityType) => {
    navigate(`/form?identity=${id}`);
  };

  return (
    <div className="min-h-screen bg-brand-50 flex flex-col">
      <div className="px-6 pt-12 pb-6">
        <button onClick={() => navigate('/')} className="text-brand-400 hover:text-brand-900 transition-colors mb-6">
          <ChevronLeft size={28} />
        </button>
        <h2 className="text-3xl font-bold text-brand-900 mb-2">请选择您的身份</h2>
        <p className="text-brand-500">选择最能描述您当前职业重心的角色。</p>
      </div>

      <div className="flex-1 px-6 pb-12 overflow-y-auto space-y-4">
        {Object.values(IDENTITY_CONFIGS).map((config) => (
          <button
            key={config.id}
            onClick={() => handleSelect(config.id)}
            className="w-full text-left bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-brand-900 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-6xl grayscale">
              {config.icon}
            </div>
            <div className="relative z-10">
              <span className="text-3xl mb-3 block">{config.icon}</span>
              <h3 className="text-xl font-bold text-brand-900 mb-1">{config.label}</h3>
              <p className="text-sm text-brand-500">{config.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};