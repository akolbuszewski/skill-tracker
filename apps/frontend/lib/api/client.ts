import createClient from "openapi-fetch";

import type { paths } from "@skil/types/skill-backend";

const baseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "http://localhost:3001";

export const apiClient = createClient<paths>({
  baseUrl,
});
