import CopyText from "@/components/CopyText";
import PageLayout from "@/components/PageLayout";
import { fetchSiteSettings } from "@/utils/sanity.client";

const Giving = (props: any) => {
  return (
    <PageLayout siteSettings={props.siteSettings} title="Giving">
      <div className="text-center">
        <p className="text-balance font-display text-2xl font-medium text-white">
          We can only accept Interac <span className="whitespace-nowrap">E-Transfers</span> at this
          time.
        </p>
        <div className="mx-auto mt-8 max-w-md rounded-xl bg-white/5 px-6 py-6 ring-1 ring-white/10">
          <p>Please send E-Transfer donations to:</p>
          <CopyText
            text={props.siteSettings.etransferEmail}
            className="mt-3"
            textClassName="break-all text-xl font-medium text-amber-500"
          />
        </div>
      </div>
    </PageLayout>
  );
};

export async function getStaticProps() {
  const siteSettings = await fetchSiteSettings();
  return {
    props: {
      siteSettings,
    },
  };
}

export default Giving;
