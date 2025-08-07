const GIPHY_API_KEY = import.meta.env.VITE_GIPHY_API_KEY;
const BASE_URL = "https://api.giphy.com/v1/gifs";

if (!GIPHY_API_KEY) {
  throw new Error("VITE_GIPHY_API_KEY is not defined in your .env file.");
}

const giphyFetch = async (endpoint: string, params: Record<string, string> = {}) => {
  const url = new URL(`${BASE_URL}/${endpoint}`);
  url.searchParams.append("api_key", GIPHY_API_KEY);
  for (const key in params) {
    url.searchParams.append(key, params[key]);
  }

  try {
    const response = await fetch(url.toString());
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Giphy API Error: ${errorData.meta.msg || response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch from Giphy:", error);
    // Re-throw the error so the calling component can handle it (e.g., show a toast)
    throw error;
  }
};

// fetch search results
export const fetchGifs = async (query: string) => {
  const params = { q: query, limit: "12", rating: "g" };
  const data = await giphyFetch("search", params);
  return data.data;
};

// fetch a random trending GIF for "Feeling Lucky"
export const fetchTrendingGif = async () => {
  const params = { limit: "1", rating: "g" };
  const data = await giphyFetch("trending", params);
  return data.data[0];
};
