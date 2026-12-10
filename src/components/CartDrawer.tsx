import React, { useEffect, useState } from 'react';
import { formatCRC, STORE_LINKS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MaterialIcon } from './MaterialIcon';

export function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cart,
    cartTotal,
    updateCartQty,
    clearCart,
    lang,
    t,
    navigate,
  } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState<'pickup' | 'delivery'>('pickup');
  const [address, setAddress] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [payment, setPayment] = useState('Efectivo');
  const [comments, setComments] = useState('');
  const [preparedOrderText, setPreparedOrderText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isEn = lang === 'en';

  useEffect(() => {
    if (!isCartOpen) {
      setPreparedOrderText(null);
      setCopied(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const handleBrowseCatalog = () => {
    closeCart();
    navigate('catalogo');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart.length) return;

    const lines = [
      'Hola Alonso Frutas y Verduras #3, quiero hacer este pedido:',
      `Nombre: ${name.trim()}`,
      `Teléfono: ${phone.trim()}`,
      `Modalidad: ${mode === 'delivery' ? 'Delivery' : 'Retiro en el local'}`,
      mode === 'delivery' && address.trim() ? `Dirección: ${address.trim()}` : null,
      preferredTime.trim() ? `Hora preferida: ${preferredTime.trim()}` : null,
      `Pago: ${payment}`,
      '',
      'Productos:',
      ...cart.map((item) => `- ${item.qty}x ${item.name} (${formatCRC(item.price * item.qty)})`),
      '',
      `Total estimado: ${formatCRC(cartTotal)}`,
      comments.trim() ? `Comentarios: ${comments.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedOrderText(lines);
    setCopied(false);
  };

  const handleCopyOrder = async () => {
    if (!preparedOrderText) return;
    try {
      await navigator.clipboard.writeText(preparedOrderText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const whatsappOrderUrl = preparedOrderText
    ? `${STORE_LINKS.whatsappBase}?text=${encodeURIComponent(preparedOrderText)}`
    : STORE_LINKS.whatsappBase;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-on-surface/50"
      onClick={closeCart}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="h-full w-full md:max-w-md bg-surface-container-lowest text-on-surface shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-outline-variant shrink-0">
          <h2 id="cart-drawer-title" className="font-headline text-headline-sm text-primary">
            {t.cart_title}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label={isEn ? 'Close cart' : 'Cerrar carrito'}
            className="w-11 h-11 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container inline-flex items-center justify-center cursor-pointer"
          >
            <MaterialIcon name="close" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-lg">
          {cart.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-gutter-md py-12">
              <div className="w-16 h-16 rounded-full bg-fresh-container text-on-fresh-container flex items-center justify-center">
                <MaterialIcon name="shopping_basket" className="text-headline-md" />
              </div>
              <p className="font-body text-body-lg text-on-surface-variant max-w-xs">
                {t.cart_empty}
              </p>
              <button
                type="button"
                onClick={handleBrowseCatalog}
                className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-2.5 rounded-md bg-tomato-red text-on-tomato-red font-label text-label-lg cursor-pointer"
              >
                {t.cart_browse}
              </button>
            </div>
          ) : preparedOrderText ? (
            <div className="flex flex-col gap-gutter-md">
              <div className="p-gutter-md rounded-lg bg-fresh-container text-on-fresh-container flex items-start gap-gutter-sm">
                <MaterialIcon name="check_circle" className="text-title-lg shrink-0 mt-0.5" />
                <div>
                  <p className="font-title text-title-md">
                    {isEn ? 'Your order is ready to send!' : '¡Su pedido está listo para enviar!'}
                  </p>
                  <p className="font-body text-body-sm mt-0.5">
                    {isEn
                      ? 'Tap the button below to open WhatsApp with your itemized list.'
                      : 'Toque el botón de abajo para abrir WhatsApp con su lista completa.'}
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap font-body text-body-sm bg-surface-container-low border border-outline-variant rounded-md p-gutter-md text-on-surface">
                {preparedOrderText}
              </pre>

              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-gutter-lg py-3 rounded-md bg-whatsapp-green text-on-whatsapp-green font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm shadow-sm hover:opacity-90"
              >
                <MaterialIcon name="chat" className="text-title-lg" />
                <span>{isEn ? 'Open in WhatsApp' : 'Enviar pedido por WhatsApp'}</span>
              </a>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleCopyOrder}
                  className="min-h-[44px] px-gutter-md py-2 rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-md hover:bg-surface-container-low inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MaterialIcon name="content_copy" className="text-body-md" />
                  <span>
                    {copied
                      ? isEn
                        ? 'Copied'
                        : 'Copiado'
                      : isEn
                        ? 'Copy message'
                        : 'Copiar mensaje'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreparedOrderText(null)}
                  className="min-h-[44px] px-gutter-md py-2 rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-md hover:bg-surface-container-low cursor-pointer"
                >
                  {isEn ? 'Edit details' : 'Editar datos'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setPreparedOrderText(null);
                }}
                className="font-label text-label-sm text-on-surface-variant hover:text-tomato-red underline underline-offset-4 self-center cursor-pointer"
              >
                {isEn ? 'Clear cart' : 'Vaciar carrito'}
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-gutter-sm py-3 border-b border-outline-variant"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-title-md text-on-surface truncate">
                        {isEn ? item.nameEn || item.name : item.name}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {formatCRC(item.price)} · {isEn ? item.unitEn || item.unit : item.unit}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, -1)}
                        aria-label={isEn ? 'Decrease quantity' : 'Disminuir cantidad'}
                        className="w-9 h-9 rounded-full bg-surface-container-low text-on-surface font-label text-label-lg flex items-center justify-center hover:bg-surface-container cursor-pointer"
                      >
                        –
                      </button>
                      <span className="w-6 text-center font-label text-label-md tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, 1)}
                        aria-label={isEn ? 'Increase quantity' : 'Aumentar cantidad'}
                        className="w-9 h-9 rounded-full bg-surface-container-low text-on-surface font-label text-label-lg flex items-center justify-center hover:bg-surface-container cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-title text-title-md text-primary tabular-nums w-20 text-right shrink-0">
                      {formatCRC(item.price * item.qty)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between py-2.5 bg-surface-container-low px-gutter-md rounded-md">
                <span className="font-title text-title-lg text-on-surface">
                  {isEn ? 'Estimated total' : 'Total estimado'}
                </span>
                <span className="font-headline text-headline-sm text-primary tabular-nums">
                  {formatCRC(cartTotal)}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                <div>
                  <label htmlFor="co-name" className="block font-label text-label-md text-on-surface mb-1">
                    {isEn ? 'Name' : 'Nombre'}
                  </label>
                  <input
                    id="co-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isEn ? 'Your full name' : 'Su nombre completo'}
                    className="w-full px-3 rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md min-h-[44px] focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="co-phone" className="block font-label text-label-md text-on-surface mb-1">
                    {isEn ? 'Phone' : 'Teléfono'}
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+506 8888 8888"
                    className="w-full px-3 rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md min-h-[44px] focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <span className="block font-label text-label-md text-on-surface mb-1">
                    {isEn ? 'Delivery option' : 'Entrega'}
                  </span>
                  <div className="grid grid-cols-2 gap-gutter-sm">
                    <label className="flex items-center gap-2 p-2.5 rounded-md border border-outline-variant cursor-pointer">
                      <input
                        type="radio"
                        name="co-mode"
                        value="pickup"
                        checked={mode === 'pickup'}
                        onChange={() => setMode('pickup')}
                        className="accent-primary"
                      />
                      <span className="font-label text-label-sm">
                        {isEn ? 'Store pickup' : 'Retiro en el local'}
                      </span>
                    </label>
                    <label className="flex items-center gap-2 p-2.5 rounded-md border border-outline-variant cursor-pointer">
                      <input
                        type="radio"
                        name="co-mode"
                        value="delivery"
                        checked={mode === 'delivery'}
                        onChange={() => setMode('delivery')}
                        className="accent-primary"
                      />
                      <span className="font-label text-label-sm">Delivery</span>
                    </label>
                  </div>
                </div>

                {mode === 'delivery' && (
                  <div>
                    <label
                      htmlFor="co-address"
                      className="block font-label text-label-md text-on-surface mb-1"
                    >
                      {isEn ? 'Address / directions in Nosara' : 'Dirección / señas en Nosara'}
                    </label>
                    <input
                      id="co-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={
                        isEn
                          ? 'Neighborhood, house color, landmarks'
                          : 'Barrio, color de casa, referencias'
                      }
                      className="w-full px-3 rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md min-h-[44px] focus:outline-none focus:border-primary"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="co-time" className="block font-label text-label-md text-on-surface mb-1">
                    {isEn ? 'Preferred time' : 'Hora preferida'}
                  </label>
                  <input
                    id="co-time"
                    type="text"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    placeholder={isEn ? 'e.g. Today 3:00 pm' : 'Ej. Hoy 3:00 pm'}
                    className="w-full px-3 rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md min-h-[44px] focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="co-payment"
                    className="block font-label text-label-md text-on-surface mb-1"
                  >
                    {isEn ? 'Payment method' : 'Método de pago'}
                  </label>
                  <select
                    id="co-payment"
                    value={payment}
                    onChange={(e) => setPayment(e.target.value)}
                    className="w-full px-3 rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md min-h-[44px] focus:outline-none focus:border-primary"
                  >
                    <option value="Efectivo">{isEn ? 'Cash' : 'Efectivo'}</option>
                    <option value="SINPE Móvil">SINPE Móvil</option>
                    <option value="Tarjeta">{isEn ? 'Card' : 'Tarjeta'}</option>
                  </select>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    {isEn ? 'Payment is coordinated via WhatsApp.' : 'El pago se coordina por WhatsApp.'}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="co-comments"
                    className="block font-label text-label-md text-on-surface mb-1"
                  >
                    {isEn ? 'Comments' : 'Comentarios'}
                  </label>
                  <textarea
                    id="co-comments"
                    rows={2}
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder={
                      isEn ? 'Ripeness preference, notes...' : 'Si prefiere fruta madura o pintona...'
                    }
                    className="w-full p-3 rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none focus:border-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-gutter-lg py-3 rounded-md bg-whatsapp-green text-on-whatsapp-green font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm shadow-sm hover:opacity-90 cursor-pointer"
                >
                  <MaterialIcon name="chat" className="text-title-lg" />
                  <span>
                    {isEn ? 'Send order on WhatsApp' : 'Enviar pedido por WhatsApp'}
                  </span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
