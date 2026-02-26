import { heroApi } from '../api/hero.api';
import type { Hero } from '../types/hero.interface';

const BASE_URL = import.meta.env.VITE_API_URL;

export interface Options {
  name?: string;
  team?: string;
  category?: string;
  universe?: string;
  status?: string;
  strength?: string;
}

export const searchHeroesAction = async (options: Options) => {
  if (
    !options.category &&
    !options.name &&
    !options.status &&
    !options.strength &&
    !options.team &&
    !options.universe
  ) {
    return [];
  }

  const { data } = await heroApi.get<Hero[]>('/search', {
    params: options,
  });

  return data.map((hero) => ({
    ...hero,
    image: `${BASE_URL}/images/${hero.image}`,
  }));
};
