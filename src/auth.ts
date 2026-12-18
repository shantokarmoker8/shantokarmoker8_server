import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins";

import { pool } from "./config/db.js";
import { env } from "./config/env.js";

export const auth = betterAuth({
  appName: "Shanto Karmoker Portfolio",

  database: pool,

  emailAndPassword: {
    enabled: true,
  },

  trustedOrigins: [env.BETTER_AUTH_URL, env.FRONTEND_URL],

  plugins: [admin()],
});
