import { PortableText } from "@portabletext/react";

import PageLayout from "@/components/PageLayout";
import { AppConfig } from "@/utils/AppConfig";
import { myPortableTextComponents } from "@/utils/SanityConfig";
import client, { fetchSiteSettings } from "@/utils/sanity.client";

const AboutUs = (props: any) => {
  return (
    <PageLayout siteSettings={props.siteSettings} title="About Us">
      <p className="text-lg">{AppConfig.title} holds to the following statements:</p>
      <div className="mt-4 divide-y divide-white/10">
        {props.statements
          .filter((statement: any) => statement.title)
          .map((statement: any) => {
            return (
              <section key={statement._id} className="py-8">
                <h2 className="font-display text-2xl font-medium text-amber-500">
                  {statement.order}. {statement.title}
                  {/* no space before it, so the year never wraps onto a
                      line of its own */}
                  {statement.year && (
                    <span className="ml-2 whitespace-nowrap font-sans text-sm font-normal tracking-wide text-white/50">
                      {statement.year}
                    </span>
                  )}
                </h2>
                <PortableText value={statement.body} components={myPortableTextComponents} />
                {/* styled like the footer's newsletter sign-up */}
                {statement.link && (
                  <a
                    href={statement.link}
                    className="mt-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:text-amber-500 hover:ring-amber-500"
                  >
                    Read the statement
                    <span className="sr-only">: {statement.title}</span>
                    <span aria-hidden>→</span>
                  </a>
                )}
              </section>
            );
          })}
      </div>
    </PageLayout>
  );
};

export async function getStaticProps() {
  const siteSettings = await fetchSiteSettings();
  const statements = await client.fetch(`*[_type == "statement"] | order(order asc)`);
  return {
    props: {
      siteSettings,
      statements,
    },
  };
}

export default AboutUs;
