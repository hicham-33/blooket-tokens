import { Blook, TokenOption } from './types';

export const TOKEN_OPTIONS: TokenOption[] = [
  { id: 't-500', label: '500 Tokens', amount: 500 },
  { id: 't-1000', label: '1,000 Tokens', amount: 1000, recommended: true },
  { id: 't-2500', label: '2,500 Tokens', amount: 2500 },
];

export const STANDARD_BLOOKS: Blook[] = [
  { id: 'b-rabbit', name: 'Lovely Rabbit', category: 'Standard', image: 'https://i.ibb.co/DD9cCbGz/Lovely-Rabbit.png' },
  { id: 'b-fox', name: 'Lovely Fox', category: 'Standard', image: 'https://i.ibb.co/4gZYxXNp/Lovely-Fox.png' },
  { id: 'b-peacock', name: 'Lovely Peacock', category: 'Standard', image: 'https://i.ibb.co/7xYvdgty/Lovely-Peacock.webp' },
];

export const MYSTICAL_BLOOKS: Blook[] = [
  { id: 'm-ghost', name: 'Spooky Ghost', category: 'Mystical', image: 'https://i.postimg.cc/5txKy3q3/Spooky-Ghost-29.webp' },
  { id: 'm-alien', name: 'Tim the Alien', category: 'Mystical', image: 'https://i.postimg.cc/QMdLwszv/Transparent-Static-Timthe-Alien.webp' },
  { id: 'm-astro', name: 'Rainbow Astronaut', category: 'Mystical', image: 'https://i.postimg.cc/BQTdvX9y/images-(1).jpg' },
];

export const CHROMA_BLOOKS: Blook[] = [
  { id: 'c-panda', name: 'Rainbow Panda', category: 'Chroma', image: 'https://i.postimg.cc/fRWgTCvR/images-(2).jpg' },
  { id: 'c-frog', name: 'Lovely Frog', category: 'Chroma', image: 'https://i.postimg.cc/9FCLJbKL/Lovely-Frog.webp' },
  { id: 'c-pumpkin', name: 'Haunted Pumpkin', category: 'Chroma', image: 'https://i.postimg.cc/kGcF0rz8/images-(3).jpg' },
  { id: 'c-lucky', name: 'Lucky Frog', category: 'Chroma', image: 'https://i.postimg.cc/3wvjK0zF/Lucky-Frog.webp' },
];

export const LEGENDARY_BLOOKS: Blook[] = [
  { id: 'l-megalodon', name: 'Megalodon', category: 'Legendary', image: 'https://i.postimg.cc/QdB1bW8q/images-(4).jpg' },
  { id: 'l-megabot', name: 'Mega Bot', category: 'Legendary', image: 'https://i.postimg.cc/NFJ28QZz/images-(5).jpg' },
  { id: 'l-baby', name: 'Baby Shark', category: 'Legendary', image: 'https://i.postimg.cc/fbntf2gx/Baby-Shark.webp' },
  { id: 'l-king', name: 'King of Hearts', category: 'Legendary', image: 'https://i.postimg.cc/wjJ3M5Td/images-(6).jpg' },
];

export const FAKE_USERNAMES = [
  "BlookMaster", "TokenHunter", "GamePro", "QuizWizard", "EduGamer",
  "BlookFan", "LearnPlay", "ClassChamp", "StudyBuddy", "QuizKing",
  "MathWhiz", "ScienceGeek", "HistoryBuff", "LanguagePro", "ArtLover",
  "MusicMaestro", "SportsFan", "TechGuru", "CodeNinja", "DigitalExplorer"
];
