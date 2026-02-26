import { useQuery } from '@tanstack/react-query';
import { getHeroesByPageAction } from '../actions/get-heroes-by-page.action';

export const useHeroPaginated = (page: number, limit: number, category = 'all') => {
  return useQuery({
    queryKey: ['heroes', { page, limit, category }],
    queryFn: () => getHeroesByPageAction(+page, +limit, category),
    // Durante 5 minutos esta petocion va a ser considerada fresca y no se va a cargar
    staleTime: 1000 * 60 * 5,
  });
};
