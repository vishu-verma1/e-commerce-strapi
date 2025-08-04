import axios from "axios";

type NextFetchRequestConfig = {
  revalidate?: number | false;
  tags?: string[];
};

interface FetchAPIOptions {
  method: "GET" | "POST" | "PUT" | "DELETE";
  authToken?: string;
  body?: Record<string, unknown>;
  next?: NextFetchRequestConfig;
}

export async function fetchAPI(url: string, options: FetchAPIOptions) {
  const { method, authToken, body } = options;

  const headers = {
    "Content-Type": "application/json",
    ...(authToken && { Authorization: `Bearer ${authToken}` }),
  };

  try {
    const response = await axios({
      method,
      url,
      headers,
      data: body, 
    });

    return response.data;
  } catch (error: any) {
   
    if (error.response) {
      return {
        status: error.response.status,
        statusText: error.response.statusText,
      };
    }
    console.error(`Error ${method} data:`, error);
    throw error;
  }
}