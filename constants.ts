import { IdentityType, IdentityConfig } from './types';

export const IDENTITY_CONFIGS: Record<IdentityType, IdentityConfig> = {
  [IdentityType.FOUNDER]: {
    id: IdentityType.FOUNDER,
    label: '创始人 / 创业者',
    description: '构建未来的远见者。',
    icon: '🚀',
    fieldConfig: {
      bioLabel: '愿景陈述',
      bioPlaceholder: '例如：通过 AI 自动化重塑物流行业。',
      skillsLabel: '核心竞争力',
      expLabel: '关键里程碑',
    }
  },
  [IdentityType.SALES]: {
    id: IdentityType.SALES,
    label: '销售 / 顾问',
    description: '解决问题的专家。',
    icon: '🤝',
    fieldConfig: {
      bioLabel: '价值主张',
      bioPlaceholder: '例如：帮助 SaaS 公司在 12 个月内实现 300% 的收入增长。',
      skillsLabel: '专业领域',
      expLabel: '成功案例',
    }
  },
  [IdentityType.EXECUTIVE]: {
    id: IdentityType.EXECUTIVE,
    label: '职业经理人 / 高管',
    description: '驱动组织成功的领导者。',
    icon: 'briefcase', // mapped later
    fieldConfig: {
      bioLabel: '领导理念',
      bioPlaceholder: '例如：推动金融科技领域的卓越运营和团队成长。',
      skillsLabel: '管理技能',
      expLabel: '职业履历',
    }
  }
};

export const INITIAL_CARD_DATA = {
  identity: null,
  fullName: '',
  title: '',
  company: '',
  bio: '',
  skills: [],
  experiences: [],
  contact: [
    { type: 'phone', value: '', enabled: true },
    { type: 'wechat', value: '', enabled: true },
    { type: 'email', value: '', enabled: true },
  ],
  avatarUrl: null,
  themeColor: '#0f172a',
};