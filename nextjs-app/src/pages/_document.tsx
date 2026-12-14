import Document, { Head, Html, Main, NextScript } from 'next/document';

import { AppConfig } from '@/utils/AppConfig';

// The colour of the header and footer bands (Tailwind's stone-950). Browsers
// use it around the page: the iOS status bar and the space shown when the
// page is pulled past its top or bottom.
const FRAME_COLOUR = '#0c0a09';

// Sets the page language (Next's i18n config doesn't work with a static export).
class MyDocument extends Document {
  render() {
    return (
      <Html lang={AppConfig.locale} style={{ backgroundColor: FRAME_COLOUR }}>
        <Head>
          <meta name='theme-color' content={FRAME_COLOUR} />
          {/* the site is already dark; this tells browsers' forced dark modes
              (Brave's Night Mode, the Dark Reader extension) to leave it be,
              since they wash out the hero's shading and turn the cream
              service band brown */}
          <meta name='color-scheme' content='dark' />
          <meta name='darkreader-lock' />
        </Head>
        <body className='bg-stone-950 text-zinc-100'>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
