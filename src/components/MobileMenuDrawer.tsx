import { useEffect } from 'react';
import { useStore, PageView } from '../context/StoreContext';
import { MaterialIcon } from './MaterialIcon';

export function MobileMenuDrawer() {
  const { isMobileMenuOpen, closeMobileMenu, view, navigate, t, lang } = useStore();

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen, closeMobileMenu]);

  if (!isMobileMenuOpen) return null;

  const itemClass = (target: PageView) =>
    view === target
      ? 'min-h-[44px] px-gutter-md rounded-md bg-primary-container text-on-primary-container font-label text-label-lg flex items-center w-full text-left cursor-pointer'
      : 'min-h-[44px] px-gutter-md rounded-md text-on-surface hover:bg-surface-container-low font-label text-label-lg flex items-center w-full text-left cursor-pointer';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-on-surface/50"
      onClick={closeMobileMenu}
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'Navigation menu' : 'Menú de navegación'}
    >
      <div
        className="h-full w-full max-w-xs bg-surface-container-lowest text-on-surface shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-outline-variant">
          <span className="font-title text-title-md text-primary">Alonso #3</span>
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label={lang === 'en' ? 'Close menu' : 'Cerrar menú'}
            className="w-11 h-11 rounded-full bg-surface-container-low inline-flex items-center justify-center cursor-pointer"
          >
            <MaterialIcon name="close" />
          </button>
        </header>
        <nav className="p-gutter-lg flex flex-col gap-gutter-sm">
          <button type="button" onClick={() => navigate('inicio')} className={itemClass('inicio')}>
            {t.nav_home}
          </button>
          <button
            type="button"
            onClick={() => navigate('productos')}
            className={itemClass('productos')}
          >
            {t.nav_products}
          </button>
          <button
            type="button"
            onClick={() => navigate('catalogo')}
            className={itemClass('catalogo')}
          >
            {t.nav_catalog}
          </button>
        </nav>
      </div>
    </div>
  );
}
