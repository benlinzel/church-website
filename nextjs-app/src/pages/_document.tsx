import Document, { Head, Html, Main, NextScript } from 'next/document';

import { AppConfig } from '@/utils/AppConfig';

// The colour of the header and footer (walnut in tailwind.config.js). Browsers
// use it around the page: the iOS status bar and the space shown when the
// page is pulled past its top or bottom.
const FRAME_COLOUR = '#2e2119';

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
          <link rel='icon' href='/favicon.ico' sizes='48x48' />
          <link rel='icon' href='/favicon-32.png' type='image/png' sizes='32x32' />
          <link rel='icon' href='/favicon-64.png' type='image/png' sizes='64x64' />
          <link rel='icon' href='/favicon-96.png' type='image/png' sizes='96x96' />
          {/* the favicon's cross on walnut, for "Add to Home Screen" on iOS
              (which shows transparent areas as black) */}
          <link rel='apple-touch-icon' href='/apple-touch-icon.png' />
        </Head>
        <body className='bg-walnut text-zinc-100'>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
