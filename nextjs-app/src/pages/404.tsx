import Link from "next/link";

import PageLayout from "@/components/PageLayout";
import { fetchSiteSettings } from "@/utils/sanity.client";
import { PILL } from "@/utils/styles";

// Shown for any address the site doesn't have (Cloudflare Pages serves
// 404.html for them), with the site's header and footer and a way home.
const NotFound = (props: any) => (
  <PageLayout siteSettings={props.siteSettings} title="Page not found">
    <div className="text-center">
      <p className="text-lg">
        Sorry, we couldn&apos;t find that page. The link may be out of date, or the address
        mistyped.
      </p>
      <Link href="/" className={`mt-8 ${PILL}`}>
        Go to the homepage <span aria-hidden>→</span>
      </Link>
    </div>
  </PageLayout>
);

export async function getStaticProps() {
  return {
    props: {
      siteSettings: await fetchSiteSettings(),
    },
  };
}

export default NotFound;
