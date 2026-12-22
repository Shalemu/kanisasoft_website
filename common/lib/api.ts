// KanisaSoft backend base URL, set in .env.local (see .env.example).
// NEXT_PUBLIC_ so the browser code can read it too. The value is baked in
// at `npm run build`, so rebuild after changing it.
export const API_BASE_URL = (
    process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://rgcm-backend.kanisasoft.co.tz/api/website/v1'
).replace(/\/+$/, '')
