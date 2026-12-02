'use client';

import { useEffect } from 'react';
import { trackContact } from '@/utils/dataLayer';

/** Pushes a `contact` event when any WhatsApp or phone link on the site is clicked. */
export default function ContactTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target?.closest?.('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (href.startsWith('tel:')) trackContact('phone');
      else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href) || href.startsWith('whatsapp:')) trackContact('whatsapp');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
