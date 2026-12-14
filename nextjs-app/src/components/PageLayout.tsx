import Head from "next/head";
import { useRouter } from "next/router";
import { generateNextSeo } from "next-seo/pages";
import type { ReactNode } from "react";

import Footer from "@/components/footer";
import { SiteHeader } from "@/components/navbar";
import { AppConfig, NO_INDEX } from "@/utils/AppConfig";

// Shared frame for the inner pages: navbar, page title, a centred content
// column and the footer, so every page gets the same spacing and type. The
// column is narrow enough that body text runs about 75 characters a line,
// comfortable for long reading; `wide` is for side-by-side layouts (Our Team).
const PageLayout = ({
  siteSettings,
  title,
  wide = false,
  children,
}: {
  siteSettings: any;
  title: string;
  wide?: boolean;
  children: ReactNode;
}) => {
  const { pathname } = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-r from-stone-900 to-stone-800 text-white/90">
      <Head>
        {generateNextSeo({
          ...NO_INDEX,
          title: `${title} | ${AppConfig.title}`,
          openGraph: {
            title,
            url: `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}${pathname}`,
          },
        })}
      </Head>
      <SiteHeader logo={siteSettings.logo} />
      <main
        className={`mx-auto w-full grow px-6 pb-16 pt-8 sm:px-8 md:pb-20 md:pt-12 ${
          wide ? "max-w-[900px]" : "max-w-[40rem]"
        }`}
      >
        <h1 className="text-center font-display text-4xl font-bold text-white md:text-5xl">
          {title}
        </h1>
        <div className="mt-8 md:mt-12">{children}</div>
      </main>
      <Footer siteSettings={siteSettings} />
    </div>
  );
};

export default PageLayout;
