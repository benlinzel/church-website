import { AppConfig } from '@/utils/AppConfig';
import { PILL } from '@/utils/styles';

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

// A walnut band, the colour of the header's glass and the browser's overscroll
// (set in _document). The sections wrap rather than stack, so on most phones
// contact and office hours sit side by side.
const Footer = (props: any) => {
  return (
    <footer className="border-t border-white/10 bg-walnut text-sm text-white/80">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-wrap gap-x-12 gap-y-5 py-7 sm:justify-between">
          <div>
            <FooterLabel>Contact</FooterLabel>
            {/* 44px rows, so the links are easy to tap apart */}
            <a
              href={`tel:${props.siteSettings.footerContactPhone}`}
              className="flex min-h-11 w-fit items-center hover:text-amber-500 hover:underline"
            >
              {formatPhoneNumber(props.siteSettings.footerContactPhone)}
            </a>
            <a
              href={`mailto:${props.siteSettings.footerContactEmail}`}
              className="flex min-h-11 w-fit items-center hover:text-amber-500 hover:underline"
            >
              {props.siteSettings.footerContactEmail}
            </a>
          </div>
          <div>
            <FooterLabel>Office Hours</FooterLabel>
            {/* one phrase over two lines, so kept together; the padding
                lines the first up with the phone number beside it */}
            <div className="pt-3">
              <p>{props.siteSettings.officeHoursLine1}</p>
              <p>{props.siteSettings.officeHoursLine2}</p>
            </div>
          </div>
          <div>
            <FooterLabel>Newsletter</FooterLabel>
            <p className="opacity-80">News and events, by email.</p>
            <a href={props.siteSettings.newsletterSignupFormLink} className={`mt-3 ${PILL}`}>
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
