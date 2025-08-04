import { fetchAPI } from "../../utils/axios";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function loginUser(data: {
  identifier: string;
  password: string;

}) {
  const path = "/api/auth/local";
  const url = new URL(path, BASE_URL);
  
  return await fetchAPI(url.href, {
    method: "POST",
    body: data
  });
}