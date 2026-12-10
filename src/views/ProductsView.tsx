import {
  BASKETS,
  CATEGORY_CARDS,
  formatCRC,
  STORE_IMAGES,
  STORE_LINKS,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';

export function ProductsView() {
  const { t, lang, navigate, addToCart } = useStore();
  const isEn = lang === 'en';

  return (
    <main className="flex-1">
      {/* PAGE HEADER WITH PRODUCE DISPLAY PHOTO */}
      <section className="relative bg-on-surface overflow-hidden">
        <ResilientImage
          src={STORE_IMAGES.woodenDisplay}
          alt={
            isEn
              ? 'Fresh produce at Alonso Frutas y Verduras #3'
              : 'Productos frescos en Alonso Frutas y Verduras #3'
          }
          className="w-full h-64 md:h-80 object-cover object-center"
        />
        <div className="absolute inset-0 bg-on-surface/60" />
        <div className="absolute inset-0 max-w-7xl mx-auto px-page-margin sm:px-gutter-lg flex items-center">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-surface-container-lowest">
              {t.prod_title}
            </h1>
            <p className="font-body text-body-lg text-surface text-pretty">{t.prod_intro}</p>
          </div>
        </div>
      </section>

      {/* CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              {t.cat_heading}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">{t.cat_sub}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('catalogo', 'todos')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-tomato-red hover:underline underline-offset-4 shrink-0 cursor-pointer"
          >
            <span>{t.cat_view_all}</span>
            <MaterialIcon name="arrow_forward" className="text-title-md" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {CATEGORY_CARDS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => navigate('catalogo', cat.id)}
              className="group bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-state-change flex flex-col h-full text-left cursor-pointer"
            >
              <ResilientImage
                src={cat.img}
                alt={isEn ? cat.altEn : cat.altEs}
                className="w-full h-44 object-cover"
              />
              <div className="p-gutter-md flex items-center justify-between gap-gutter-sm flex-1 w-full">
                <div>
                  <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary">
                    {t[cat.titleKey]}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {t[cat.descKey]}
                  </p>
                </div>
                <MaterialIcon name="arrow_forward" className="text-primary shrink-0" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED PRE-MADE BASKETS */}
      <section className="bg-surface-container-low py-section border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs self-start px-3 py-1 rounded-full bg-royal-purple text-on-royal-purple font-label text-label-sm">
              <MaterialIcon name="shopping_basket" className="text-body-md" />
              <span>{t.baskets_badge}</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              {t.baskets_title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">{t.baskets_sub}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {BASKETS.map((basket) => {
              const itemsList = isEn ? basket.itemsEn : basket.itemsEs;
              return (
                <article
                  key={basket.id}
                  className="bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden shadow-sm flex flex-col justify-between h-full"
                >
                  <div>
                    <ResilientImage
                      src={basket.img}
                      alt={isEn ? basket.nameEn : basket.nameEs}
                      className="w-full h-56 object-cover"
                    />
                    <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                      <div className="flex items-start justify-between gap-gutter-sm">
                        <h3 className="font-headline text-headline-sm text-on-surface">
                          {t[basket.titleKey]}
                        </h3>
                        <span className="font-title text-title-lg text-primary tabular-nums shrink-0">
                          {formatCRC(basket.price)}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {t[basket.descKey]}
                      </p>
                      <ul className="text-body-sm text-on-surface-variant space-y-1 pt-1 list-disc list-inside">
                        {itemsList.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <footer className="p-gutter-lg pt-0">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: basket.id,
                          name: basket.nameEs,
                          nameEn: basket.nameEn,
                          unit: 'canasta',
                          unitEn: 'basket',
                          price: basket.price,
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-md py-2.5 rounded-md bg-tomato-red text-on-tomato-red font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change cursor-pointer"
                    >
                      <MaterialIcon name="add_shopping_cart" className="text-title-md" />
                      <span>{t.add_to_cart}</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>

          <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
            <p className="font-body text-body-lg text-on-surface">{t.baskets_note}</p>
            <a
              href={STORE_LINKS.whatsappCustomBasket}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-2.5 rounded-md bg-whatsapp-green text-on-whatsapp-green font-label text-label-lg shrink-0 hover:opacity-90 transition-opacity"
            >
              <MaterialIcon name="chat" className="text-title-md" />
              <span>{t.hero_cta_whatsapp}</span>
            </a>
          </div>
        </div>
      </section>

      {/* CARNES SAN MARTÍN AUTHORIZED POINT OF SALE */}
      <section className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg py-section">
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-5 h-64 md:h-full">
            <ResilientImage
              src={STORE_IMAGES.meats}
              alt={
                isEn
                  ? 'Vacuum-sealed Carnes San Martín cuts'
                  : 'Carnes San Martín empacadas al vacío'
              }
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-7 p-gutter-xl flex flex-col gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-xs self-start px-3 py-1 rounded-full bg-tomato-container text-on-tomato-container font-label text-label-sm">
              <MaterialIcon name="verified" className="text-body-md" />
              <span>{t.meat_badge}</span>
            </span>
            <h2 className="font-headline text-headline-md text-primary">{t.meat_title}</h2>
            <p className="font-body text-body-lg text-on-surface-variant">{t.meat_desc}</p>
            <div>
              <button
                type="button"
                onClick={() => navigate('catalogo', 'carnes')}
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>{t.meat_btn}</span>
                <MaterialIcon name="arrow_forward" className="text-title-md" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
