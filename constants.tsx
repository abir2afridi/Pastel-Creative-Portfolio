import { Linkedin, Mail, Instagram, Music, Globe, Figma, Video } from 'lucide-react';
import { Project, SocialLink } from './types';

export const PORTFOLIO_OWNER = "Alsa Yunita";
export const PORTFOLIO_ROLE = "Content Creator & Graphic Designer";

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'LinkedIn', handle: 'Alsa Yunita', url: '#', icon: Linkedin },
  { platform: 'Email', handle: 'Alsa.yunita@gmail.com', url: 'mailto:Alsa.yunita@gmail.com', icon: Mail },
  { platform: 'TikTok', handle: 'chachhaa9_', url: '#', icon: Music },
  { platform: 'Instagram', handle: 'alsaayp_', url: '#', icon: Instagram },
];

export const SKILLS = [
  { name: 'Canva', icon: '🎨' },
  { name: 'XLS', icon: '📊' },
  { name: 'CapCut', icon: '🎬' },
  { name: 'Figma', icon: '📐' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Youth Summit 2025",
    category: "Event Branding",
    imageUrl: "https://picsum.photos/600/400?random=1",
    description: "Complete visual identity for an international youth conference."
  },
  {
    id: 2,
    title: "Skincare Launch",
    category: "Social Media",
    imageUrl: "https://picsum.photos/600/400?random=2",
    description: "Instagram carousel and story designs for a new beauty product."
  },
  {
    id: 3,
    title: "Travel Vlog Series",
    category: "Video Editing",
    imageUrl: "https://picsum.photos/600/400?random=3",
    description: "Edited and produced a 5-part vlog series for a travel influencer."
  },
  {
    id: 4,
    title: "Cafe Menu Redesign",
    category: "Print Design",
    imageUrl: "https://picsum.photos/600/400?random=4",
    description: "Modern layout for a local coffee shop's seasonal menu."
  }
];

export const SYSTEM_INSTRUCTION = `
You are an AI assistant for ${PORTFOLIO_OWNER}'s portfolio website.
Role: Content Creator, Graphic Designer, and Public Relations specialist based in Indonesia.
Skills: Canva, Excel (XLS), CapCut, Social Media Management.
Background: Focuses on behind-the-scenes content on TikTok, shares design tips. Experience with ASEAN Youth Organization.
Tone: Friendly, creative, professional, and enthusiastic.
Goal: Answer visitor questions about Alsa's work, availability, and skills.
If asked about contact info, refer to: Alsa.yunita@gmail.com.
Keep answers concise (under 3 sentences) and helpful.
`;