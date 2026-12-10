import { useState } from 'react';
import { CATEGORIES, formatCRC, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';

export function CatalogView() {
  const { lang, t, activeCategory, setActiveCategory, addToCart } = useStore();
  const isEn = lang === 'en';
  const [searchQuery, setSearchQuery] = useState('');
  const [cardQtys, setCardQtys] = useState<Record<string, number>>({});

  const getQty = (id: string) => cardQtys[id] || 1;

  const changeCardQty = (id: string, delta: number) => {
    setCardQtys((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta),
    }));
  };

  const handleAddProduct = (product: (typeof PRODUCTS)[number]) => {
    const qty = getQty(product.id);
    addToCart(
      {
        id: product.id,
        name: product.name,
        nameEn: product.nameEn,
        unit: product.unit,
        unitEn: product.unitEn,
        price: product.price,
      },
      qty
    );
    setCardQtys((prev) => ({ ...prev, [product.id]: 1 }));
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchCategory = activeCategory === 'todos' || product.cat === activeCategory;
    const matchQuery =
      !q || product.name.toLowerCase().includes(q) || product.nameEn.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin sm:px-gutter-lg py-gutter-xl flex flex-col gap-gutter-lg">
      {/* HEADER & SEARCH */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
            {t.cat_page_title}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">{t.cat_page_sub}</p>
        </div>

        <div className="w-full md:w-80 relative">
          <MaterialIcon
            name="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
          />
          <input
            id="catalog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.search_placeholder}
            className="w-full pl-10 pr-4 min-h-[44px] rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* CATEGORY FILTER CHIPS */}
      <div
        className="flex flex-wrap items-center gap-gutter-sm"
        role="group"
        aria-label={isEn ? 'Filter by category' : 'Filtrar por categoría'}
      >
        {CATEGORIES.map((category) => {
          const active = category.id === activeCategory;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              aria-pressed={active}
              className={`inline-flex items-center justify-center min-h-[40px] px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low'
              }`}
            >
              {isEn ? category.en : category.es}
            </button>
          );
        })}
      </div>

      {/* PRODUCT GRID */}
      {filteredProducts.length === 0 ? (
        <div className="py-12 text-center flex flex-col items-center gap-gutter-md">
          <p className="font-body text-body-lg text-on-surface-variant">{t.empty_search}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('todos');
            }}
            className="min-h-[44px] px-gutter-lg py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
          >
            {t.reset_filters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter-lg items-stretch">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden shadow-sm flex flex-col justify-between h-full"
            >
              <div>
                <ResilientImage
                  src={product.img}
                  alt={isEn ? product.nameEn : product.name}
                  className="w-full h-44 object-cover"
                />
                <div className="p-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <h2 className="font-title text-title-md text-on-surface">
                      {isEn ? product.nameEn : product.name}
                    </h2>
                    <span className="font-title text-title-md text-primary tabular-nums shrink-0">
                      {formatCRC(product.price)}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {isEn ? `Per ${product.unitEn}` : `Por ${product.unit}`}
                  </p>
                </div>
              </div>

              <footer className="p-gutter-md pt-0 flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between bg-surface-container-low rounded-md px-2 py-1">
                  <button
                    type="button"
                    onClick={() => changeCardQty(product.id, -1)}
                    aria-label={isEn ? 'Less' : 'Menos'}
                    className="w-10 h-10 rounded-full hover:bg-surface-container font-label text-label-lg flex items-center justify-center cursor-pointer"
                  >
                    –
                  </button>
                  <span className="font-label text-label-lg tabular-nums">
                    {getQty(product.id)}
                  </span>
                  <button
                    type="button"
                    onClick={() => changeCardQty(product.id, 1)}
                    aria-label={isEn ? 'More' : 'Más'}
                    className="w-10 h-10 rounded-full hover:bg-surface-container font-label text-label-lg flex items-center justify-center cursor-pointer"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddProduct(product)}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-md py-2 rounded-md bg-tomato-red text-on-tomato-red font-label text-label-md hover:opacity-90 transition-opacity duration-state-change cursor-pointer"
                >
                  <MaterialIcon name="add_shopping_cart" className="text-title-md" />
                  <span>{t.add_to_cart}</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
