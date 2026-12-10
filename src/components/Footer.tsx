import { STORE_LINKS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MaterialIcon } from './MaterialIcon';

export function Footer() {
  const { t } = useStore();

  return (
    <>
      <footer className="bg-primary text-on-primary mt-auto">
        <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-lg py-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-headline text-title-lg text-on-primary text-balance">
              ALONSO · Frutas y Verduras #3
            </p>
            <p className="font-body text-body-md text-primary-container">{t.footer_slogan}</p>
            <p className="font-body text-body-sm text-primary-container">{t.footer_loc}</p>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-label text-label-lg text-on-primary mb-1">{t.footer_hours_h}</h3>
            <p className="font-body text-body-sm text-primary-container">{t.footer_hours_1}</p>
            <p className="font-body text-body-sm text-primary-container">{t.footer_hours_2}</p>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-label text-label-lg text-on-primary mb-1">
              {t.footer_contact_h}
            </h3>
            <a
              href={STORE_LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-primary-container hover:text-on-primary underline underline-offset-4"
            >
              {t.footer_maps}
            </a>
            <a
              href={STORE_LINKS.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-primary-container hover:text-on-primary underline underline-offset-4"
            >
              WhatsApp: +506 8488 9444
            </a>
            <a
              href={STORE_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-primary-container hover:text-on-primary underline underline-offset-4"
            >
              Instagram: @frutasyverdurasalonso3
            </a>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-label text-label-lg text-on-primary mb-1">{t.footer_pay_h}</h3>
            <p className="font-body text-body-sm text-primary-container">{t.footer_pay_list}</p>
          </div>
        </div>
      </footer>

      <a
        href={STORE_LINKS.whatsappBase}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp +506 8488 9444"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-gutter-sm min-h-[52px] px-gutter-md py-3 rounded-full bg-whatsapp-green text-on-whatsapp-green font-label text-label-md shadow-lg hover:opacity-95 transition-opacity duration-state-change"
      >
        <MaterialIcon name="chat" className="text-title-lg" />
        <span className="hidden sm:inline tabular-nums">+506 8488 9444</span>
      </a>
    </>
  );
}
