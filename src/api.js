const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export async function fetchOmdb(params, signal) {
  const query = new URLSearchParams({ ...params, apikey: API_KEY });
  const response = await fetch(`https://www.omdbapi.com/?${query}`, { signal });
  const data = await response.json();
  // OMDb reports problems in the body: { Response: "False", Error: "..." }
  if (data.Response === "False") throw new Error(data.Error);
  return data;
}
