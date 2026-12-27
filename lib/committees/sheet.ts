import "server-only";
import { auth, sheets } from "@googleapis/sheets";
import { cacheLife } from "next/cache";
import { parseCommitteeSheet } from "./parse";
import type { CommitteeGroup } from "./types";

const READ_ONLY_SCOPE = "https://www.googleapis.com/auth/spreadsheets.readonly";

function readConfig() {
  const config = {
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    privateKey: process.env.GOOGLE_PRIVATE_KEY,
    sheetId: process.env.COMMITTEE_SHEET_ID,
    range: process.env.COMMITTEE_SHEET_RANGE,
  };
  const names = {
    email: "GOOGLE_SERVICE_ACCOUNT_EMAIL",
    privateKey: "GOOGLE_PRIVATE_KEY",
    sheetId: "COMMITTEE_SHEET_ID",
    range: "COMMITTEE_SHEET_RANGE",
  } as const;

  const missing = (Object.keys(names) as (keyof typeof names)[])
    .filter((key) => !config[key])
    .map((key) => names[key]);
  if (missing.length > 0) {
    throw new Error(`Missing environment variable(s): ${missing.join(", ")}`);
  }

  return {
    email: config.email!,
    // Env files store the key on one line with literal "\n"; restore newlines.
    privateKey: config.privateKey!.replace(/\\n/g, "\n"),
    sheetId: config.sheetId!,
    range: config.range!,
  };
}

/**
 * Cached for a few minutes, so page loads don't each call Google (faster and
 * well inside the API quota). When a refresh fails, errors are not cached and
 * Next keeps serving the last good copy until it expires.
 * Throws if the sheet can't be read; callers show an error state.
 */
export async function getCommittees(): Promise<CommitteeGroup[]> {
  "use cache";
  cacheLife("minutes");

  const { email, privateKey, sheetId, range } = readConfig();
  const client = sheets({
    version: "v4",
    auth: new auth.GoogleAuth({
      credentials: { client_email: email, private_key: privateKey },
      scopes: [READ_ONLY_SCOPE],
    }),
  });

  const response = await client.spreadsheets.values.get(
    { spreadsheetId: sheetId, range, valueRenderOption: "FORMATTED_VALUE" },
    { timeout: 10_000, retry: true, retryConfig: { retry: 2 } },
  );
  return parseCommitteeSheet(response.data.values ?? []);
}
