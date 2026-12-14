import { AppConfig } from '@/utils/AppConfig';
import { SITE_FONTS } from '@/utils/fonts';

const formatPhoneNumber = (phoneNumberString: string) => {
  const cleaned = `${phoneNumberString}`.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return null;
};

const FooterLabel = ({ children }: { children: string }) => (
  <h2 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-500">{children}</h2>
);

// A darker band than the page (the same colour as the inner pages' header and
// the browser's overscroll, set in _document). The sections wrap rather than
// stack, so on most phones contact and office hours sit side by side.
const Footer = (props: any) => {
  return (
    <footer className={`${SITE_FONTS} border-t border-white/10 bg-stone-950 text-sm text-white/80`}>
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-wrap gap-x-12 gap-y-5 py-7 sm:justify-between">
          <div>
            <FooterLabel>Contact</FooterLabel>
            <p>
              <a
                href={`tel:${props.siteSettings.footerContactPhone}`}
                className="hover:text-amber-500 hover:underline"
              >
                {formatPhoneNumber(props.siteSettings.footerContactPhone)}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${props.siteSettings.footerContactEmail}`}
                className="hover:text-amber-500 hover:underline"
              >
                {props.siteSettings.footerContactEmail}
              </a>
            </p>
          </div>
          <div>
            <FooterLabel>Office Hours</FooterLabel>
            <p>{props.siteSettings.officeHoursLine1}</p>
            <p>{props.siteSettings.officeHoursLine2}</p>
          </div>
          <div>
            <FooterLabel>Newsletter</FooterLabel>
            <p className="opacity-80">News and events, by email.</p>
            <a
              href={props.siteSettings.newsletterSignupFormLink}
              className="mt-2 inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-semibold text-white ring-1 ring-white/25 transition hover:text-amber-500 hover:ring-amber-500"
            >
              Sign up <span aria-hidden>→</span>
            </a>
          </div>
        </div>
        <p className="border-t border-white/10 py-4 text-xs opacity-60">
          © {new Date().getFullYear()} {AppConfig.title} · 218 Glover Road, Stoney Creek, ON
        </p>
      </div>
    </footer>
  );
};

export default Footer;
