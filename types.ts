import React from 'react';

export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  handle: string;
  url: string;
  icon: React.ComponentType<any>;
}

export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
}

export interface ChatMessage {
  role: MessageRole;
  text: string;
  isLoading?: boolean;
}