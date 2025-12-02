import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface SolutionItem {
  icon: React.ReactNode;
  title: string;
  description?: string;
}

export interface PressItem {
  id: number;
  title: string;
  image: string;
  date: string;
  summary: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}