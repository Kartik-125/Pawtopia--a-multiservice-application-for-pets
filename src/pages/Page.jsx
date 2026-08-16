import { useEffect } from 'react';
import indexHtml from '../content/index.json';
import veterinaryHtml from '../content/veterinary.json';
import groomingHtml from '../content/grooming.json';
import galleryHtml from '../content/gallery.json';
import eventsHtml from '../content/events.json';
import '../legacy/main.js';

const content = { index: indexHtml, veterinary: veterinaryHtml, grooming: groomingHtml, gallery: galleryHtml, events: eventsHtml };

const pageScripts = {
  index: () => import('../legacy/index.js?raw'),
  veterinary: () => import('../legacy/veterinary.js?raw'),
  grooming: () => import('../legacy/grooming.js?raw'),
  gallery: () => import('../legacy/gallery.js?raw'),
  events: () => import('../legacy/events.js?raw'),
};

const titles = {
  index: 'Pawtopia - Find Your Perfect Pet Companion',
  veterinary: 'Pawtopia - Veterinary Health Services',
  grooming: 'Pawtopia - Professional Pet Grooming Services',
  gallery: 'Pawtopia - Community Photo Gallery & Contests',
  events: 'Pawtopia - Pet Events & Community Activities',
};

export default function Page({ page }) {
  useEffect(() => {
    document.title = titles[page] || 'Pawtopia';
    window.initPawtopia?.();

    let cancelled = false;
    pageScripts[page]?.().then(({ default: code }) => {
      if (!cancelled && code) {
        try {
          window.eval(code);
          document.dispatchEvent(new Event('DOMContentLoaded'));
        } catch (error) {
          console.error(`Pawtopia ${page} page script failed:`, error);
        }
      }
    });

    return () => { cancelled = true; };
  }, [page]);

  return <div dangerouslySetInnerHTML={{ __html: content[page] }} />;
}
