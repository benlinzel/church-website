import Head from "next/head";
import { useRouter } from "next/router";
import { generateNextSeo } from "next-seo/pages";
import type { ReactNode } from "react";

import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { AppConfig, NO_INDEX } from "@/utils/AppConfig";

// Shared frame for the inner pages: navbar, page title, a centred content
// column and the footer, so every page gets the same spacing and type.
const PageLayout = ({
  siteSettings,
  title,
  children,
}: {
  siteSettings: any;
  title: string;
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
      {/* the same band colour as the footer, so the page's frame stands out */}
      <header className="border-b border-white/10 bg-stone-950">
        <Navbar logo={siteSettings.logo} />
      </header>
      <main className="mx-auto w-full max-w-[900px] grow px-6 pb-16 pt-8 sm:px-8 md:pb-20 md:pt-12">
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
