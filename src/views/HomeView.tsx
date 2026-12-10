import { STORE_IMAGES, STORE_LINKS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';

export function HomeView() {
  const { t, lang, navigate } = useStore();

  return (
    <main className="flex-1">
      {/* HERO SECTION */}
      <section className="relative bg-on-surface overflow-hidden">
        <ResilientImage
          src={STORE_IMAGES.heroWatermelon}
          alt={
            lang === 'en'
              ? 'Fresh red and yellow watermelon at Alonso Frutas y Verduras #3'
              : 'Sandía roja y amarilla fresca en Alonso Frutas y Verduras #3'
          }
          className="w-full h-[500px] md:h-[580px] object-cover object-center"
        />
        <div className="absolute inset-0 bg-on-surface/55" />
        <div className="absolute inset-0 max-w-7xl mx-auto px-page-margin sm:px-gutter-lg flex items-center">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-1.5 rounded-full bg-fresh-container text-on-fresh-container font-label text-label-sm">
              <MaterialIcon name="eco" className="text-body-md" />
              <span>{t.hero_badge}</span>
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-surface-container-lowest text-balance">
              {t.hero_title}
            </h1>
            <p className="font-body text-body-lg text-surface text-pretty max-w-prose">
              {t.hero_subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => navigate('productos')}
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md bg-tomato-red text-on-tomato-red font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-state-change cursor-pointer"
              >
                <span>{t.hero_cta_products}</span>
                <MaterialIcon name="arrow_forward" className="text-title-md" />
              </button>
              <a
                href={STORE_LINKS.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md bg-whatsapp-green text-on-whatsapp-green font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-state-change"
              >
                <MaterialIcon name="chat" className="text-title-lg" />
                <span>{t.hero_cta_whatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-outline-variant shadow-md bg-wood-container p-2">
              <ResilientImage
                src={STORE_IMAGES.woodenDisplay}
                alt={
                  lang === 'en'
                    ? 'Display of watermelons, pineapples, and onions on wooden tables at Alonso #3'
                    : 'Exhibición de sandías, piñas y cebollas en mesas de madera en Alonso #3'
                }
                className="w-full h-80 md:h-[420px] object-cover rounded-lg"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-whatsapp-green uppercase tracking-wider">
              {t.about_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              {t.about_title}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              {t.about_p1}
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              {t.about_p2}
            </p>
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-wood-container text-on-wood-container font-label text-label-sm">
                <MaterialIcon name="storefront" className="text-body-md" />
                <span>{t.about_chip_1}</span>
              </span>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-fresh-container text-on-fresh-container font-label text-label-sm">
                <MaterialIcon name="verified" className="text-body-md" />
                <span>{t.about_chip_2}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* QUÉ OFRECEMOS */}
      <section className="bg-surface-container-low py-section border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              {t.offer_title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">{t.offer_sub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-gutter-lg items-stretch">
            <article className="lg:col-span-2 bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm h-full">
              <div className="w-12 h-12 rounded-md bg-fresh-container text-on-fresh-container flex items-center justify-center">
                <MaterialIcon name="nutrition" />
              </div>
              <h3 className="font-title text-title-lg text-on-surface">{t.offer_1_t}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{t.offer_1_d}</p>
            </article>

            <article className="lg:col-span-2 bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm h-full">
              <div className="w-12 h-12 rounded-md bg-tomato-container text-on-tomato-container flex items-center justify-center">
                <MaterialIcon name="shopping_basket" />
              </div>
              <h3 className="font-title text-title-lg text-on-surface">{t.offer_2_t}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{t.offer_2_d}</p>
            </article>

            <article className="lg:col-span-2 bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm h-full">
              <div className="w-12 h-12 rounded-md bg-wood-container text-on-wood-container flex items-center justify-center">
                <MaterialIcon name="kitchen" />
              </div>
              <h3 className="font-title text-title-lg text-on-surface">{t.offer_3_t}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{t.offer_3_d}</p>
            </article>

            <article className="lg:col-span-3 bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm h-full">
              <div className="w-12 h-12 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center">
                <MaterialIcon name="local_shipping" />
              </div>
              <h3 className="font-title text-title-lg text-on-surface">{t.offer_4_t}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{t.offer_4_d}</p>
            </article>

            <article className="sm:col-span-2 lg:col-span-3 bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm h-full">
              <div className="w-12 h-12 rounded-md bg-wood-container text-on-wood-container flex items-center justify-center">
                <MaterialIcon name="inventory_2" />
              </div>
              <h3 className="font-title text-title-lg text-on-surface">{t.offer_5_t}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{t.offer_5_d}</p>
            </article>
          </div>
        </div>
      </section>

      {/* POR QUÉ ELEGIRNOS */}
      <section className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg py-section">
        <div className="flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              {t.why_title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">{t.why_sub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <MaterialIcon name="spa" className="text-leaf-green text-headline-md" />
              <h3 className="font-title text-title-md text-on-surface">{t.why_1_t}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{t.why_1_d}</p>
            </div>
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <MaterialIcon name="handshake" className="text-warm-wood text-headline-md" />
              <h3 className="font-title text-title-md text-on-surface">{t.why_2_t}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{t.why_2_d}</p>
            </div>
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <MaterialIcon name="sell" className="text-tomato-red text-headline-md" />
              <h3 className="font-title text-title-md text-on-surface">{t.why_3_t}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{t.why_3_d}</p>
            </div>
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <MaterialIcon name="chat" className="text-whatsapp-green text-headline-md" />
              <h3 className="font-title text-title-md text-on-surface">{t.why_4_t}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{t.why_4_d}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CÓMO PEDIR (3 STEPS) */}
      <section className="bg-wood-container py-section border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-wood-container">
              {t.steps_title}
            </h2>
            <p className="font-body text-body-md text-on-wood-container">{t.steps_sub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary font-label text-label-lg tabular-nums">
                1
              </span>
              <h3 className="font-title text-title-lg text-on-surface">{t.step_1_t}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{t.step_1_d}</p>
            </div>
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-whatsapp-green text-on-whatsapp-green font-label text-label-lg tabular-nums">
                2
              </span>
              <h3 className="font-title text-title-lg text-on-surface">{t.step_2_t}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{t.step_2_d}</p>
            </div>
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-tomato-red text-on-tomato-red font-label text-label-lg tabular-nums">
                3
              </span>
              <h3 className="font-title text-title-lg text-on-surface">{t.step_3_t}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{t.step_3_d}</p>
            </div>
          </div>
        </div>
      </section>

      {/* HORARIO & DÓNDE ESTAMOS */}
      <section className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg py-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <MaterialIcon name="schedule" className="text-primary text-headline-md" />
                <h2 className="font-headline text-headline-md text-primary">{t.hours_title}</h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">{t.hours_desc}</p>
              <div className="divide-y divide-outline-variant border-y border-outline-variant">
                <div className="py-gutter-md flex items-center justify-between gap-gutter-md">
                  <span className="font-title text-title-md text-on-surface">
                    {t.hours_wk_label}
                  </span>
                  <span className="font-title text-title-md text-primary tabular-nums">
                    8:00 am – 7:30 pm
                  </span>
                </div>
                <div className="py-gutter-md flex items-center justify-between gap-gutter-md">
                  <span className="font-title text-title-md text-on-surface">
                    {t.hours_sun_label}
                  </span>
                  <span className="font-title text-title-md text-primary tabular-nums">
                    8:00 am – 6:00 pm
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-lg p-gutter-md flex items-center gap-gutter-md">
              <MaterialIcon name="payments" className="text-leaf-green text-headline-sm" />
              <div>
                <p className="font-label text-label-md text-on-surface">{t.hours_pay_title}</p>
                <p className="font-body text-body-sm text-on-surface-variant">{t.hours_pay_list}</p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-sm flex flex-col justify-between">
            <ResilientImage
              src={STORE_IMAGES.storefrontTruck}
              alt={
                lang === 'en'
                  ? 'Alonso Frutas y Verduras #3 storefront and delivery truck'
                  : 'Fachada de Alonso Frutas y Verduras #3 y camión de reparto'
              }
              className="w-full h-56 object-cover"
              fallbackIcon="location_on"
            />
            <div className="p-gutter-xl flex flex-col gap-gutter-md flex-1 justify-between">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <MaterialIcon name="location_on" className="text-tomato-red text-headline-sm" />
                  <h2 className="font-headline text-headline-md text-primary">
                    {t.location_title}
                  </h2>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">{t.location_desc}</p>
              </div>
              <a
                href={STORE_LINKS.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md bg-primary text-on-primary font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-state-change self-start"
              >
                <MaterialIcon name="directions" className="text-title-md" />
                <span>{t.location_btn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* COMUNIDAD ALONSO */}
      <section className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg pb-section">
        <div className="bg-royal-purple text-on-royal-purple rounded-xl p-gutter-xl md:p-12 shadow-md flex flex-col md:flex-row items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-gutter-xs self-center md:self-start px-3 py-1 rounded-full bg-surface-container-lowest text-royal-purple font-label text-label-sm">
              <MaterialIcon name="groups" className="text-body-md" />
              <span>{t.comm_badge}</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-royal-purple text-balance">
              {t.comm_title}
            </h2>
            <p className="font-body text-body-md text-primary-container">{t.comm_desc}</p>
          </div>

          <a
            href={STORE_LINKS.whatsappCommunity}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex flex-col items-center gap-gutter-sm bg-surface-container-lowest text-on-surface p-gutter-md rounded-lg shadow-sm shrink-0 hover:opacity-95 transition-opacity"
          >
            <svg
              width="128"
              height="128"
              viewBox="0 0 128 128"
              fill="none"
              aria-label={
                lang === 'en'
                  ? 'Alonso Community WhatsApp QR code'
                  : 'Código QR grupo WhatsApp Comunidad Alonso'
              }
              className="rounded-sm"
            >
              <rect width="128" height="128" fill="#FFFFFF" />
              <rect x="12" y="12" width="36" height="36" rx="4" stroke="#4B2A8C" strokeWidth="6" />
              <rect x="24" y="24" width="12" height="12" fill="#4B2A8C" />
              <rect x="80" y="12" width="36" height="36" rx="4" stroke="#4B2A8C" strokeWidth="6" />
              <rect x="92" y="24" width="12" height="12" fill="#4B2A8C" />
              <rect x="12" y="80" width="36" height="36" rx="4" stroke="#4B2A8C" strokeWidth="6" />
              <rect x="24" y="92" width="12" height="12" fill="#4B2A8C" />
              <rect x="58" y="16" width="10" height="10" fill="#1F3A8A" />
              <rect x="58" y="34" width="10" height="10" fill="#1F3A8A" />
              <rect x="16" y="58" width="10" height="10" fill="#1F3A8A" />
              <rect x="34" y="58" width="10" height="10" fill="#1F3A8A" />
              <rect x="56" y="56" width="16" height="16" rx="3" fill="#3E8E41" />
              <rect x="82" y="58" width="10" height="10" fill="#1F3A8A" />
              <rect x="102" y="58" width="10" height="10" fill="#1F3A8A" />
              <rect x="58" y="82" width="10" height="10" fill="#1F3A8A" />
              <rect x="82" y="82" width="12" height="12" fill="#1F3A8A" />
              <rect x="102" y="82" width="12" height="12" fill="#1F3A8A" />
              <rect x="82" y="102" width="12" height="12" fill="#1F3A8A" />
              <rect x="102" y="102" width="12" height="12" fill="#1F3A8A" />
            </svg>
            <span className="font-label text-label-sm text-primary">{t.comm_qr_caption}</span>
          </a>

          <a
            href={STORE_LINKS.whatsappCommunity}
            target="_blank"
            rel="noopener noreferrer"
            className="flex md:hidden items-center justify-center gap-gutter-sm w-full min-h-[48px] px-gutter-lg py-3 rounded-md bg-whatsapp-green text-on-whatsapp-green font-label text-label-lg shadow-sm"
          >
            <MaterialIcon name="chat" className="text-title-lg" />
            <span>{t.comm_mobile_btn}</span>
          </a>
        </div>
      </section>
    </main>
  );
}
