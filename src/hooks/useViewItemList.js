'use client';

import { useEffect, useRef } from 'react';
import { trackViewItemList } from '@/utils/dataLayer';

/**
 * Pushes a GA4 `view_item_list` once, when the section first scrolls into view.
 * Attach the returned ref to the section element.
 */
export default function useViewItemList(products, listName, listId, limit = 10) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const items = Array.isArray(products) ? products.slice(0, limit) : [];
    if (!el || items.length === 0) return;

    let fired = false;
    const fire = () => {
      if (fired) return;
      fired = true;
      trackViewItemList(items, listName, listId);
    };

    if (typeof IntersectionObserver === 'undefined') {
      fire();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          fire();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [products, listName, listId, limit]);

  return ref;
}
