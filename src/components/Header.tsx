import { STORE_IMAGES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MaterialIcon } from './MaterialIcon';
import { ResilientImage } from './ResilientImage';

export function Header() {
  const { lang, setLang, t, view, navigate, cartCount, openCart, openMobileMenu } = useStore();

  const navLinkClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg text-primary border-b-2 border-tomato-red py-1 whitespace-nowrap shrink-0'
      : 'font-label text-label-lg text-on-surface-variant hover:text-primary py-1 transition-colors duration-state-change whitespace-nowrap shrink-0';

  const langBtnClass = (active: boolean) =>
    active
      ? 'min-h-[36px] px-3 rounded-full font-label text-label-sm bg-primary text-on-primary transition-colors duration-state-change cursor-pointer'
      : 'min-h-[36px] px-3 rounded-full font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer';

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant shadow-sm">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => navigate('inicio')}
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-md text-left cursor-pointer"
        >
          <ResilientImage
            src={STORE_IMAGES.logo}
            alt="Alonso Frutas y Verduras #3"
            className="h-14 w-auto object-contain rounded-sm"
            fallbackIcon="storefront"
          />
          <div className="hidden sm:flex flex-col">
            <span className="font-title text-title-md text-primary leading-tight whitespace-nowrap">
              Alonso #3
            </span>
            <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
              Nosara, Guanacaste
            </span>
          </div>
        </button>

        <nav
          aria-label={lang === 'en' ? 'Main navigation' : 'Navegación principal'}
          className="hidden md:flex items-center gap-gutter-lg"
        >
          <button
            type="button"
            onClick={() => navigate('inicio')}
            aria-current={view === 'inicio' ? 'page' : undefined}
            className={`${navLinkClass(view === 'inicio')} cursor-pointer`}
          >
            {t.nav_home}
          </button>
          <button
            type="button"
            onClick={() => navigate('productos')}
            aria-current={view === 'productos' ? 'page' : undefined}
            className={`${navLinkClass(view === 'productos')} cursor-pointer`}
          >
            {t.nav_products}
          </button>
          <button
            type="button"
            onClick={() => navigate('catalogo')}
            aria-current={view === 'catalogo' ? 'page' : undefined}
            className={`${navLinkClass(view === 'catalogo')} cursor-pointer`}
          >
            {t.nav_catalog}
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <div
            role="group"
            aria-label="Idioma / Language"
            className="inline-flex items-center rounded-full bg-surface-container-low border border-outline-variant p-1"
          >
            <button
              type="button"
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
              className={langBtnClass(lang === 'es')}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={langBtnClass(lang === 'en')}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={openCart}
            aria-label={lang === 'en' ? 'Open cart' : 'Abrir carrito'}
            className="relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 rounded-full bg-tomato-container text-on-tomato-container hover:bg-tomato-red hover:text-on-tomato-red transition-colors duration-state-change cursor-pointer"
          >
            <MaterialIcon name="shopping_cart" />
            <span className="ml-1 font-label text-label-md tabular-nums">{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={openMobileMenu}
            aria-label={lang === 'en' ? 'Open menu' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container cursor-pointer"
          >
            <MaterialIcon name="menu" />
          </button>
        </div>
      </div>
    </header>
  );
}
