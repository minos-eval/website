import type { ReactNode } from 'react';
import '@/app/globals.css';

/** Runs before paint so a saved or requested appearance never flashes the other one first. Dark is the default. */
const THEME = `(()=>{try{const q=new URLSearchParams(location.search).get("theme");const t=q==="light"||q==="dark"?q:localStorage.getItem("minos-theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}})()`;

export function RootDocument({ locale, children }: { locale: 'tr' | 'en'; children: ReactNode }) {
  return (
    <html lang={locale} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
