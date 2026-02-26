import { useHeroSummary } from '../hooks/useHeroSummary';
import { Badge } from '@/components/ui/badge';
import { Users, Heart, Zap, Trophy } from 'lucide-react';
import { HeroStatsCard } from './HeroStatsCard';
import { use } from 'react';
import { FavoriteHeroContext } from '../context/FavoriteHeroContext';

const iconStyle = 'h-4 w-4 text-muted-foreground';
const textStyle = 'text-xs text-muted-foreground';

export const HeroStats = () => {
  const { data: summary } = useHeroSummary();

  const { favoriteCount } = use(FavoriteHeroContext);

  if (!summary) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <HeroStatsCard title="Total de personajes" icon={<Heart className={iconStyle} />}>
        <div className="text-2xl font-bold">{summary?.totalHeroes}</div>
        <div className="flex gap-1 mt-2">
          <Badge variant="secondary" className="text-xs">
            {summary?.heroCount} Heroes
          </Badge>
          <Badge variant="destructive" className="text-xs">
            {summary?.villainCount} Villains
          </Badge>
        </div>
      </HeroStatsCard>

      <HeroStatsCard title="Favoritos" icon={<Users className={iconStyle} />}>
        <div data-testid="favorite-count" className="text-2xl font-bold text-red-600">
          {favoriteCount}
        </div>
        <p data-testid="favorite-percentage" className={textStyle}>
          {((favoriteCount / summary?.totalHeroes) * 100).toFixed(2)}% of total
        </p>
      </HeroStatsCard>

      <HeroStatsCard title="Más fuerte" icon={<Zap className={iconStyle} />}>
        <div className="text-lg font-bold">{summary?.strongestHero.alias}</div>
        <p className={textStyle}>Strength: {summary?.strongestHero.strength}/10</p>
      </HeroStatsCard>

      <HeroStatsCard title="Más inteligente" icon={<Trophy className={iconStyle} />}>
        <div className="text-lg font-bold">{summary?.smartestHero.alias}</div>
        <p className={textStyle}>Intelligence: {summary?.smartestHero.intelligence}/10</p>
      </HeroStatsCard>
    </div>
  );
};
