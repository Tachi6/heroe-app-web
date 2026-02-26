import { useQuery } from '@tanstack/react-query';
import { searchHeroesAction } from '../actions/search-heroes.action';

export const useSearchHero = (searchParams: URLSearchParams) => {
  const name = searchParams.get('name') ?? undefined;
  const strength = searchParams.get('strength') ?? undefined;

  return useQuery({
    queryKey: ['searchHeroes', name, strength],
    queryFn: () => searchHeroesAction({ name, strength }),
    // Durante 5 minutos esta petocion va a ser considerada fresca y no se va a cargar
    staleTime: 1000 * 60 * 5,
    retry: false,
  });
};
