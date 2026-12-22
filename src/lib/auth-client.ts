import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { auth } from "./auth";

export const authClient = createAuthClient({
  // Omit baseURL when client and API share the same Next.js domain,
  // or use process.env.NEXT_PUBLIC_BETTER_AUTH_URL if hosted separately.
  baseURL: process.env.BETTER_AUTH_URL,
  plugins: [inferAdditionalFields<typeof auth>()],
  sessionOptions: {
    refetchInterval: 300, // 5 minutes (in seconds); set to 0 to disable polling
    refetchOnWindowFocus: false,
    refetchWhenOffline: false,
  },
});

export type ClientSession = typeof authClient.$Infer.Session;
