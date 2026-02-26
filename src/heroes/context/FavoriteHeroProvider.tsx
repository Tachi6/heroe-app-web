import { useEffect, useState, type PropsWithChildren } from 'react';
import { FavoriteHeroContext } from './FavoriteHeroContext';
import type { Hero } from '../types/hero.interface';

const getFavoritesFromLocalStorage = (): Hero[] => {
  const favorites = localStorage.getItem('favorites');
  // TODO: Es mejor pasarla por un validador de datos, tipo ZOD
  return favorites ? JSON.parse(favorites) : [];
};

export const FavoriteHeroProvider = ({ children }: PropsWithChildren) => {
  const [favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage());

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (hero: Hero) => {
    const heroExist = favorites.some((favoriteHero) => favoriteHero.id === hero.id);

    if (heroExist) {
      setFavorites(favorites.filter((favoriteHero) => favoriteHero.id !== hero.id));
      return;
    }
    setFavorites([...favorites, hero]);
  };

  const isFavorite = (hero: Hero) => favorites.some((favoriteHero) => favoriteHero.id === hero.id);

  return (
    <FavoriteHeroContext
      value={{
        // STATE
        favorites,
        favoriteCount: favorites.length,
        // METHODS
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoriteHeroContext>
  );
};
