import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

export const sans = loadInter('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
}).fontFamily;
loadInter('italic', {weights: ['400', '500'], subsets: ['latin']});

export const mono = loadMono('normal', {
  weights: ['400', '500', '600'],
  subsets: ['latin'],
}).fontFamily;

// Palette from ui/theme.py and design/DESIGN.md ("Obsidian Kinetic").
export const C = {
  bg: '#09090b',
  pill: '#0a0a0d',
  panel: '#0e0e11',
  card: '#141418',
  cardRaised: '#1b1c22',
  line: 'rgba(255,255,255,0.08)',
  lineStrong: 'rgba(255,255,255,0.16)',
  text: '#e5e1e4',
  strong: '#ffffff',
  muted: '#a3a3a3',
  faint: '#737373',
  emerald: '#34d399',
  emeraldFill: 'rgba(52,211,153,0.12)',
  emeraldLine: 'rgba(52,211,153,0.38)',
  amber: '#fbbf24',
  red: '#f87171',
};

export const money = (value: number) =>
  `$${Math.round(value).toLocaleString('en-US')}`;
