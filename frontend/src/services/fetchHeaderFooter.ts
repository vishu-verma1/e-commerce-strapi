import qs from "qs";
import { fetchAPI } from "../../utils/axios";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
const globalQuery = qs.stringify(
  {
    populate: {
      blocks: {
        on: {
          "global.header": {
            populate: {
              navigation: true,
              logo: {
                populate: "*",
              },
            },
          },

          "global.footer": {
            populate: "*"
          },
        },
      },
    },
  },
  { encodeValuesOnly: true }
);

export async function getHeaderFooter() {
  const path = "/api/global";
  const url = new URL(path, BASE_URL);
  url.search = globalQuery;
  return fetchAPI(url.href, { method: "GET" });
}
