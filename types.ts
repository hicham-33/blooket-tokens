export interface Blook {
  id: string;
  name: string;
  image: string;
  category: 'Standard' | 'Mystical' | 'Chroma' | 'Legendary';
}

export interface TokenOption {
  id: string;
  label: string;
  amount: number;
  recommended?: boolean;
}

export interface NotificationItem {
  id: number;
  username: string;
  amount: number;
  blookName: string;
  blookImage: string;
}

export type ModalState = 'none' | 'username' | 'connecting' | 'generating' | 'success' | 'verify';
