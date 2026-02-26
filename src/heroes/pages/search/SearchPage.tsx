import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { SearchControls } from './ui/SearchControls';
import { CustomBreadCrumbs } from '@/components/custom/CustomBreadCrumbs';
import { useSearchHero } from '@/heroes/hooks/useSearchHero';
import { HeroGrid } from '@/heroes/components/HeroGrid';
import { useSearchParams } from 'react-router';

const SearchPage = () => {
  const [searchParams] = useSearchParams();

  const { data: searchedHeroes } = useSearchHero(searchParams);

  return (
    <>
      {/* Header */}
      <CustomJumbotron
        title="Búsqueda de Super Héroes"
        description="Descubre, explora y administra Super Héroes y Villanos"
      />

      <CustomBreadCrumbs currentPage="Búsqueda" />

      {/* Stats Dashboard */}
      <HeroStats />

      {/* Controls */}
      <SearchControls />

      {/* HeroGrid */}
      <HeroGrid heroes={searchedHeroes ?? []} />
    </>
  );
};

// Si lo exporto default es mas facil escribir el lazyload
export default SearchPage;
