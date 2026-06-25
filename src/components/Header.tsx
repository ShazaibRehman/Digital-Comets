import { FullScreenMenu } from './header/FullScreenMenu';
import { HeaderBrand } from './header/HeaderBrand';
import { MenuToggle } from './header/MenuToggle';

export function Header() {
  return (
    <header>
      <HeaderBrand />
      <MenuToggle />
      <FullScreenMenu />
    </header>
  );
}
