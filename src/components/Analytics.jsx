import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { findRoute } from '../routes.js';

const ID = import.meta.env.VITE_GTAG_ID || '';
const productionHost = () => ['www.hickorygrovecamp.com', 'hickorygrovecamp.com'].includes(window.location.hostname);

export default function Analytics() {
  const { pathname, search } = useLocation();
  const lastPage = useRef(null);
  useEffect(() => {
    if (!ID || !productionHost() || window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { send_page_view: false });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.appendChild(s);
  }, []);
  useEffect(() => {
    if (!ID || !productionHost() || !window.gtag) return;
    const route = findRoute(pathname);
    const page = pathname + search;
    if (route?.page === 'redirect' || lastPage.current === page) return;
    const previous = lastPage.current;
    lastPage.current = page;
    window.gtag('event', 'page_view', {
      send_to: ID,
      page_location: window.location.origin + page,
      page_path: page,
      page_title: route?.title || 'Page not found – Hickory Grove Camp',
      ...(previous ? { page_referrer: window.location.origin + previous } : {}),
    });
  }, [pathname, search]);
  return null;
}
