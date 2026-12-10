(() => {
  "use strict";

  const SUPABASE_URL = "https://ttcmewvqrvyhkuicoklp.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_KbkAmtEJDRCKWGLl27Heog_rgmpyWfW";
  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

  const loginPanel = document.getElementById("login-panel");
  const adminPanel = document.getElementById("admin-panel");
  const loginForm = document.getElementById("login-form");
  const loginMessage = document.getElementById("login-message");
  const catalogMessage = document.getElementById("catalog-message");
  const artworkList = document.getElementById("artwork-list");
  const searchInput = document.getElementById("search");
  const typeFilter = document.getElementById("type-filter");
  const records = new Map();

  function setMessage(node, message, isError) {
    node.textContent = message || "";
    node.classList.toggle("error", Boolean(isError));
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function collectCatalog() {
    const works = new Map();
    function add(work, workType) {
      if (!work || !work.fil) return;
      const item = {
        id: work.fil,
        title: work.tittel || work.fil,
        work_type: workType,
        image_file: work.fil,
        medium: work.teknikk || null,
        dimensions: work.mal || null,
        year_label: work.ar ? String(work.ar) : null
      };
      if (!works.has(item.id)) works.set(item.id, item);
    }
    function addGroup(group) {
      if (!group) return;
      (group.verk || []).forEach(function (w) { add(w, "maleri"); });
      (group.trio || []).forEach(function (w) { add(w, "maleri"); });
      (group.par || []).forEach(function (w) { add(w, "maleri"); });
    }
    (typeof HOVEDLOP !== "undefined" ? HOVEDLOP : []).forEach(addGroup);
    (typeof SEKSJONER !== "undefined" ? SEKSJONER : []).forEach(addGroup);
    (typeof TEGNINGER !== "undefined" ? TEGNINGER : []).forEach(function (w) { add(w, "papirarbeid"); });
    return Array.from(works.values());
  }

  async function checkAdmin(user) {
    const result = await db.from("archive_admins")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();
    if (result.error) throw result.error;
    if (!result.data) throw new Error("Denne kontoen har ikke administratortilgang.");
    return true;
  }

  async function showAdmin(user) {
    try {
      await checkAdmin(user);
      loginPanel.hidden = true;
      adminPanel.hidden = false;
      document.getElementById("signed-in-user").textContent = user.email || "Innlogget";
      await loadArtworks();
    } catch (error) {
      await db.auth.signOut();
      loginPanel.hidden = false;
      adminPanel.hidden = true;
      setMessage(loginMessage, error.message || "Kunne ikke kontrollere administratortilgang.", true);
    }
  }

  async function loadArtworks() {
    artworkList.innerHTML = '<p class="muted">Henter verk …</p>';
    const a = await db.from("artworks")
      .select("id,title,work_type,image_file,medium,dimensions,year_label,publication_status")
      .order("title");
    if (a.error) {
      artworkList.innerHTML = "";
      setMessage(catalogMessage, "Kunne ikke hente verksregisteret: " + a.error.message, true);
      return;
    }
    const p = await db.from("artwork_prices")
      .select("artwork_id,amount,currency,sales_form,updated_at");
    if (p.error) {
      artworkList.innerHTML = "";
      setMessage(catalogMessage, "Kunne ikke hente prisene: " + p.error.message, true);
      return;
    }
    records.clear();
    const prices = new Map((p.data || []).map(function (row) { return [row.artwork_id, row]; }));
    (a.data || []).forEach(function (work) {
      records.set(work.id, { work: work, price: prices.get(work.id) || null });
    });
    renderArtworks();
    setMessage(catalogMessage, records.size ? records.size + " verk i registeret." : "Verksregisteret er tomt. Synkroniser katalogen for å hente inn verkene.", false);
  }

  function renderArtworks() {
    const term = searchInput.value.trim().toLocaleLowerCase("no");
    const kind = typeFilter.value;
    const items = Array.from(records.values()).filter(function (entry) {
      const w = entry.work;
      return (!term || (w.title + " " + w.id).toLocaleLowerCase("no").includes(term)) &&
        (kind === "alle" || w.work_type === kind);
    });
    if (!items.length) {
      artworkList.innerHTML = '<p class="muted">Ingen verk funnet.</p>';
      return;
    }
    artworkList.innerHTML = items.map(function (entry) {
      const w = entry.work;
      const p = entry.price || {};
      const amount = p.amount == null ? "" : (Number(p.amount) / 100).toFixed(2);
      const currency = p.currency || "EUR";
      const form = p.sales_form || (w.work_type === "maleri" ? "foresporsel" : "direkte_kjop");
      const kindLabel = w.work_type === "maleri" ? "Maleri" : "Papirarbeid";
      return '<article class="artwork-row" data-id="' + escapeHtml(w.id) + '">' +
        '<div class="artwork-title"><strong>' + escapeHtml(w.title) + '</strong><small>' + escapeHtml(w.id) + '</small>' +
          '<label class="publication-field">Publisering' +
            '<select class="publication-status" aria-label="Publiseringsstatus for ' + escapeHtml(w.title) + '">' +
              '<option value="draft"' + ((w.publication_status || "draft") === "draft" ? " selected" : "") + '>Utkast</option>' +
              '<option value="published"' + (w.publication_status === "published" ? " selected" : "") + '>Offentlig</option>' +
              '<option value="private"' + (w.publication_status === "private" ? " selected" : "") + '>Privat arkiv</option>' +
            '</select>' +
          '</label></div>' +
        '<div class="artwork-kind">' + kindLabel + '</div>' +
        '<div class="row-fields">' +
          '<select class="sales-form" aria-label="Salgsform for ' + escapeHtml(w.title) + '">' +
            '<option value="direkte_kjop"' + (form === "direkte_kjop" ? " selected" : "") + '>Direkte kjøp</option>' +
            '<option value="foresporsel"' + (form === "foresporsel" ? " selected" : "") + '>Forespørsel</option>' +
            '<option value="ikke_til_salgs"' + (form === "ikke_til_salgs" ? " selected" : "") + '>Ikke til salgs</option>' +
          '</select>' +
          '<input class="amount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="Ingen pris" value="' + amount + '" aria-label="Pris for ' + escapeHtml(w.title) + '">' +
          '<select class="currency" aria-label="Valuta for ' + escapeHtml(w.title) + '">' +
            ["EUR","NOK","GBP","USD"].map(function (c) { return '<option value="' + c + '"' + (currency === c ? " selected" : "") + '>' + c + '</option>'; }).join("") +
          '</select>' +
        '</div>' +
        '<div class="row-actions"><button class="save-button" type="button">Lagre</button><button class="history-button" type="button">Prislogg</button></div>' +
        '<div class="history" hidden></div>' +
      '</article>';
    }).join("");
  }

  async function importCatalog() {
    const button = document.getElementById("import-catalog");
    const works = collectCatalog();
    if (!works.length) {
      setMessage(catalogMessage, "Fant ingen verk i katalogfilene.", true);
      return;
    }
    button.disabled = true;
    setMessage(catalogMessage, "Synkroniserer " + works.length + " verk …", false);
    const result = await db.from("artworks").upsert(works, { onConflict: "id" });
    button.disabled = false;
    if (result.error) {
      setMessage(catalogMessage, "Synkroniseringen feilet: " + result.error.message, true);
      return;
    }
    setMessage(catalogMessage, works.length + " verk synkronisert. Ingen priser eller salgsbeslutninger ble lagt til.", false);
    await loadArtworks();
  }

  async function saveRow(row) {
    const id = row.dataset.id;
    const current = records.get(id);
    const amountText = row.querySelector(".amount").value.trim();
    const amountValue = amountText === "" ? null : Number(amountText);
    const currency = row.querySelector(".currency").value;
    const salesForm = row.querySelector(".sales-form").value;
    const publicationStatus = row.querySelector(".publication-status").value;

    if (amountValue !== null && (!Number.isFinite(amountValue) || amountValue <= 0)) {
      setMessage(catalogMessage, "En pris må være større enn null, eller stå tom.", true);
      return;
    }

    const payload = {
      artwork_id: id,
      amount: amountValue === null ? null : Math.round(amountValue * 100),
      currency: currency,
      sales_form: salesForm
    };
    const old = current.price;
    const priceChanged = !old ||
      old.amount !== payload.amount ||
      old.currency !== currency ||
      old.sales_form !== salesForm;
    const statusChanged = (current.work.publication_status || "draft") !== publicationStatus;

    if (!priceChanged && !statusChanged) {
      setMessage(catalogMessage, "Ingen endringer å lagre for «" + current.work.title + "».", false);
      return;
    }

    const button = row.querySelector(".save-button");
    button.disabled = true;

    if (statusChanged) {
      const statusResult = await db.from("artworks")
        .update({ publication_status: publicationStatus })
        .eq("id", id);
      if (statusResult.error) {
        button.disabled = false;
        setMessage(catalogMessage, "Kunne ikke lagre publiseringsstatus for «" + current.work.title + "»: " + statusResult.error.message, true);
        return;
      }
      current.work.publication_status = publicationStatus;
    }

    if (priceChanged) {
      const priceResult = await db.from("artwork_prices").upsert(payload, { onConflict: "artwork_id" });
      if (priceResult.error) {
        button.disabled = false;
        setMessage(catalogMessage, statusChanged
          ? "Publiseringsstatus ble lagret, men prisen feilet for «" + current.work.title + "»: " + priceResult.error.message
          : "Kunne ikke lagre «" + current.work.title + "»: " + priceResult.error.message, true);
        return;
      }
      current.price = Object.assign({}, payload, { updated_at: new Date().toISOString() });
    }

    button.disabled = false;
    setMessage(catalogMessage, "Endringene for «" + current.work.title + "» er lagret.", false);
  }

  async function showHistory(row) {
    const id = row.dataset.id;
    const panel = row.querySelector(".history");
    if (!panel.hidden) {
      panel.hidden = true;
      return;
    }
    panel.hidden = false;
    panel.textContent = "Henter historikk …";
    const result = await db.from("artwork_price_history")
      .select("old_amount,new_amount,old_currency,new_currency,changed_at,note")
      .eq("artwork_id", id)
      .order("changed_at", { ascending: false });
    if (result.error) {
      panel.textContent = "Kunne ikke hente historikk: " + result.error.message;
      return;
    }
    if (!result.data.length) {
      panel.textContent = "Ingen prisendringer registrert.";
      return;
    }
    panel.innerHTML = result.data.map(function (item) {
      const date = new Date(item.changed_at).toLocaleString("no-NO");
      const oldValue = item.old_amount == null ? "Ingen tidligere pris" :
        (Number(item.old_amount) / 100).toFixed(2) + " " + item.old_currency;
      const newValue = item.new_amount == null ? "Ingen pris" :
        (Number(item.new_amount) / 100).toFixed(2) + " " + item.new_currency;
      return "<p><strong>" + escapeHtml(date) + "</strong> · " + escapeHtml(oldValue) + " → " + escapeHtml(newValue) + "</p>";
    }).join("");
  }

  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const button = loginForm.querySelector("button");
    button.disabled = true;
    setMessage(loginMessage, "Logger inn …", false);
    const result = await db.auth.signInWithPassword({
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("password").value
    });
    button.disabled = false;
    if (result.error) {
      setMessage(loginMessage, "Innlogging mislyktes. Kontroller e-post og passord.", true);
      return;
    }
    document.getElementById("password").value = "";
    await showAdmin(result.data.user);
  });

  document.getElementById("sign-out").addEventListener("click", async function () {
    await db.auth.signOut();
    adminPanel.hidden = true;
    loginPanel.hidden = false;
    setMessage(loginMessage, "Du er logget ut.", false);
  });

  document.getElementById("import-catalog").addEventListener("click", importCatalog);
  searchInput.addEventListener("input", renderArtworks);
  typeFilter.addEventListener("change", renderArtworks);
  artworkList.addEventListener("click", function (event) {
    const row = event.target.closest(".artwork-row");
    if (!row) return;
    if (event.target.closest(".save-button")) saveRow(row);
    if (event.target.closest(".history-button")) showHistory(row);
  });

  db.auth.getSession().then(function (result) {
    if (result.data && result.data.session && result.data.session.user) {
      showAdmin(result.data.session.user);
    } else {
      loginPanel.hidden = false;
      adminPanel.hidden = true;
    }
  });
})();
