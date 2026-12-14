import { createClient, type ClientConfig } from "@sanity/client";

import { dataset, projectId } from "./sanity.image";

// Fetches content at build time (getStaticProps). Image URLs come from
// sanity.image.ts, so this stays out of the browser.
const config: ClientConfig = {
  projectId,
  dataset,
  apiVersion: "2025-02-19",
  useCdn: false,
};

const client = createClient(config);

export default client;

// The singleton siteSettings document (logo, service times, footer details).
export const fetchSiteSettings = () => client.fetch(`*[_id == "siteSettings"][0]`);

// A ministry page's singleton (youthMinistry, childrensMinistry).
export const fetchMinistry = (documentId: string) =>
  client.fetch(`*[_id == $documentId][0]`, { documentId });
