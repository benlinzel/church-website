import { PortableText } from "@portabletext/react";

import PageLayout from "@/components/PageLayout";
import { AppConfig } from "@/utils/AppConfig";
import { myPortableTextComponents } from "@/utils/SanityConfig";
import client, { fetchSiteSettings } from "@/utils/sanity.client";
import { PILL } from "@/utils/styles";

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
                <h2 className="font-display text-2xl font-medium text-white">
                  {statement.order}. {statement.title}
                  {/* no space before it, so the year never wraps onto a
                      line of its own */}
                  {statement.year && (
                    <span className="ml-2 whitespace-nowrap font-sans text-sm font-normal tracking-wide text-white/50">
                      {statement.year}
                    </span>
                  )}
                </h2>
                {/* the excerpts are italic in the Studio; set upright, as
                    long italic passages are harder to read */}
                <div className="[&_em]:not-italic">
                  <PortableText value={statement.body} components={myPortableTextComponents} />
                </div>
                {statement.link && (
                  <a href={statement.link} className={`mt-4 ${PILL}`}>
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
