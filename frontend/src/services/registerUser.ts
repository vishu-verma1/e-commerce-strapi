import { fetchAPI } from "../../utils/axios";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function registerUser(data: {
  username: string;
  email: string;
  password: string;
  // phone:string;
}) {
  const path = "/api/auth/local/register";
  const url = new URL(path, BASE_URL);
  
  return await fetchAPI(url.href, {
    method: "POST",
    body: data
  });
}