import { Link, useLocation } from 'react-router';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '../ui/navigation-menu';

export const CustomMenu = () => {
  const { pathname } = useLocation();

  const isActive = (path: string) => pathname === path;

  return (
    <NavigationMenu>
      <NavigationMenuList className="pb-5">
        {/* Home */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild active={isActive('/')} className="navigation-menu-link rounded-md p-2">
            <Link to="/">Inicio</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {/* Search */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild active={isActive('/search')} className="navigation-menu-link rounded-md p-2">
            <Link to="/search">Buscar</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};
