(() => {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const getPath = (obj, path) => path.split('.').reduce((acc, k) => acc && acc[k], obj);

  if (cfg.couleurs?.primaire) document.documentElement.style.setProperty('--color-primary', cfg.couleurs.primaire);
  if (cfg.couleurs?.accent) {
    document.documentElement.style.setProperty('--color-accent', cfg.couleurs.accent);
    document.documentElement.style.setProperty('--color-accent-dark', cfg.couleurs.accent);
  }

  document.querySelectorAll('[data-bind]').forEach((el) => {
    const val = getPath(cfg, el.getAttribute('data-bind'));
    if (val !== undefined && val !== null && val !== '') el.textContent = val;
  });
  document.querySelectorAll('[data-tel-link]').forEach((a) => a.setAttribute('href', `tel:${cfg.contact.telephoneLien}`));

  const mark = document.getElementById('brand-mark');
  if (mark) {
    mark.innerHTML = cfg.identite.logoUrl
      ? `<img src="${esc(cfg.identite.logoUrl)}" alt="${esc(cfg.identite.nom)}">`
      : esc(cfg.identite.initiales || cfg.identite.nom.slice(0, 2).toUpperCase());
  }

  document.title = `${cfg.identite.nom} — ${cfg.identite.metier} à ${cfg.contact.ville} (${cfg.contact.codePostal})`;
  const heroImg = document.getElementById('hero-image');
  if (heroImg && cfg.hero.image) {
    heroImg.src = cfg.hero.image;
    heroImg.alt = cfg.hero.imageAlt || cfg.identite.nom;
  }

  const metrics = document.getElementById('hero-metrics');
  if (metrics && Array.isArray(cfg.hero.chiffresCles)) {
    metrics.innerHTML = cfg.hero.chiffresCles.map((m) => `<div><dt>${esc(m.valeur)}</dt><dd>${esc(m.label)}</dd></div>`).join('');
  }

  const servicesGrid = document.getElementById('services-grid');
  if (servicesGrid && Array.isArray(cfg.services.liste)) {
    servicesGrid.innerHTML = cfg.services.liste.map((s) => `
      <article class="service-card">
        <span class="service-tag">${esc(s.tag || 'Service')}</span>
        <h3>${esc(s.titre)}</h3>
        <p>${esc(s.description)}</p>
        ${Array.isArray(s.details) && s.details.length ? `<ul>${s.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
      </article>
    `).join('');
  }

  const engList = document.getElementById('engagements-list');
  if (engList && Array.isArray(cfg.engagements)) {
    engList.innerHTML = cfg.engagements.map((e, i) => `
      <article class="process-step">
        <span class="process-num">${i + 1}</span>
        <h3>${esc(e.titre)}</h3>
        <p>${esc(e.texte)}</p>
      </article>
    `).join('');
  }

  const gallery = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox-dialog');
  if (gallery && Array.isArray(cfg.realisations.items)) {
    gallery.innerHTML = cfg.realisations.items.map((item, idx) => `
      <figure class="gallery-card">
        <button type="button" class="gallery-btn" data-gallery-idx="${idx}" aria-label="Agrandir : ${esc(item.titre)}">
          <div class="gallery-img-wrap">
            <img src="${esc(item.image)}" alt="${esc(item.alt || (item.titre + ' — ' + item.lieu))}" loading="lazy">
          </div>
          <figcaption class="gallery-body">
            <span class="gallery-meta">${esc(item.categorie)} · ${esc(item.lieu)}</span>
            <h3>${esc(item.titre)}</h3>
            <p>${esc(item.description)}</p>
          </figcaption>
        </button>
      </figure>
    `).join('');
    gallery.querySelectorAll('[data-gallery-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = cfg.realisations.items[Number(btn.dataset.galleryIdx)];
        if (!item || !lightbox) return;
        document.getElementById('lightbox-img').src = item.image;
        document.getElementById('lightbox-img').alt = item.alt || item.titre;
        document.getElementById('lightbox-meta').textContent = `${item.categorie} · ${item.lieu}`;
        document.getElementById('lightbox-title').textContent = item.titre;
        document.getElementById('lightbox-desc').textContent = item.description;
        lightbox.showModal();
      });
    });
  }

  document.getElementById('reviews-score').textContent = `${cfg.avisGoogle.note}/5`;
  document.getElementById('reviews-count').textContent = `${cfg.avisGoogle.nombre} avis vérifiés`;
  document.getElementById('reviews-google-link').href = cfg.contact.lienAvisGoogle || '#';
  document.getElementById('footer-maps-link').href = cfg.contact.lienGoogleMaps || '#';

  const revGrid = document.getElementById('reviews-grid');
  if (revGrid && Array.isArray(cfg.avisGoogle.liste)) {
    revGrid.innerHTML = cfg.avisGoogle.liste.map((a) => `
      <article class="review-card">
        <div>
          <span class="stars" aria-label="${esc(a.note)} sur 5">${'★'.repeat(Math.round(a.note || 5))}</span>
          <p>« ${esc(a.texte)} »</p>
        </div>
        <div class="review-author">
          <strong>${esc(a.auteur)}</strong>
          <span>${esc(a.ville)} · ${esc(a.date)}</span>
        </div>
      </article>
    `).join('');
  }

  document.getElementById('contact-address').textContent = `${cfg.contact.adresse}, ${cfg.contact.codePostal} ${cfg.contact.ville}`;
  const mail = document.getElementById('contact-email');
  mail.href = `mailto:${cfg.contact.email}`;
  mail.textContent = cfg.contact.email;
  document.getElementById('zone-list').innerHTML = (cfg.contact.villesIntervention || []).map((v) => `<li>${esc(v)}</li>`).join('');
  document.getElementById('cert-list').innerHTML = (cfg.identite.certifications || []).map((c) => `<span class="cert-badge">${esc(c)}</span>`).join('');

  const optsHtml = (cfg.formulaire.optionsService || []).map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('');
  document.getElementById('f-service').innerHTML = optsHtml;
  document.getElementById('cb-besoin').innerHTML = optsHtml;
  document.getElementById('form-submit').textContent = cfg.formulaire.boutonTexte || 'Envoyer';
  document.getElementById('current-year').textContent = String(new Date().getFullYear());

  // Menu mobile
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  navToggle.addEventListener('click', () => {
    const open = mobileMenu.hidden;
    mobileMenu.hidden = !open;
    navToggle.setAttribute('aria-expanded', String(open));
  });
  mobileMenu.querySelectorAll('a').forEach((l) => l.addEventListener('click', () => {
    mobileMenu.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  // Dialogs
  document.querySelectorAll('.modal-dialog').forEach((dlg) => {
    dlg.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => dlg.close()));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  });
  document.getElementById('open-legal').addEventListener('click', () => {
    document.getElementById('legal-body').innerHTML = `
      <h3>Éditeur du site</h3>
      <p><strong>${esc(cfg.identite.nom)}</strong> (${esc(cfg.identite.formeJuridique)})<br>
      Dirigeant : ${esc(cfg.identite.dirigeant)}<br>
      SIREN : ${esc(cfg.identite.siren)}<br>
      Adresse : ${esc(cfg.contact.adresse)}, ${esc(cfg.contact.codePostal)} ${esc(cfg.contact.ville)}<br>
      Tél. : ${esc(cfg.contact.telephoneAffiche)} · E-mail : ${esc(cfg.contact.email)}</p>
      ${cfg.creditsPhotos ? `<h3>Crédits photographiques</h3><p>${esc(cfg.creditsPhotos)}</p>` : ''}
        <h3>Hébergement</h3>
      <p>Cloudflare Pages — Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis.</p>
      <h3>Confidentialité</h3>
      <p>Les informations transmises via les formulaires sont exclusivement utilisées pour traiter votre demande d'intervention ou de devis.</p>
    `;
    document.getElementById('legal-dialog').showModal();
  });

  // Mini-formulaire de rappel (hero)
  const cbForm = document.getElementById('callback-form');
  const cbErr = document.getElementById('cb-error');
  const cbOk = document.getElementById('cb-success');
  const cbBtn = document.getElementById('cb-submit');
  cbForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    cbErr.hidden = true;
    const tel = cbForm.telephone.value.trim();
    const besoin = cbForm.besoin.value;
    if (!tel || tel.replace(/\D/g, '').length < 9) {
      cbErr.textContent = 'Merci d\'indiquer un numéro de téléphone valide.';
      cbErr.hidden = false;
      return;
    }
    if (cfg.formulaire.endpoint) {
      cbBtn.disabled = true;
      cbBtn.textContent = 'Envoi…';
      try {
        const res = await fetch(cfg.formulaire.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ type: 'rappel_rapide', telephone: tel, service: besoin, entreprise: cfg.identite.nom })
        });
        if (!res.ok) throw new Error();
      } catch {
        cbErr.textContent = `Échec d'envoi. Appelez le ${cfg.contact.telephoneAffiche}.`;
        cbErr.hidden = false;
        cbBtn.disabled = false;
        cbBtn.textContent = 'Être rappelé rapidement';
        return;
      }
    }
    cbForm.hidden = true;
    cbOk.textContent = cfg.formulaire.endpoint
      ? `Demande enregistrée pour le ${tel}. Nous vous rappelons très vite.`
      : `Mode démo : demande de rappel enregistrée pour le ${tel} (${besoin}).`;
    cbOk.hidden = false;
  });

  // Formulaire complet (#contact)
  const form = document.getElementById('devis-form');
  const errBox = document.getElementById('form-error');
  const okBox = document.getElementById('form-success');
  const submitBtn = document.getElementById('form-submit');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errBox.hidden = true;
    const nom = form.nom.value.trim();
    const tel = form.telephone.value.trim();
    const ville = form.ville.value.trim();
    const service = form.service.value;
    const message = form.message.value.trim();
    if (!nom || !tel || !ville || !message) {
      errBox.textContent = 'Merci de remplir tous les champs obligatoires (*).';
      errBox.hidden = false;
      return;
    }
    if (cfg.formulaire.endpoint) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours…';
      try {
        const res = await fetch(cfg.formulaire.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ nom, telephone: tel, ville, service, message, entreprise: cfg.identite.nom })
        });
        if (!res.ok) throw new Error();
      } catch {
        errBox.innerHTML = `L'envoi n'a pas abouti. Appelez le <a href="tel:${esc(cfg.contact.telephoneLien)}">${esc(cfg.contact.telephoneAffiche)}</a>.`;
        errBox.hidden = false;
        submitBtn.disabled = false;
        submitBtn.textContent = cfg.formulaire.boutonTexte;
        return;
      }
    }
    form.hidden = true;
    okBox.innerHTML = `
      <h4>Merci ${esc(nom)}, demande bien transmise.</h4>
      <p>${cfg.formulaire.endpoint ? 'Nous revenons vers vous très rapidement.' : 'Mode démonstration : sur le site final, cette demande part directement par e-mail à l\'artisan.'}</p>
      <a class="btn btn-accent" href="tel:${esc(cfg.contact.telephoneLien)}">Appeler le ${esc(cfg.contact.telephoneAffiche)}</a>
    `;
    okBox.hidden = false;
  });
})();
