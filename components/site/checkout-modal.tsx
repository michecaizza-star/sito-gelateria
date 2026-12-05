"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CreditCard, Lock, MessageCircle, X } from "lucide-react";
import { useCart, isShippingComplete } from "@/lib/cart-context";
import { waLink, GIFT_PROFILE_EMAIL, ORDER_NOTIFICATION_EMAIL } from "@/lib/site-content";
import { PAYPAL_CLIENT_ID, NEXI_PAYMENT_LINK_URL, ORDER_LOG_WEBHOOK_URL } from "@/lib/payments-config";
import { loadComuni, extractProvince, type Comune } from "@/lib/comuni";
import { Combobox, type ComboboxOption } from "@/components/site/combobox";
import { useLocale } from "@/lib/i18n/locale-context";

interface GiftData {
  nome: string;
  cognome: string;
  eta: string;
  dove: string;
  racconto: string;
}

const EMPTY_GIFT: GiftData = { nome: "", cognome: "", eta: "", dove: "", racconto: "" };

declare global {
  interface Window {
    paypal?: {
      Buttons: (config: Record<string, unknown>) => { render: (el: HTMLElement) => void };
    };
  }
}

type Method = "gift" | "shipping" | "choose" | "paypal" | "done";

export function CheckoutModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLocale();
  const {
    items,
    subtotal,
    discountCode,
    discountAmount,
    shippingCost,
    totalPrice,
    note,
    shipping,
    updateShipping,
    clear,
  } = useCart();
  const [method, setMethod] = useState<Method>("gift");
  const [giftData, setGiftData] = useState<GiftData>(EMPTY_GIFT);
  const [cardError, setCardError] = useState<string | null>(null);
  const [shippingTouched, setShippingTouched] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [comuni, setComuni] = useState<Comune[]>([]);
  const paypalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || comuni.length > 0) return;
    let cancelled = false;
    loadComuni().then((data) => {
      if (!cancelled) setComuni(data);
    });
    return () => {
      cancelled = true;
    };
  }, [open, comuni.length]);

  const provinceOptions = useMemo<ComboboxOption[]>(
    () => extractProvince(comuni).map((p) => ({ label: `${p.nome} (${p.sigla})`, value: p.sigla })),
    [comuni]
  );
  const cityOptions = useMemo<ComboboxOption[]>(
    () => comuni.map((c) => ({ label: c.n, value: c.n })),
    [comuni]
  );
  const allCityOptions = useMemo<ComboboxOption[]>(
    () => comuni.map((c) => ({ label: `${c.n} (${c.s})`, value: c.n })),
    [comuni]
  );
  const capOptions = useMemo<ComboboxOption[]>(() => {
    const match = comuni.find((c) => c.n === shipping.citta);
    return (match?.c ?? []).map((cap) => ({ label: cap, value: cap }));
  }, [comuni, shipping.citta]);
  const provinciaDisplayValue =
    provinceOptions.find((p) => p.value === shipping.provincia)?.label ?? shipping.provincia;

  function handleSelectCity(option: ComboboxOption) {
    const match = comuni.find((c) => c.n === option.value);
    updateShipping({
      citta: option.value,
      provincia: match?.s ?? shipping.provincia,
      cap: match?.c.length === 1 ? match.c[0] : "",
    });
  }

  function handleSelectProvincia(option: ComboboxOption) {
    const match = comuni.find((c) => c.n === shipping.citta);
    const cityStillValid = match?.s === option.value;
    updateShipping({
      provincia: option.value,
      ...(cityStillValid ? {} : { citta: "", cap: "" }),
    });
  }

  function handleClose() {
    setMethod("gift");
    setGiftData(EMPTY_GIFT);
    setCardError(null);
    setShippingTouched(false);
    setAcceptedTerms(false);
    onClose();
  }

  function handleShippingSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setShippingTouched(true);
    if (isShippingComplete(shipping)) setMethod("choose");
  }

  function handleGiftFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMethod("shipping");
  }

  // Il profilo per il regalo viene inviato solo a ordine davvero
  // completato (WhatsApp inviato o pagamento PayPal confermato), non
  // appena si compila il form: altrimenti arriverebbe anche per ordini
  // mai portati a termine.
  const sendGiftProfileIfAny = useCallback(() => {
    const hasContent = Object.values(giftData).some((v) => v.trim());
    if (!hasContent) return;
    fetch(`https://formsubmit.co/ajax/${GIFT_PROFILE_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `Profilo cliente per regalo personalizzato — ${giftData.nome || ""}`,
        Nome: giftData.nome,
        Cognome: giftData.cognome,
        "Età": giftData.eta,
        "Dove vive": giftData.dove,
        "Qualcosa da condividere": giftData.racconto,
      }),
    }).catch(() => {
      // invio best-effort, non blocca il completamento dell'ordine
    });
  }, [giftData]);

  // Registro ordini su Google Sheet (vedi ORDER_LOG_WEBHOOK_URL): restituisce
  // il numero d'ordine assegnato dal foglio (progressivo, una riga = un
  // ordine), così lo stesso numero può comparire anche nell'email di
  // notifica. Se il webhook non è ancora configurato, non fa nulla.
  const logOrder = useCallback(
    async (paymentMethod: string, status: string): Promise<string | null> => {
      if (!ORDER_LOG_WEBHOOK_URL) return null;
      const fmt = (n: number) => n.toLocaleString("it-IT", { style: "currency", currency: "EUR" });
      const products = items
        .map(
          (i) =>
            `${i.name}${i.flavor ? " – " + i.flavor : ""}${i.size ? " (" + i.size + ")" : ""} x${i.quantity}`
        )
        .join("; ");
      try {
        const res = await fetch(ORDER_LOG_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            paymentMethod,
            status,
            products,
            subtotal: subtotal != null ? fmt(subtotal) : "n/d",
            discount: discountCode ? `${discountCode}: -${fmt(discountAmount)}` : "—",
            shipping: shippingCost === 0 ? "gratuita" : shippingCost != null ? fmt(shippingCost) : "n/d",
            total: totalPrice != null ? fmt(totalPrice) : "n/d",
            customer: `${shipping.nome} ${shipping.cognome}`.trim() || "n/d",
            phone: shipping.telefono || "n/d",
            address: isShippingComplete(shipping)
              ? `${shipping.indirizzo}, ${shipping.cap} ${shipping.citta} (${shipping.provincia})`
              : "n/d",
            deliveryInfo: shipping.infoConsegna || "—",
            note: note || "—",
          }),
        });
        const data = await res.json();
        return typeof data.orderNumber === "string" || typeof data.orderNumber === "number"
          ? String(data.orderNumber)
          : null;
      } catch {
        // registro best-effort, non blocca il completamento dell'ordine
        return null;
      }
    },
    [items, subtotal, discountCode, discountAmount, shippingCost, totalPrice, shipping, note]
  );

  // A differenza di un ordine su WhatsApp — che il cliente stesso invia
  // dal proprio telefono, quindi ti arriva già così — un pagamento
  // completato con PayPal (o Nexi, quando attivo) non avvisa altrimenti
  // nessuno: il riepilogo va spedito via email.
  const sendOrderNotification = useCallback(
    (paymentMethod: string, orderNumber: string | null) => {
      const fmt = (n: number) => n.toLocaleString("it-IT", { style: "currency", currency: "EUR" });
      const products = items
        .map(
          (i) =>
            `${i.name}${i.flavor ? " – " + i.flavor : ""}${i.size ? " (" + i.size + ")" : ""} x${i.quantity}`
        )
        .join("\n");
      const orderLabel = orderNumber ? `#${orderNumber}` : "";
      fetch(`https://formsubmit.co/ajax/${ORDER_NOTIFICATION_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Nuovo ordine MARÌ ${orderLabel} — ${paymentMethod}`.trim(),
          ...(orderNumber ? { "Numero ordine": orderNumber } : {}),
          "Metodo di pagamento": paymentMethod,
          Prodotti: products,
          Subtotale: subtotal != null ? fmt(subtotal) : "n/d",
          ...(discountCode ? { [`Codice ${discountCode}`]: `-${fmt(discountAmount)}` } : {}),
          Spedizione: shippingCost === 0 ? "gratuita" : shippingCost != null ? fmt(shippingCost) : "n/d",
          Totale: totalPrice != null ? fmt(totalPrice) : "n/d",
          Cliente: `${shipping.nome} ${shipping.cognome}`.trim() || "n/d",
          Telefono: shipping.telefono || "n/d",
          Indirizzo: isShippingComplete(shipping)
            ? `${shipping.indirizzo}, ${shipping.cap} ${shipping.citta} (${shipping.provincia})`
            : "n/d",
          "Info consegna": shipping.infoConsegna || "—",
          Note: note || "—",
        }),
      }).catch(() => {
        // invio best-effort, non blocca il completamento dell'ordine
      });
    },
    [items, subtotal, discountCode, discountAmount, shippingCost, totalPrice, shipping, note]
  );

  useEffect(() => {
    if (method !== "paypal" || !paypalRef.current || totalPrice == null) return;
    let cancelled = false;

    function render() {
      if (cancelled || !window.paypal || !paypalRef.current) return;
      paypalRef.current.innerHTML = "";
      window.paypal
        .Buttons({
          style: { color: "blue", shape: "pill", label: "pay" },
          createOrder: (_: unknown, actions: { order: { create: (o: unknown) => Promise<string> } }) =>
            actions.order.create({
              purchase_units: [
                { amount: { value: (totalPrice ?? 0).toFixed(2), currency_code: "EUR" } },
              ],
            }),
          onApprove: async (
            _: unknown,
            actions: { order: { capture: () => Promise<unknown> } }
          ) => {
            await actions.order.capture();
            const orderNumber = await logOrder("PayPal", "Pagato");
            sendOrderNotification("PayPal", orderNumber);
            sendGiftProfileIfAny();
            clear();
            setMethod("done");
          },
        })
        .render(paypalRef.current);
    }

    if (window.paypal) {
      render();
      return () => {
        cancelled = true;
      };
    }

    const scriptId = "paypal-sdk";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&currency=EUR`;
      script.addEventListener("load", render);
      document.body.appendChild(script);
    } else {
      script.addEventListener("load", render);
    }

    return () => {
      cancelled = true;
    };
  }, [method, totalPrice, clear, sendGiftProfileIfAny, sendOrderNotification, logOrder]);

  function handleCardCheckout() {
    setCardError(null);
    if (!NEXI_PAYMENT_LINK_URL) {
      setCardError(t.checkout.choose.cardTooltip);
      return;
    }
    window.open(NEXI_PAYMENT_LINK_URL, "_blank", "noopener,noreferrer");
  }

  function handleWhatsAppOrder() {
    const lines = items.map(
      (i) =>
        `• ${i.name}${i.flavor ? " – " + i.flavor : ""}${i.size ? " (" + i.size + ")" : ""} x${i.quantity}`
    );
    const fmt = (n: number) => n.toLocaleString("it-IT", { style: "currency", currency: "EUR" });
    const summary: string[] = [];
    if (subtotal != null) summary.push(`Subtotale: ${fmt(subtotal)}`);
    if (discountCode) summary.push(`Codice ${discountCode}: -${fmt(discountAmount)}`);
    if (shippingCost != null) {
      summary.push(`Spedizione: ${shippingCost === 0 ? "gratuita" : fmt(shippingCost)}`);
    }
    if (totalPrice != null) summary.push(`Totale: ${fmt(totalPrice)}`);
    const summaryBlock = summary.length ? `\n\n${summary.join("\n")}` : "";
    const shippingBlock = isShippingComplete(shipping)
      ? `\n\nSpedire a:\n${shipping.nome} ${shipping.cognome}\n${shipping.indirizzo}\n${shipping.cap} ${shipping.citta} (${shipping.provincia})\nTel: ${shipping.telefono}${shipping.infoConsegna.trim() ? `\nInfo consegna: ${shipping.infoConsegna.trim()}` : ""}`
      : "";
    const noteBlock = note.trim() ? `\n\nNote: ${note.trim()}` : "";
    const msg = `Ciao MARÌ! Vorrei ordinare:\n${lines.join("\n")}${summaryBlock}${shippingBlock}${noteBlock}\n\nTastalu 🍋`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    // Il popup WhatsApp deve aprirsi sincronamente sul click (altrimenti
    // il browser lo blocca): il salvataggio nel registro ordini parte
    // dopo, senza attenderlo, e non ritarda né blocca nulla per il cliente.
    logOrder("WhatsApp", "Da confermare");
    sendGiftProfileIfAny();
    clear();
    setMethod("done");
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[80] bg-notte/60"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 z-[90] w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] bg-avorio p-7 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label={t.checkout.closeAria}
              className="absolute right-5 top-5 text-testo/50 hover:text-notte"
            >
              <X className="h-5 w-5" />
            </button>

            {method === "gift" ? (
              <div className="max-h-[80vh] overflow-y-auto py-2 text-left">
                <p className="text-center font-display text-2xl italic text-notte">
                  {t.checkout.gift.title}
                </p>
                <p className="mx-auto mt-2 max-w-sm text-center text-xs leading-relaxed text-testo/60">
                  {t.checkout.gift.subtitle}
                </p>
                <form onSubmit={handleGiftFormSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs font-medium uppercase tracking-[0.1em] text-testo/50">
                        {t.checkout.gift.nameLabel}
                      </span>
                      <input
                        type="text"
                        value={giftData.nome}
                        onChange={(e) => setGiftData((prev) => ({ ...prev, nome: e.target.value }))}
                        className="mt-1.5 w-full border-b border-notte/20 bg-transparent py-1.5 text-sm text-notte outline-none focus:border-oro"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium uppercase tracking-[0.1em] text-testo/50">
                        {t.checkout.gift.surnameLabel}
                      </span>
                      <input
                        type="text"
                        value={giftData.cognome}
                        onChange={(e) => setGiftData((prev) => ({ ...prev, cognome: e.target.value }))}
                        className="mt-1.5 w-full border-b border-notte/20 bg-transparent py-1.5 text-sm text-notte outline-none focus:border-oro"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium uppercase tracking-[0.1em] text-testo/50">
                        {t.checkout.gift.ageLabel}
                      </span>
                      <input
                        type="number"
                        value={giftData.eta}
                        onChange={(e) => setGiftData((prev) => ({ ...prev, eta: e.target.value }))}
                        min={0}
                        max={120}
                        className="mt-1.5 w-full border-b border-notte/20 bg-transparent py-1.5 text-sm text-notte outline-none focus:border-oro"
                      />
                    </label>
                    <Combobox
                      label={t.checkout.gift.whereLabel}
                      options={allCityOptions}
                      value={giftData.dove}
                      onSelect={(o) => setGiftData((prev) => ({ ...prev, dove: o.value }))}
                      placeholder={comuni.length ? t.checkout.comboboxTypePlaceholder : t.checkout.comboboxLoading}
                      disabled={comuni.length === 0}
                    />
                  </div>
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-[0.1em] text-testo/50">
                      {t.checkout.gift.tellUsLabel}
                    </span>
                    <textarea
                      value={giftData.racconto}
                      onChange={(e) => setGiftData((prev) => ({ ...prev, racconto: e.target.value }))}
                      rows={3}
                      className="mt-1.5 w-full resize-none border-b border-notte/20 bg-transparent py-1.5 text-sm text-notte outline-none focus:border-oro"
                    />
                  </label>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="rounded-full bg-pistacchio px-5 py-2.5 text-xs font-semibold text-notte transition-colors hover:opacity-90"
                    >
                      {t.checkout.gift.continueButton}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMethod("shipping")}
                      className="text-xs text-testo/50 underline"
                    >
                      {t.checkout.gift.skipButton}
                    </button>
                  </div>
                </form>
              </div>
            ) : method === "shipping" ? (
              <div className="max-h-[80vh] overflow-y-auto py-2 text-left">
                <p className="text-center font-display text-2xl italic text-notte">
                  {t.checkout.shipping.title}
                </p>
                <p className="mx-auto mt-2 max-w-sm text-center text-xs leading-relaxed text-testo/60">
                  {t.checkout.shipping.subtitle}
                </p>
                <form onSubmit={handleShippingSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs font-medium uppercase tracking-[0.1em] text-testo/50">
                        {t.checkout.shipping.nameLabel}
                      </span>
                      <input
                        type="text"
                        value={shipping.nome}
                        onChange={(e) => updateShipping({ nome: e.target.value })}
                        required
                        className="mt-1.5 w-full border-b border-notte/20 bg-transparent py-1.5 text-sm text-notte outline-none focus:border-oro"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium uppercase tracking-[0.1em] text-testo/50">
                        {t.checkout.shipping.surnameLabel}
                      </span>
                      <input
                        type="text"
                        value={shipping.cognome}
                        onChange={(e) => updateShipping({ cognome: e.target.value })}
                        required
                        className="mt-1.5 w-full border-b border-notte/20 bg-transparent py-1.5 text-sm text-notte outline-none focus:border-oro"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-[0.1em] text-testo/50">
                      {t.checkout.shipping.phoneLabel}
                    </span>
                    <input
                      type="tel"
                      value={shipping.telefono}
                      onChange={(e) => updateShipping({ telefono: e.target.value })}
                      required
                      className="mt-1.5 w-full border-b border-notte/20 bg-transparent py-1.5 text-sm text-notte outline-none focus:border-oro"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-[0.1em] text-testo/50">
                      {t.checkout.shipping.addressLabel}
                    </span>
                    <input
                      type="text"
                      value={shipping.indirizzo}
                      onChange={(e) => updateShipping({ indirizzo: e.target.value })}
                      required
                      className="mt-1.5 w-full border-b border-notte/20 bg-transparent py-1.5 text-sm text-notte outline-none focus:border-oro"
                    />
                  </label>
                  <Combobox
                    label={t.checkout.shipping.cityLabel}
                    options={cityOptions}
                    value={shipping.citta}
                    onSelect={handleSelectCity}
                    placeholder={comuni.length ? t.checkout.comboboxTypePlaceholder : t.checkout.comboboxLoading}
                    disabled={comuni.length === 0}
                    required
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Combobox
                      label={t.checkout.shipping.provinceLabel}
                      options={provinceOptions}
                      value={provinciaDisplayValue}
                      onSelect={handleSelectProvincia}
                      placeholder={comuni.length ? t.checkout.comboboxTypePlaceholder : t.checkout.comboboxLoading}
                      disabled={comuni.length === 0}
                      required
                    />
                    <Combobox
                      label={t.checkout.shipping.capLabel}
                      options={capOptions}
                      value={shipping.cap}
                      onSelect={(o) => updateShipping({ cap: o.value })}
                      placeholder={t.checkout.comboboxTypePlaceholder}
                      disabled={capOptions.length === 0}
                      disabledHint={t.checkout.shipping.capDisabledHint}
                      required
                    />
                  </div>
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-[0.1em] text-testo/50">
                      {t.checkout.shipping.deliveryInfoLabel}
                    </span>
                    <textarea
                      value={shipping.infoConsegna}
                      onChange={(e) => updateShipping({ infoConsegna: e.target.value })}
                      rows={2}
                      placeholder={t.checkout.shipping.deliveryInfoPlaceholder}
                      className="mt-1.5 w-full resize-none border-b border-notte/20 bg-transparent py-1.5 text-sm text-notte outline-none focus:border-oro"
                    />
                  </label>

                  {shippingTouched && !isShippingComplete(shipping) && (
                    <p className="text-xs text-melograno">
                      {t.checkout.shipping.incompleteError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-notte py-3 text-sm font-semibold text-avorio transition-colors hover:bg-mari"
                  >
                    {t.checkout.shipping.continueButton}
                  </button>
                </form>
              </div>
            ) : method === "done" ? (
              <div className="py-6 text-center">
                <p className="font-display text-3xl italic text-notte">{t.checkout.done.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-testo/70">
                  {t.checkout.done.body}
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-6 rounded-full bg-notte px-6 py-3 text-sm font-medium text-avorio"
                >
                  {t.checkout.done.closeButton}
                </button>
              </div>
            ) : (
              <>
                <p className="font-display text-2xl italic text-notte">
                  {t.checkout.choose.title}
                </p>
                <p className="mt-2 text-sm text-testo/60">
                  {t.checkout.choose.totalLabel}{" "}
                  <span className="font-medium text-notte">
                    {totalPrice == null
                      ? t.checkout.choose.totalTBD
                      : totalPrice.toLocaleString("it-IT", {
                          style: "currency",
                          currency: "EUR",
                        })}
                  </span>
                </p>

                {method === "choose" && (
                  <div className="mt-6 space-y-3">
                    <label className="flex items-start gap-2.5 text-xs text-testo/70">
                      <input
                        type="checkbox"
                        checked={acceptedTerms}
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-notte"
                      />
                      <span>
                        {t.checkout.choose.termsPrefix}{" "}
                        <a
                          href="/termini-vendita"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-oro underline-offset-4"
                        >
                          {t.checkout.choose.termsLink}
                        </a>{" "}
                        {t.checkout.choose.termsAnd}{" "}
                        <a
                          href="/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-oro underline-offset-4"
                        >
                          {t.checkout.choose.privacyLink}
                        </a>
                        .
                      </span>
                    </label>

                    <button
                      type="button"
                      onClick={handleWhatsAppOrder}
                      disabled={!acceptedTerms}
                      className="flex w-full items-center justify-center gap-2.5 rounded-full bg-pistacchio py-3.5 text-sm font-semibold text-notte transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.checkout.choose.whatsappButton}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMethod("paypal")}
                      disabled={totalPrice == null || !acceptedTerms}
                      className="flex w-full items-center justify-center gap-2.5 rounded-full border border-notte/20 py-3.5 text-sm font-semibold text-notte transition-colors hover:border-notte disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {t.checkout.choose.paypalButton}
                    </button>
                    <button
                      type="button"
                      onClick={handleCardCheckout}
                      disabled={!acceptedTerms || !NEXI_PAYMENT_LINK_URL}
                      title={
                        NEXI_PAYMENT_LINK_URL
                          ? undefined
                          : t.checkout.choose.cardTooltip
                      }
                      className="flex w-full items-center justify-center gap-2.5 rounded-full border border-notte/20 py-3.5 text-sm font-semibold text-notte transition-colors hover:border-notte disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <CreditCard className="h-4 w-4" />
                      {NEXI_PAYMENT_LINK_URL
                        ? t.checkout.choose.cardButtonActive
                        : t.checkout.choose.cardButtonInactive}
                      <Lock className="h-3.5 w-3.5 text-testo/40" />
                    </button>
                    {totalPrice == null && (
                      <p className="text-center text-xs text-testo/50">
                        {t.checkout.choose.onlinePaymentNote}
                      </p>
                    )}
                    {cardError && (
                      <p className="text-center text-xs text-melograno">{cardError}</p>
                    )}
                  </div>
                )}

                {method === "paypal" && (
                  <div className="mt-6">
                    <div ref={paypalRef} />
                    <button
                      type="button"
                      onClick={() => setMethod("choose")}
                      className="mt-4 text-xs text-testo/50 underline"
                    >
                      {t.checkout.choose.backButton}
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
