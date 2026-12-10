import { mkdirSync, existsSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { passwordHash } from "../api/marketing-auth.js";

const directory = new URL("../.local/", import.meta.url);
const credentials = new URL("marketing-admin-access.txt", directory);
const environment = new URL("marketing-admin-env.json", directory);
if (existsSync(credentials) || existsSync(environment)) {
  throw new Error(
    "Local admin credentials already exist; refusing to rotate them.",
  );
}
mkdirSync(directory, { recursive: true });
const email = "axirova26@gmail.com";
const password = randomBytes(24).toString("base64url");
writeFileSync(
  environment,
  JSON.stringify(
    {
      MARKETING_ADMIN_EMAIL: email,
      MARKETING_ADMIN_PASSWORD_HASH: passwordHash(password),
      MARKETING_SESSION_SECRET: randomBytes(48).toString("base64url"),
    },
    null,
    2,
  ),
  { mode: 0o600 },
);
writeFileSync(
  credentials,
  `AXIROVA Digital Marketing administrator\nURL: https://axirova.netlify.app/admin/digital-marketing\nEmail: ${email}\nPassword: ${password}\n\nKeep this file private. It is excluded from Git.\n`,
  { mode: 0o600 },
);
console.log(
  "Saved private admin access details to .local/marketing-admin-access.txt",
);
