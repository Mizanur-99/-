
export interface Surah {
  id: number;
  name: string;
  arabic: string[];
  pronunciation: string[];
  meaning: string[];
}

export interface Dua {
  id: number;
  title: string;
  arabic: string;
  pronunciation: string;
  meaning: string;
}

export interface Quote {
  id: number;
  text: string;
  source?: string;
}

export type AppTab = 'quran' | 'dua' | 'namaz' | 'tasbih' | 'quotes';
