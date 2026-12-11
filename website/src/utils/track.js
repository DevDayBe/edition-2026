// Mesure d'audience : événements poussés dans le dataLayer de Google Tag Manager
// (conteneur configuré dans docusaurus.config.js ; le plugin n'est actif qu'en build de production).
// Dans GTM, créer un déclencheur « Événement personnalisé » par nom d'événement ci-dessous
// et une balise « GA4 – Événement » qui reprend les paramètres (talk, file, kind, url, label).
export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({event, ...params});
}
