export enum IdentityType {
  FOUNDER = 'FOUNDER',
  SALES = 'SALES',
  EXECUTIVE = 'EXECUTIVE'
}

export interface SocialLink {
  type: 'wechat' | 'email' | 'phone';
  value: string;
  enabled: boolean;
}

export interface Experience {
  id: string;
  title: string;
  subtitle: string; // Company or Client
  desc: string;
}

export interface CardData {
  identity: IdentityType | null;
  fullName: string;
  title: string;
  company: string;
  bio: string; // "One sentence positioning"
  skills: string[];
  experiences: Experience[];
  contact: SocialLink[];
  avatarUrl: string | null;
  themeColor: string;
}

export interface IdentityConfig {
  id: IdentityType;
  label: string;
  description: string;
  icon: string;
  fieldConfig: {
    bioLabel: string;
    bioPlaceholder: string;
    skillsLabel: string;
    expLabel: string;
  };
}