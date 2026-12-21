/* ========================================================================
   RGPD / LOPDGDD / LSSI-CE COOKIE CONSENT & OPTIONAL ASYNC ANALYTICS
   ======================================================================== */
(function () {
  const CONSENT_KEY = 'gtavi_consent_v1';
  const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
  // Configura tu ID de GA4 ('G-XXXXXXXXXX') o dominio Plausible/Umami cuando quieras activar medición:
  const ANALYTICS_GA_ID = '';

  function readConsent() {
    try {
      const raw = window.localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      if (typeof parsed.ts === 'number' && (Date.now() - parsed.ts) > CONSENT_MAX_AGE_MS) return null;
      return {
        necessary: true,
        analytics: Boolean(parsed.analytics),
        embeds: Boolean(parsed.embeds),
        ts: parsed.ts || Date.now()
      };
    } catch (_) {
      return null;
    }
  }

  function loadAnalyticsIfEnabled(consent) {
    if (!consent || !consent.analytics || !ANALYTICS_GA_ID || window.__gtaviAnalyticsLoaded) return;
    window.__gtaviAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS_GA_ID)}`;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', ANALYTICS_GA_ID, { anonymize_ip: true });
  }

  function applyConsent(consent) {
    window.GTAVI_CONSENT = consent;
    loadAnalyticsIfEnabled(consent);
    try {
      window.dispatchEvent(new CustomEvent('gtavi:consent-updated', { detail: consent }));
    } catch (_) {}
  }

  function saveConsent(prefs) {
    const payload = {
      necessary: true,
      analytics: Boolean(prefs && prefs.analytics),
      embeds: Boolean(prefs && prefs.embeds),
      ts: Date.now()
    };
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
    } catch (_) {}
    applyConsent(payload);
    closeBanner();
    if (typeof showToast === 'function') {
      showToast(payload.analytics || payload.embeds
        ? '🍪 Preferencias de privacidad guardadas'
        : '🍪 Solo almacenamiento local técnico activo');
    }
  }

  function closeBanner() {
    const el = document.getElementById('cookieConsentBanner');
    if (el) el.remove();
  }

  function renderBanner(showConfig) {
    closeBanner();
    const cur = readConsent() || { analytics: false, embeds: false };
    const aside = document.createElement('aside');
    aside.id = 'cookieConsentBanner';
    aside.className = 'cookie-banner';
    aside.setAttribute('role', 'dialog');
    aside.setAttribute('aria-label', 'Preferencias de privacidad y cookies');
    aside.innerHTML = `
      <div class="cookie-banner-title">🍪 Privacidad y cookies</div>
      <p class="cookie-banner-text">
        Usamos almacenamiento local técnico para guardar tu progreso del 100%. Con tu permiso, activamos analítica anónima y contenidos externos (YouTube / MapGenie).
        <a href="./privacidad.html">Política de Privacidad</a>.
      </p>
      ${showConfig ? `
        <div class="cookie-config-box">
          <label class="cookie-opt">
            <span><strong>Técnicas</strong> (progreso local 100%)</span>
            <input type="checkbox" checked disabled />
          </label>
          <label class="cookie-opt">
            <span><strong>Analítica anónima</strong> (opcional)</span>
            <input id="ckOptAnalytics" type="checkbox" ${cur.analytics ? 'checked' : ''} />
          </label>
          <label class="cookie-opt">
            <span><strong>Mapas y vídeos externos</strong> (YouTube / MapGenie)</span>
            <input id="ckOptEmbeds" type="checkbox" ${cur.embeds ? 'checked' : ''} />
          </label>
        </div>
      ` : ''}
      <div class="cookie-actions">
        <button type="button" id="ckBtnReject" class="cookie-btn cookie-btn-sec">Rechazar</button>
        <button type="button" id="ckBtnConfig" class="cookie-btn cookie-btn-sec">${showConfig ? 'Guardar' : 'Configurar'}</button>
        <button type="button" id="ckBtnAccept" class="cookie-btn cookie-btn-pri">Aceptar</button>
      </div>
    `;
    document.body.appendChild(aside);

    const btnReject = document.getElementById('ckBtnReject');
    const btnConfig = document.getElementById('ckBtnConfig');
    const btnAccept = document.getElementById('ckBtnAccept');
    if (btnReject) btnReject.addEventListener('click', () => saveConsent({ analytics: false, embeds: false }));
    if (btnAccept) btnAccept.addEventListener('click', () => saveConsent({ analytics: true, embeds: true }));
    if (btnConfig) btnConfig.addEventListener('click', () => {
      if (!showConfig) {
        renderBanner(true);
      } else {
        const aEl = document.getElementById('ckOptAnalytics');
        const eEl = document.getElementById('ckOptEmbeds');
        saveConsent({
          analytics: Boolean(aEl && aEl.checked),
          embeds: Boolean(eEl && eEl.checked)
        });
      }
    });
  }

  window.openCookiePreferences = () => renderBanner(true);
  window.hasConsentFor = (category) => {
    if (category === 'necessary') return true;
    const c = window.GTAVI_CONSENT || readConsent();
    return Boolean(c && c[category]);
  };

  function initConsent() {
    const existing = readConsent();
    if (existing) {
      applyConsent(existing);
    } else {
      window.GTAVI_CONSENT = { necessary: true, analytics: false, embeds: false };
      renderBanner(false);
    }
    const prefBtn = document.getElementById('btnOpenCookiePrefs');
    if (prefBtn) prefBtn.addEventListener('click', () => renderBanner(true));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initConsent);
  } else {
    initConsent();
  }
})();
