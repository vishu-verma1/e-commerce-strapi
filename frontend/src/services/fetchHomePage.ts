import qs from "qs";
import { fetchAPI } from "../../utils/axios";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
const homePageQuery = qs.stringify(
  {
    populate: {
      blocks: {
        on: {
          "blocks.banner": {
            fields: ["heading", "content"],
            populate: {
              bgImage: { fields: ["alternativeText", "url"] },
              product: { fields: ["alternativeText", "url"] },
              Prev: { fields: ["alternativeText", "url"] },
              next: { fields: ["alternativeText", "url"] },
              cta: { populate: "*" },
            },
          },         
        },
      },
      // Optional: fields at root level
      fields: ["headline", "Description"],
    },
  },
  { encodeValuesOnly: true }
);

export async function getHomePage() {
  const path = "/api/home-page";
  const url = new URL(path, BASE_URL);
  url.search = homePageQuery;
  return fetchAPI(url.href, { method: "GET" });
}
