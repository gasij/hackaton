
export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
  aspectRatio: string;
}

export type GenerationMode = 'Image' | 'Video' | 'AI Tools';

export type AppTab = 'Home' | 'Search' | 'User' | 'Messages' | 'Settings';

export enum AspectRatio {
  SQUARE = '1:1',
  PORTRAIT = '9:16',
  LANDSCAPE = '16:9',
  CLASSIC = '4:3'
}
