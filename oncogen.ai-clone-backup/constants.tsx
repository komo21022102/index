import React from 'react';
import { NavItem, SolutionItem, PressItem } from './types';
import { Brain, Database, Stethoscope, Microscope, FileText, UserCheck, Activity } from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { label: 'ABOUT', href: '#mission' },
  { label: 'PRODUCTS', href: '#products' },
  { label: 'PRESS CENTER', href: '#press' },
  { label: 'CONTACT', href: '#contact' },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    icon: <Brain className="w-10 h-10 text-brand-cyan" />,
    title: 'Precision Language Models',
  },
  {
    icon: <Activity className="w-10 h-10 text-brand-cyan" />,
    title: 'Agentic AI Technology',
  },
  {
    icon: <Database className="w-10 h-10 text-brand-cyan" />,
    title: 'Deep Medical Record Integration',
  },
  {
    icon: <Microscope className="w-10 h-10 text-brand-cyan" />,
    title: 'Radiology Imaging Assistance',
  },
  {
    icon: <Stethoscope className="w-10 h-10 text-brand-cyan" />,
    title: 'Clinical Decision Support (CDS)',
  },
  {
    icon: <UserCheck className="w-10 h-10 text-brand-cyan" />,
    title: 'Doctor-Patient Relationship Maintenance',
  },
];

export const PRESS_ITEMS: PressItem[] = [
  {
    id: 1,
    title: "2025 FUTURE TECH AWARD",
    image: "https://picsum.photos/id/48/400/250",
    date: "2025-01-15",
    summary: "We're honored! OncogenAI's \"OncoDT - Oncology Digital Twin\" has won a 2025 Future Tech Award recognized for both scientific impact and clinical utility."
  },
  {
    id: 2,
    title: "MEDICAL JAPAN CONCLUDED SUCCESSFULLY",
    image: "https://picsum.photos/id/4/400/250",
    date: "2024-11-20",
    summary: "The global number of cancer patients continues to rise, with over 20 million people expected to be diagnosed in 2024 alone."
  },
  {
    id: 3,
    title: "IMAGING SUMMIT 2025 INTERNATIONAL",
    image: "https://picsum.photos/id/60/400/250",
    date: "2024-10-05",
    summary: "We also showcased how our products are being applied in the field of medical technology, sparking meaningful discussions."
  }
];
