
import React from 'react';

export interface NavLink {
  name: string;
  path: string;
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string | React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface FocusArea {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface Founder {
    name: string;
    title: string;
    description: string;
    imageUrl: string;
}

export interface Product {
    name: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
}

export interface Job {
    title: string;
    location: string;
    description: string;
}
