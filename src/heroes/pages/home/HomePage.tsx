import { use, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { HeroGrid } from '@/heroes/components/HeroGrid';
import { CustomPagination } from '@/components/custom/CustomPagination';
import { CustomBreadCrumbs } from '@/components/custom/CustomBreadCrumbs';
import { useSearchParams } from 'react-router';
import { useHeroSummary } from '@/heroes/hooks/useHeroSummary';
import { useHeroPaginated } from '@/heroes/hooks/useHeroPaginated';
import { FavoriteHeroContext } from '../../context/FavoriteHeroContext';

type TabFilter = 'all' | 'favorites' | 'heroes' | 'villains';

export const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const { favorites, favoriteCount } = use(FavoriteHeroContext);

  // const [activeTab, setActiveTab] = useState<TabFilter>('all');

  const activeTab: TabFilter = (searchParams.get('tab') as TabFilter) ?? 'all';
  const page = searchParams.get('page') ?? '1';
  const limit = searchParams.get('limit') ?? '6';
  const category = searchParams.get('category') ?? 'all';

  // TODO: paginate favorites

  const selectedTab = useMemo(() => {
    const validTabs: TabFilter[] = ['all', 'favorites', 'heroes', 'villains'];
    return validTabs.includes(activeTab) ? activeTab : 'all';
  }, [activeTab]);

  // Renombro el data (propio de tanstack) a heroesResponse, para que se entienda semanticamente
  const { data: heroesResponse } = useHeroPaginated(+page, +limit, category);
  const { data: summary } = useHeroSummary();

  // useEffect(() => {
  //   getHeroesByPage().then();
  // }, []);

  const handleTabChange = (tab: TabFilter, category: string) =>
    setSearchParams((prev) => {
      prev.set('tab', tab);
      prev.set('category', category);
      prev.set('page', '1');
      return prev;
    });

  return (
    <>
      {/* Header */}
      <CustomJumbotron
        title="Universo de Super Héroes"
        description="Descubre, explora y administra Super Héroes y Villanos"
      />

      <CustomBreadCrumbs
        currentPage="Super Héroes"
        breadcrumbs={[
          { label: 'Home1', to: '/' },
          { label: 'Home2', to: '/' },
          { label: 'Home3', to: '/' },
        ]}
      />

      {/* Stats Dashboard */}
      <HeroStats />

      {/* Tabs */}
      {/* <Tabs value={activeTab} className="mb-8"> */}
      <Tabs value={selectedTab} className="mb-8">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all" onClick={() => handleTabChange('all', 'all')}>
            All Characters {summary?.totalHeroes}
          </TabsTrigger>
          <TabsTrigger value="favorites" onClick={() => handleTabChange('favorites', 'favorites')}>
            Favorites ({favoriteCount})
          </TabsTrigger>
          <TabsTrigger value="heroes" onClick={() => handleTabChange('heroes', 'hero')}>
            Heroes ({summary?.heroCount})
          </TabsTrigger>
          <TabsTrigger value="villains" onClick={() => handleTabChange('villains', 'villain')}>
            Villains ({summary?.villainCount})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <HeroGrid heroes={heroesResponse?.heroes ?? []} />
        </TabsContent>
        <TabsContent value="favorites">
          <HeroGrid heroes={favorites} />
        </TabsContent>
        <TabsContent value="heroes">
          <HeroGrid heroes={heroesResponse?.heroes.filter((hero) => hero.category === 'Hero') ?? []} />
        </TabsContent>
        <TabsContent value="villains">
          <HeroGrid heroes={heroesResponse?.heroes.filter((hero) => hero.category === 'Villain') ?? []} />
        </TabsContent>
      </Tabs>

      {/* Results info */}
      {/* <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <p className="text-gray-600">Showing 6 of 16 characters</p>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Filter className="h-3 w-3" />
            Filtered
          </Badge>
        </div>
      </div> */}

      {/* Pagination */}
      <CustomPagination totalPages={heroesResponse?.pages ?? 1} />
    </>
  );
};
