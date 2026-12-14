import { PortableText } from "@portabletext/react";

import PageLayout from "@/components/PageLayout";
import { myPortableTextComponents } from "@/utils/SanityConfig";

// Youth and children's ministry pages: one Sanity singleton each, with a
// title, subtitle and rich-text description. Each page fetches its own (with
// fetchMinistry) in its getStaticProps: Next only strips build-time code from
// page files, so fetching here would ship the Sanity client to the browser.
const MinistryPage = ({ siteSettings, ministry }: { siteSettings: any; ministry: any }) => (
  <PageLayout siteSettings={siteSettings} title={ministry.title}>
    <p className="font-display text-xl font-medium text-white/80">
      {ministry.subtitle}
    </p>
    <PortableText value={ministry.description} components={myPortableTextComponents} />
  </PageLayout>
);

export default MinistryPage;
