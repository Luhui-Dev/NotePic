(() => {
  'use strict';

  if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return;

  const measurementId = document.querySelector('meta[name="ga4-measurement-id"]')?.content.trim();
  if (!/^G-[A-Z0-9]+$/.test(measurementId ?? '')) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);

  function trackLink(event) {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[data-analytics-event]');
    if (!link) return;

    gtag('event', link.dataset.analyticsEvent, {
      send_to: measurementId,
      link_url: link.href,
    });
  }

  document.addEventListener('click', trackLink);
  document.addEventListener('auxclick', (event) => {
    if (event.button === 1) trackLink(event);
  });
})();
