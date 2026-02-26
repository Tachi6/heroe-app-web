import { createContext } from 'react';
import type { Hero } from '../types/hero.interface';

interface FavoriteHeroContext {
  // STATE
  favorites: Hero[];
  favoriteCount: number;
  // METHODS
  isFavorite: (hero: Hero) => boolean;
  toggleFavorite: (hero: Hero) => void;
}

export const FavoriteHeroContext = createContext({} as FavoriteHeroContext);
