// Base URL of the external API, read from VITE_API_URL in .env
export const API_URL =
  import.meta.env.VITE_API_URL ?? 'https://jsonplaceholder.typicode.com';
