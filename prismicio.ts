import {
  createClient as createPrismicClient,
  type ClientConfig,
} from "@prismicio/client";
import { enableAutoPreviews } from "@prismicio/next";

/** Repository name comes from .env.local when a Prismic repository exists. */
export const repositoryName =
  process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT ?? "";

/** Create a client on demand; importing this module does not connect to Prismic. */
export function createClient(config: ClientConfig = {}) {
  if (!repositoryName) {
    throw new Error(
      "Set NEXT_PUBLIC_PRISMIC_ENVIRONMENT in .env.local before querying Prismic.",
    );
  }

  const client = createPrismicClient(repositoryName, config);
  enableAutoPreviews({ client });
  return client;
}
