import MinistryPage from "@/components/MinistryPage";
import { fetchMinistry, fetchSiteSettings } from "@/utils/sanity.client";

const YouthMinistry = (props: any) => <MinistryPage {...props} />;

export async function getStaticProps() {
  return {
    props: {
      siteSettings: await fetchSiteSettings(),
      ministry: await fetchMinistry("youthMinistry"),
    },
  };
}

export default YouthMinistry;
