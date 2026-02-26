import { useQuery } from '@tanstack/react-query';
import { getHeroAction } from '../actions/get-hero.action';

export const useHeroDetails = (idSlug: string) => {
  return useQuery({
    queryKey: ['heroData', { idSlug }],
    queryFn: () => getHeroAction(idSlug),
    // Durante 5 minutos esta petocion va a ser considerada fresca y no se va a cargar
    staleTime: 1000 * 60 * 5,
    retry: false,
  });
};
