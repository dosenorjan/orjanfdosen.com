// Språkstøtte for donasjoner.html (norsk, engelsk, tysk).
// Bruker samme språkvalg som forsiden (lagret i nettleseren). Norsk står i selve siden.
(function () {
  const SPRAK = ["no", "en", "de"];
  let LANG = "no";
  try {
    const p = new URLSearchParams(location.search).get("lang");
    const s = localStorage.getItem("lang");
    LANG = SPRAK.includes(p) ? p : SPRAK.includes(s) ? s : "no";
  } catch (e) {}

  const NO = {
    takk_h: "Tusen takk for donasjonen!",
    takk_p: "Betalingen er gjennomført. Ditt bidrag betyr mye for kommende kunstprosjekter. Takk for at du er en del av reisen.",
    avbrutt_h: "Betalingen ble avbrutt",
    avbrutt_p: "Ingen betaling ble fullført. Du er hjertelig velkommen til å prøve igjen når det passer.",
    vent: "Vennligst vent …",
    feil_start: "Betalingen kunne ikke startes.",
    feil_generell: "Noe gikk galt. Prøv igjen senere."
  };

  const T = {
    en: {
      title: "Donations – Ørjan F. Døsen",
      back: "← Back",
      heading: "Donations",
      aria: "Donation amount in Norwegian kroner",
      currency: "NOK",
      hint: "Enter the amount you wish to give. Minimum 50 kroner (NOK).",
      once: "One time", monthly: "Monthly", yearly: "Yearly",
      name: "Name", email: "Email address", submit: "Donate",
      copy: [
        "As an independent painter, donations to future projects mean a great deal.",
        "The contributions go to exhibitions, book production and artistic expeditions.",
        "Become part of the journey."
      ],
      takk_h: "Thank you for your donation!",
      takk_p: "The payment has been completed. Your contribution means a great deal for upcoming art projects. Thank you for being part of the journey.",
      avbrutt_h: "The payment was cancelled",
      avbrutt_p: "No payment was completed. You are warmly welcome to try again whenever it suits you.",
      vent: "Please wait …",
      feil_start: "The payment could not be started.",
      feil_generell: "Something went wrong. Please try again later."
    },
    de: {
      title: "Spenden – Ørjan F. Døsen",
      back: "← Zurück",
      heading: "Spenden",
      aria: "Spendenbetrag in norwegischen Kronen",
      currency: "NOK",
      hint: "Geben Sie den gewünschten Betrag ein. Mindestens 50 Kronen (NOK).",
      once: "Einmalig", monthly: "Monatlich", yearly: "Jährlich",
      name: "Name", email: "E-Mail-Adresse", submit: "Spenden",
      copy: [
        "Als unabhängiger Maler sind Spenden für zukünftige Projekte von großer Bedeutung.",
        "Die Beiträge fließen in Ausstellungen, Buchproduktion und künstlerische Expeditionen.",
        "Werden Sie Teil der Reise."
      ],
      takk_h: "Vielen Dank für Ihre Spende!",
      takk_p: "Die Zahlung wurde abgeschlossen. Ihr Beitrag bedeutet sehr viel für kommende Kunstprojekte. Danke, dass Sie Teil der Reise sind.",
      avbrutt_h: "Die Zahlung wurde abgebrochen",
      avbrutt_p: "Es wurde keine Zahlung abgeschlossen. Sie können es jederzeit gerne erneut versuchen.",
      vent: "Bitte warten …",
      feil_start: "Die Zahlung konnte nicht gestartet werden.",
      feil_generell: "Etwas ist schiefgelaufen. Bitte versuchen Sie es später erneut."
    }
  };

  window.DON = (k) => (LANG === "no" ? NO[k] : (T[LANG] || {})[k]) || NO[k];

  const status = (new URLSearchParams(location.search).get("status") || "").trim().toLowerCase();

  function sett(el, tekst) {
    if (!el) return;
    if (el.dataset.no === undefined) el.dataset.no = el.textContent;
    el.textContent = tekst !== undefined ? tekst : el.dataset.no;
  }

  function anvend() {
    const t = LANG === "no" ? {} : T[LANG] || {};
    document.documentElement.lang = LANG;
    if (document.documentElement.dataset.noTitle === undefined) document.documentElement.dataset.noTitle = document.title;
    document.title = t.title || document.documentElement.dataset.noTitle;

    sett(document.querySelector(".back-link"), t.back);
    sett(document.getElementById("page-heading"), t.heading);
    sett(document.querySelector(".currency"), t.currency);
    sett(document.querySelector(".amount-hint"), t.hint);
    sett(document.querySelector('label[for="donor-name"]'), t.name);
    sett(document.querySelector('label[for="donor-email"]'), t.email);
    sett(document.querySelector(".donation-submit"), t.submit);
    document.querySelectorAll(".donation-copy p").forEach((p, i) => sett(p, t.copy ? t.copy[i] : undefined));

    const amount = document.getElementById("donation-amount");
    if (amount) {
      if (amount.dataset.noAria === undefined) amount.dataset.noAria = amount.getAttribute("aria-label") || "";
      amount.setAttribute("aria-label", t.aria || amount.dataset.noAria);
    }

    const navn = { once: t.once, monthly: t.monthly, yearly: t.yearly };
    document.querySelectorAll(".frequency-option").forEach((l) => {
      const inp = l.querySelector("input");
      const node = [...l.childNodes].find((n) => n.nodeType === 3 && (n.textContent.trim() || n.__no));
      if (!inp || !node) return;
      if (node.__no === undefined) node.__no = node.textContent;
      node.textContent = navn[inp.value] ? " " + navn[inp.value] + " " : node.__no;
    });

    const h = document.getElementById("message-heading");
    const p = document.getElementById("message-text");
    if (h && p && status === "success") {
      h.textContent = DON("takk_h");
      p.textContent = DON("takk_p");
    }
    if (h && p && status === "cancelled") {
      h.textContent = DON("avbrutt_h");
      p.textContent = DON("avbrutt_p");
    }

    document.querySelectorAll(".sprak button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
  }

  const stil = document.createElement("style");
  stil.textContent =
    ".sprak{position:fixed;top:max(0.9rem,env(safe-area-inset-top,0px));right:1rem;z-index:900;display:flex;gap:.15rem;padding:.25rem .4rem;border-radius:999px;background:rgba(245,242,236,.8);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}" +
    ".sprak button{appearance:none;border:0;background:transparent;color:#5b2020;font:inherit;font-family:Georgia,serif;font-size:.68rem;letter-spacing:.1em;padding:.25rem .4rem;cursor:pointer;opacity:.45;transition:opacity .2s}" +
    ".sprak button:hover,.sprak button:focus-visible,.sprak button[aria-pressed=true]{opacity:1;outline:none}" +
    ".sprak button[aria-pressed=true]{text-decoration:underline;text-underline-offset:.3em}";
  document.head.appendChild(stil);

  const nav = document.createElement("nav");
  nav.className = "sprak";
  nav.setAttribute("aria-label", "Språk / Language / Sprache");
  nav.innerHTML = SPRAK.map((s) => `<button type="button" data-lang="${s}">${s.toUpperCase()}</button>`).join("");
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.lang === LANG) return;
    LANG = b.dataset.lang;
    try { localStorage.setItem("lang", LANG); } catch (err) {}
    anvend();
  });
  document.body.appendChild(nav);

  anvend();
})();
