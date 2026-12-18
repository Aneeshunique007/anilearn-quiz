import React from 'react';

export interface StrokePath {
  d: string;
  len: number;
}

export interface KanjiAnimSpec {
  label: string;
  bgGlow: string;
  image?: string;
  hideStrokes?: boolean;
  picture: React.ReactNode;
  strokes: StrokePath[];
}
